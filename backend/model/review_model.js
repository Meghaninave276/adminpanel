import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    movie: { type: mongoose.Schema.Types.ObjectId, ref: 'movies', required: true },
    rating: { type: Number, min: 0, max: 10, required: true },
    comment: { type: String },
}, { timestamps: true });

export const reviewCollection = mongoose.model('reviews', reviewSchema);