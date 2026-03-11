import { movieCollection } from "../model/movie_model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

/**
 * Add Movie (Admin)
 * Creates a new movie in the database
 */
export const addMovie = asyncHandler(async (req, res, next) => {
    const movie = await movieCollection.create(req.body);
    
    res.status(201).json({
        status: true,
        message: "Movie added successfully",
        data: movie
    });
});

/**
 * Update Movie (Admin)
 * Updates an existing movie by ID
 */
export const updateMovie = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    
    const movie = await movieCollection.findById(id);
    
    if (!movie) {
        throw new AppError('Movie not found', 404);
    }
    
    const updated = await movieCollection.findByIdAndUpdate(
        id, 
        req.body, 
        { new: true, runValidators: true }
    );
    
    res.json({
        status: true,
        message: "Movie updated successfully",
        data: updated
    });
});

/**
 * Delete Movie (Admin)
 * Removes a movie from the database
 */
export const deleteMovie = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    
    const movie = await movieCollection.findById(id);
    
    if (!movie) {
        throw new AppError('Movie not found', 404);
    }
    
    await movieCollection.findByIdAndDelete(id);
    
    res.json({
        status: true,
        message: "Movie deleted successfully"
    });
});

/**
 * Get All Movies with Pagination, Search & Filter
 * Supports advanced filtering, sorting, and pagination
 */
export const getMovies = asyncHandler(async (req, res, next) => {
    let { 
        page = 1, 
        limit = 10, 
        search, 
        genre, 
        year, 
        sort, 
        language,
        country,
        fromYear,
        toYear
    } = req.query;
    
    page = parseInt(page);
    limit = parseInt(limit);
    
    // Build query object
    const query = {};
    
    // Text search
    if (search) {
        query.$text = { $search: search };
    }
    
    // Genre filter (supports multiple genres)
    if (genre) {
        const genres = genre.split(',').map(g => g.trim());
        query.genre = { $in: genres };
    }
    
    // Year filter
    if (year) {
        query.releaseYear = parseInt(year);
    }
    
    // Year range filter
    if (fromYear || toYear) {
        query.releaseYear = {};
        if (fromYear) query.releaseYear.$gte = parseInt(fromYear);
        if (toYear) query.releaseYear.$lte = parseInt(toYear);
    }
    
    // Language filter
    if (language) {
        query.language = language;
    }
    
    // Country filter
    if (country) {
        query.country = country;
    }
    
    // Sorting options
    let sortOption = { createdAt: -1 }; // Default: newest first
    if (sort === 'rating') sortOption = { averageRating: -1 };
    if (sort === 'newest') sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    if (sort === 'title') sortOption = { title: 1 };
    
    // Execute query with pagination
    const movies = await movieCollection
        .find(query)
        .populate({
            path: 'reviews',
            select: 'rating comment user createdAt',
            options: { limit: 5 } // Limit reviews per movie
        })
        .sort(sortOption)
        .skip((page - 1) * limit)
        .limit(limit)
        .select('-favorites'); // Exclude favorites array for performance
    
    // Get total count
    const total = await movieCollection.countDocuments(query);
    const totalPages = Math.ceil(total / limit);
    
    res.json({
        status: true,
        pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1
        },
        data: movies
    });
});

/**
 * Search Movies
 * Advanced search with multiple criteria
 */
