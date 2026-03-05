import { reviewCollection } from "../model/review_model.js";
import { movieCollection } from "../model/movie_model.js";
import asyncHandler from "../utils/asyncHandler.js";

// Add Review
export const addReview = asyncHandler(async (req, res) => {
    const { movieId, rating, comment } = req.body;
    const review = await reviewCollection.create({ user: req.user._id, movie: movieId, rating, comment });

    // Update movie average rating
    const movie = await movieCollection.findById(movieId).populate('reviews');
    movie.reviews.push(review._id);
    const avg = (movie.reviews.reduce((acc, r) => acc + r.rating, 0) + rating) / (movie.reviews.length + 1);
    movie.averageRating = avg;
    await movie.save();

    res.json({ status: true, message: "Review added", review });
});

// Update Review
export const updateReview = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { rating, comment } = req.body;

    const review = await reviewCollection.findById(id);
    if (!review) return res.status(404).json({ status: false, message: "Review not found" });
    if (review.user.toString() !== req.user._id.toString()) return res.status(403).json({ status: false, message: "Unauthorized" });

    review.rating = rating;
    review.comment = comment;
    await review.save();

    res.json({ status: true, message: "Review updated", review });
});

// Delete Review
export const deleteReview = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const review = await reviewCollection.findById(id);
    if (!review) return res.status(404).json({ status: false, message: "Review not found" });
    if (review.user.toString() !== req.user._id.toString()) return res.status(403).json({ status: false, message: "Unauthorized" });

    await review.remove();
    // Optional: update movie averageRating here
    res.json({ status: true, message: "Review deleted" });
});