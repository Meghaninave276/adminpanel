import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    genre: [{ type: String }],
    releaseYear: { type: Number },
    director: { type: String },
    cast: [{ type: String }],
    duration: { type: Number }, // in minutes
    poster: { type: String }, // URL
    averageRating: { type: Number, default: 0 },
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'reviews' }],
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'users' }],
}, { timestamps: true });

movieSchema.index({ title: "text", genre: 1, releaseYear: 1 }); // search & filter

export const movieCollection = mongoose.model('movies', movieSchema);