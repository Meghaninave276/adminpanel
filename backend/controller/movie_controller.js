import { movieCollection } from "../model/movie_model.js";
import asyncHandler from "../utils/asyncHandler.js";

// Add Movie (Admin)
export const addMovie = asyncHandler(async (req, res) => {
    const movie = await movieCollection.create(req.body);
    res.json({ status: true, message: "Movie added successfully", movie });
});

// Update Movie (Admin)
export const updateMovie = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const updated = await movieCollection.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ status: true, message: "Movie updated", updated });
});

// Delete Movie (Admin)
export const deleteMovie = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await movieCollection.findByIdAndDelete(id);
    res.json({ status: true, message: "Movie deleted successfully" });
});

// Get All Movies with Pagination, Search & Filter
export const getMovies = asyncHandler(async (req, res) => {
    let { page = 1, limit = 10, search, genre, year, sort } = req.query;
    page = Number(page);
    limit = Number(limit);

    const query = {};
    if (search) query.$text = { $search: search };
    if (genre) query.genre = genre;
    if (year) query.releaseYear = Number(year);

    let moviesQuery = movieCollection.find(query).populate('reviews').skip((page - 1) * limit).limit(limit);

    if (sort === "rating") moviesQuery = moviesQuery.sort({ averageRating: -1 });
    if (sort === "newest") moviesQuery = moviesQuery.sort({ createdAt: -1 });

    const movies = await moviesQuery;
    const total = await movieCollection.countDocuments(query);

    res.json({ status: true, page, totalPages: Math.ceil(total / limit), movies });
});

// Get Single Movie
export const getMovieById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const movie = await movieCollection.findById(id).populate({ path: 'reviews', populate: { path: 'user', select: 'name' } });
    res.json({ status: true, movie });
});

// Add/Remove Favorite
export const toggleFavorite = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const userId = req.user._id;
    const movie = await movieCollection.findById(id);

    if (!movie) return res.status(404).json({ status: false, message: "Movie not found" });

    if (movie.favorites.includes(userId)) {
        movie.favorites.pull(userId);
        await movie.save();
        return res.json({ status: true, message: "Removed from favorites" });
    } else {
        movie.favorites.push(userId);
        await movie.save();
        return res.json({ status: true, message: "Added to favorites" });
    }
});