export const searchMovies = asyncHandler(async (req, res, next) => {
    let { 
        q = '', 
        page = 1, 
        limit = 10,
        genre,
        yearFrom,
        yearTo,
        minRating,
        language
    } = req.query;
    
    page = parseInt(page);
    limit = parseInt(limit);
    
    // Build search query
    const searchQuery = {
        $or: [
            { title: { $regex: q, $options: 'i' } },
            { description: { $regex: q, $options: 'i' } },
            { director: { $regex: q, $options: 'i' } },
            { cast: { $regex: q, $options: 'i' } }
        ]
    };
    
    // Apply additional filters
    if (genre) {
        searchQuery.genre = { $in: genre.split(',') };
    }
    
    if (yearFrom || yearTo) {
        searchQuery.releaseYear = {};
        if (yearFrom) searchQuery.releaseYear.$gte = parseInt(yearFrom);
        if (yearTo) searchQuery.releaseYear.$lte = parseInt(yearTo);
    }
    
    if (minRating) {
        searchQuery.averageRating = { $gte: parseFloat(minRating) };
    }
    
    if (language) {
        searchQuery.language = language;
    }
    
    const movies = await movieCollection
        .find(searchQuery)
        .sort({ averageRating: -1, title: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('-favorites');
    
    const total = await movieCollection.countDocuments(searchQuery);
    
    res.json({
        status: true,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        },
        data: movies
    });
});

/**
 * Get Movie Stats
 * Returns aggregated statistics about movies
 */
export const getMovieStats = asyncHandler(async (req, res, next) => {
    const stats = await movieCollection.aggregate([
        {
            $group: {
                _id: null,
                totalMovies: { $sum: 1 },
                avgRating: { $avg: '$averageRating' },
                avgDuration: { $avg: '$duration' },
                minRating: { $min: '$averageRating' },
                maxRating: { $max: '$averageRating' }
            }
        }
    ]);
    
    // Get genre distribution
    const genreStats = await movieCollection.aggregate([
        { $unwind: '$genre' },
        { $group: { _id: '$genre', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
    ]);
    
    // Get year distribution
    const yearStats = await movieCollection.aggregate([
        { $group: { _id: '$releaseYear', count: { $sum: 1 } } },
        { $sort: { _id: -1 } },
        { $limit: 10 }
    ]);
    
    // Get top rated movies
    const topRated = await movieCollection
        .find({ averageRating: { $gt: 0 } })
        .sort({ averageRating: -1 })
        .limit(5)
        .select('title averageRating poster');
    
    // Get recently added movies
    const recentMovies = await movieCollection
        .find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title poster createdAt');
    
    res.json({
        status: true,
        data: {
            overview: stats[0] || {
                totalMovies: 0,
                avgRating: 0,
                avgDuration: 0,
                minRating: 0,
                maxRating: 0
            },
            genreDistribution: genreStats,
            yearDistribution: yearStats,
            topRated,
            recentMovies
        }
    });
});

/**
 * Get Single Movie by ID
 * Returns detailed movie information with reviews
 */
export const getMovieById = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    
    const movie = await movieCollection.findById(id)
        .populate({
            path: 'reviews',
            populate: {
                path: 'user',
                select: 'name image'
            },
            options: { sort: { createdAt: -1 } }
        });
    
    if (!movie) {
        throw new AppError('Movie not found', 404);
    }
    
    // Get similar movies (same genre, excluding current)
    const similarMovies = await movieCollection
        .find({
            _id: { $ne: movie._id },
            genre: { $in: movie.genre }
        })
        .limit(5)
        .select('title poster averageRating');
    
    res.json({
        status: true,
        data: {
            movie,
            similarMovies
        }
    });
});

/**
 * Toggle Favorite
 * Adds or removes a movie from user's favorites
 */
export const toggleFavorite = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const userId = req.user._id;
    
    const movie = await movieCollection.findById(id);
    
    if (!movie) {
        throw new AppError('Movie not found', 404);
    }
    
    const favoriteIndex = movie.favorites.indexOf(userId);
    let message;
    
    if (favoriteIndex > -1) {
        // Remove from favorites
        movie.favorites.splice(favoriteIndex, 1);
        message = "Removed from favorites";
    } else {
        // Add to favorites
        movie.favorites.push(userId);
        message = "Added to favorites";
    }
    
    await movie.save();
    
    res.json({
        status: true,
        message,
        isFavorite: favoriteIndex === -1
    });
});

/**
 * Get User's Favorite Movies
 * Returns all movies the user has favorited
 */
export const getFavorites = asyncHandler(async (req, res, next) => {
    const userId = req.user._id;
    
    const favorites = await movieCollection
        .find({ favorites: userId })
        .select('title poster description averageRating releaseYear genre');
    
    res.json({
        status: true,
        data: favorites
    });
});

