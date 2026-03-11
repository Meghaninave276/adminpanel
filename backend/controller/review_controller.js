import { reviewCollection } from "../model/review_model.js";
import { movieCollection } from "../model/movie_model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

/**
 * Add Review
 * Creates a new review for a movie
 */
export const addReview = asyncHandler(async (req, res, next) => {
    const { movieId, rating, comment } = req.body;
    const userId = req.user._id;
    
    // Check if movie exists
    const movie = await movieCollection.findById(movieId);
    if (!movie) {
        throw new AppError('Movie not found', 404);
    }
    
    // Check if user already reviewed this movie
    const existingReview = await reviewCollection.findOne({
        user: userId,
        movie: movieId
    });
    
    if (existingReview) {
        throw new AppError('You have already reviewed this movie. Use update instead.', 400);
    }
    
    // Create review
    const review = await reviewCollection.create({
        user: userId,
        movie: movieId,
        rating,
        comment
    });
    
    // Update movie with new review and recalculate average
    const reviews = await reviewCollection.find({ movie: movieId });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    
    movie.reviews.push(review._id);
    movie.averageRating = Math.round(avgRating * 10) / 10;
    await movie.save();
    
    // Populate user info for response
    await review.populate('user', 'name email image');
    
    res.status(201).json({
        status: true,
        message: "Review added successfully",
        data: review
    });
});

/**
 * Update Review
 * Updates an existing review
 */
export const updateReview = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user._id;
    
    const review = await reviewCollection.findById(id);
    
    if (!review) {
        throw new AppError('Review not found', 404);
    }
    
    // Check ownership (admin can update any review)
    if (review.user.toString() !== userId.toString() && req.user.role !== 'admin') {
        throw new AppError('You are not authorized to update this review', 403);
    }
    
    // Update review
    review.rating = rating;
    if (comment !== undefined) {
        review.comment = comment;
    }
    await review.save();
    
    // Recalculate movie average rating
    const movie = await movieCollection.findById(review.movie);
    const reviews = await reviewCollection.find({ movie: review.movie });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    movie.averageRating = Math.round(avgRating * 10) / 10;
    await movie.save();
    
    await review.populate('user', 'name email image');
    
    res.json({
        status: true,
        message: "Review updated successfully",
        data: review
    });
});

/**
 * Delete Review
 * Removes a review from the database
 */
export const deleteReview = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const userId = req.user._id;
    
    const review = await reviewCollection.findById(id);
    
    if (!review) {
        throw new AppError('Review not found', 404);
    }
    
    // Check ownership (admin can delete any review)
    if (review.user.toString() !== userId.toString() && req.user.role !== 'admin') {
        throw new AppError('You are not authorized to delete this review', 403);
    }
    
    const movieId = review.movie;
    
    // Remove review from movie's reviews array
    await movieCollection.findByIdAndUpdate(movieId, {
        $pull: { reviews: review._id }
    });
    
    // Recalculate average rating
    const movie = await movieCollection.findById(movieId);
    const reviews = await reviewCollection.find({ movie: movieId });
    
    if (reviews.length > 0) {
        const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
        movie.averageRating = Math.round(avgRating * 10) / 10;
    } else {
        movie.averageRating = 0;
    }
    await movie.save();
    
    // Delete the review
    await reviewCollection.findByIdAndDelete(id);
    
    res.json({
        status: true,
        message: "Review deleted successfully"
    });
});

/**
 * Get Reviews for a Movie
 * Returns all reviews for a specific movie with pagination
 */
export const getMovieReviews = asyncHandler(async (req, res, next) => {
    const { movieId } = req.params;
    let { page = 1, limit = 10, sort = 'newest' } = req.query;
    
    page = parseInt(page);
    limit = parseInt(limit);
    
    // Check if movie exists
    const movie = await movieCollection.findById(movieId);
    if (!movie) {
        throw new AppError('Movie not found', 404);
    }
    
    // Build sort options
    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    if (sort === 'highest') sortOption = { rating: -1 };
    if (sort === 'lowest') sortOption = { rating: 1 };
    
    const reviews = await reviewCollection
        .find({ movie: movieId })
        .populate('user', 'name image')
        .sort(sortOption)
        .skip((page - 1) * limit)
        .limit(limit);
    
    const total = await reviewCollection.countDocuments({ movie: movieId });
    
    // Calculate rating distribution
    const ratingDistribution = await reviewCollection.aggregate([
        { $match: { movie: movieId } },
        { $group: { _id: '$rating', count: { $sum: 1 } } },
        { $sort: { _id: -1 } }
    ]);
    
    res.json({
        status: true,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        },
        ratingDistribution,
        data: reviews
    });
});

/**
 * Get User's Reviews
 * Returns all reviews by the authenticated user
 */
export const getUserReviews = asyncHandler(async (req, res, next) => {
    let { page = 1, limit = 10 } = req.query;
    
    page = parseInt(page);
    limit = parseInt(limit);
    
    const reviews = await reviewCollection
        .find({ user: req.user._id })
        .populate({
            path: 'movie',
            select: 'title poster'
        })
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);
    
    const total = await reviewCollection.countDocuments({ user: req.user._id });
    
    res.json({
        status: true,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        },
        data: reviews
    });
});

