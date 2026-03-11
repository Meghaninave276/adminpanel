import mongoose from 'mongoose';

/**
 * Movie Schema
 * Enterprise-level movie model with comprehensive fields and optimized indexes
 */
const movieSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: [true, 'Movie title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters'],
        index: true
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true,
        index: true
    },
    description: { 
        type: String, 
        maxlength: [5000, 'Description cannot exceed 5000 characters'],
        trim: true
    },
    genre: [{ 
        type: String,
        index: true
    }],
    tags: [{ 
        type: String,
        index: true 
    }],
    releaseYear: { 
        type: Number,
        required: [true, 'Release year is required'],
        min: [1888, 'Invalid release year'],
        max: [new Date().getFullYear() + 5, 'Release year too far in future'],
        index: true
    },
    releaseDate: {
        type: Date
    },
    director: { 
        type: String,
        maxlength: [100, 'Director name cannot exceed 100 characters'],
        index: true
    },
    writer: [{
        type: String,
        maxlength: 100
    }],
    cast: [{
        type: String,
        maxlength: 100
    }],
    crew: {
        producer: [String],
        cinematographer: String,
        musicComposer: String,
        editor: String,
        artDirector: String
    },
    duration: { 
        type: Number,
        required: [true, 'Duration is required'],
        min: [1, 'Duration must be at least 1 minute'],
        max: [600, 'Duration cannot exceed 600 minutes']
    },
    language: { 
        type: String,
        maxlength: [50, 'Language cannot exceed 50 characters'],
        default: 'English',
        index: true
    },
    subtitles: [String],
    country: { 
        type: String,
        maxlength: [100, 'Country cannot exceed 100 characters'],
        index: true
    },
    poster: { 
        type: String,
        trim: true
    },
    backdrop: {
        type: String,
        trim: true
    },
    trailer: {
        type: String,
        trim: true
    },
    video: {
        type: String,
        trim: true
    },
    averageRating: { 
        type: Number, 
        default: 0,
        min: [0, 'Rating cannot be negative'],
        max: [10, 'Rating cannot exceed 10'],
        index: true
    },
    totalRatings: {
        type: Number,
        default: 0
    },
    reviews: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'reviews' 
    }],
    favorites: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'users' 
    }],
    // Enterprise fields
    status: {
        type: String,
        enum: ['draft', 'published', 'archived'],
        default: 'published',
        index: true
    },
    isFeatured: {
        type: Boolean,
        default: false,
        index: true
    },
    isUpcoming: {
        type: Boolean,
        default: false
    },
    // Box office and streaming
    boxOffice: {
        budget: Number,
        gross: Number,
        currency: { type: String, default: 'USD' }
    },
    streamingPlatform: {
        name: String,
        url: String,
        available: { type: Boolean, default: false }
    },
    // Additional metadata
    ageRating: {
        type: String,
        enum: ['G', 'PG', 'PG-13', 'R', 'NC-17', 'U', 'UA', 'A'],
    },
    awards: [{
        name: String,
        year: Number,
        category: String,
        won: Boolean
    }],
    officialWebsite: String,
    productionCompany: String,
    distributor: String,
    // Views and engagement
    viewCount: {
        type: Number,
        default: 0
    },
    // SEO
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String]
}, { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Create slug from title before saving
movieSchema.pre('save', function(next) {
    if (this.isModified('title')) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }
    next();
});

// Text index for full-text search
movieSchema.index(
    { title: 'text', description: 'text', director: 'text', cast: 'text' },
    { weights: { title: 10, description: 2, director: 3, cast: 1 } }
);

// Compound indexes for common queries
movieSchema.index({ genre: 1, releaseYear: -1 });
movieSchema.index({ status: 1, isFeatured: -1 });
movieSchema.index({ averageRating: -1 });
movieSchema.index({ createdAt: -1 });

// Virtual for review count
movieSchema.virtual('reviewCount').get(function() {
    return this.reviews ? this.reviews.length : 0;
});

// Virtual for favorite count
movieSchema.virtual('favoriteCount').get(function() {
    return this.favorites ? this.favorites.length : 0;
});

// Static method to get featured movies
movieSchema.statics.getFeatured = function(limit = 10) {
    return this.find({ isFeatured: true, status: 'published' })
        .sort({ averageRating: -1 })
        .limit(limit);
};

// Static method to get upcoming movies
movieSchema.statics.getUpcoming = function(limit = 10) {
    return this.find({ isUpcoming: true, status: 'published' })
        .sort({ releaseDate: 1 })
        .limit(limit);
};

// Static method to get popular movies
movieSchema.statics.getPopular = function(limit = 10) {
    return this.find({ status: 'published', averageRating: { $gt: 0 } })
        .sort({ averageRating: -1, totalRatings: -1 })
        .limit(limit);
};

// Instance method to check if movie is in user's favorites
movieSchema.methods.isFavorite = function(userId) {
    return this.favorites && this.favorites.includes(userId);
};

// Instance method to increment view count
movieSchema.methods.incrementViews = async function() {
    this.viewCount += 1;
    return this.save();
};

export const movieCollection = mongoose.model('movies', movieSchema);

