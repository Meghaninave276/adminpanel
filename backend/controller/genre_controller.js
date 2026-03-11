import { genreCollection } from "../model/genre_model.js";
import { movieCollection } from "../model/movie_model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

/**
 * Get All Genres
 * Returns list of active genres
 */
export const getGenres = asyncHandler(async (req, res, next) => {
    const { page = 1, limit = 20 } = req.query;
    
    const genres = await genreCollection
        .find({ isActive: true })
        .sort({ displayOrder: 1, name: 1 })
        .limit(limit * 1)
        .skip((page - 1) * limit);
    
    const total = await genreCollection.countDocuments({ isActive: true });
    
    res.json({
        status: true,
        pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            totalPages: Math.ceil(total / limit)
        },
        data: genres
    });
});

/**
 * Get Genre by ID or Slug
 */
export const getGenreById = asyncHandler(async (req, res, next) => {
    const { identifier } = req.params;
    
    let genre;
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
        genre = await genreCollection.findById(identifier);
    } else {
        genre = await genreCollection.findOne({ slug: identifier });
    }
    
    if (!genre) {
        throw new AppError('Genre not found', 404);
    }
    
    // Get movies in this genre
    const { page = 1, limit = 10 } = req.query;
    const movies = await movieCollection
        .find({ genre: genre.name, status: 'published' })
        .sort({ averageRating: -1 })
        .skip((page - 1) * limit)
        .limit(parseInt(limit));
    
    const totalMovies = await movieCollection.countDocuments({ genre: genre.name });
    
    res.json({
        status: true,
        data: {
            genre,
            movies: {
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total: totalMovies,
                    totalPages: Math.ceil(totalMovies / limit)
                },
                data: movies
            }
        }
    });
});

/**
 * Create Genre (Admin)
 */
export const createGenre = asyncHandler(async (req, res, next) => {
    const { name, description, icon, color, displayOrder, parentGenre } = req.body;
    
    // Check if genre already exists
    const existingGenre = await genreCollection.findOne({ 
        $or: [
            { name: { $regex: new RegExp(`^${name}$`, 'i') } },
            { slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') }
        ]
    });
    
    if (existingGenre) {
        throw new AppError('Genre with this name already exists', 400);
    }
    
    const genre = await genreCollection.create({
        name,
        description,
        icon,
        color,
        displayOrder,
        parentGenre
    });
    
    res.status(201).json({
        status: true,
        message: 'Genre created successfully',
        data: genre
    });
});

/**
 * Update Genre (Admin)
 */
export const updateGenre = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    
    const genre = await genreCollection.findById(id);
    
    if (!genre) {
        throw new AppError('Genre not found', 404);
    }
    
    // Check for duplicate name (excluding current)
    if (req.body.name && req.body.name !== genre.name) {
        const existingGenre = await genreCollection.findOne({
            name: { $regex: new RegExp(`^${req.body.name}$`, 'i') },
            _id: { $ne: id }
        });
        
        if (existingGenre) {
            throw new AppError('Genre with this name already exists', 400);
        }
    }
    
    const updatedGenre = await genreCollection.findByIdAndUpdate(
        id,
        req.body,
        { new: true, runValidators: true }
    );
    
    res.json({
        status: true,
        message: 'Genre updated successfully',
        data: updatedGenre
    });
});

/**
 * Delete Genre (Admin)
 */
export const deleteGenre = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    
    const genre = await genreCollection.findById(id);
    
    if (!genre) {
        throw new AppError('Genre not found', 404);
    }
    
    // Check if genre has movies
    const movieCount = await movieCollection.countDocuments({ genre: genre.name });
    
    if (movieCount > 0) {
        // Just deactivate instead of deleting if movies exist
        genre.isActive = false;
        await genre.save();
        
        return res.json({
            status: true,
            message: `Genre deactivated. ${movieCount} movies are still associated with this genre.`
        });
    }
    
    await genreCollection.findByIdAndDelete(id);
    
    res.json({
        status: true,
        message: 'Genre deleted successfully'
    });
});

/**
 * Get All Genres (Admin - includes inactive)
 */
export const getAllGenresAdmin = asyncHandler(async (req, res, next) => {
    const { page = 1, limit = 20, search, isActive } = req.query;
    
    const query = {};
    
    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } }
        ];
    }
    
    if (isActive !== undefined) {
        query.isActive = isActive === 'true';
    }
    
    const genres = await genreCollection
        .find(query)
        .sort({ displayOrder: 1, name: 1 })
        .limit(limit * 1)
        .skip((page - 1) * limit);
    
    const total = await genreCollection.countDocuments(query);
    
    res.json({
        status: true,
        pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            totalPages: Math.ceil(total / limit)
        },
        data: genres
    });
});

