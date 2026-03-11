import mongoose from 'mongoose';

/**
 * Review Schema
 * Enterprise-level review model with comprehensive fields
 */
const reviewSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'users', 
        required: [true, 'User is required']
    },
    movie: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'movies', 
        required: [true, 'Movie is required']
    },
    rating: { 
        type: Number, 
        required: [true, 'Rating is required'],
        min: [0, 'Rating cannot be less than 0'],
        max: [10, 'Rating cannot exceed 10'],
        validate: {
            validator: Number.isInteger,
            message: 'Rating must be an integer'
        }
    },
    comment: { 
        type: String, 
        maxlength: [2000, 'Comment cannot exceed 2000 characters'],
        trim: true
    },
    title: {
        type: String,
        maxlength: [200, 'Review title cannot exceed 200 characters'],
        trim: true
    },
    // Review content analysis
    isSpoiler: {
        type: Boolean,
        default: false
    },
    helpful: {
        type: Number,
        default: 0
    },
    notHelpful: {
        type: Number,
        default: 0
    },
    // Review metadata
    isVerified: {
        type: Boolean,
        default: false // Can be verified if user has watched the movie
    },
    platform: {
        type: String,
        enum: ['web', 'mobile', 'api'],
        default: 'web'
    },
    // Moderation
    isApproved: {
        type: Boolean,
        default: true
    },
    isReported: {
        type: Boolean,
        default: false
    },
    reportReason: String,
    // User engagement
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users'
    }],
    // Analytics
    viewCount: {
        type: Number,
        default: 0
    }
}, { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Compound indexes for performance
reviewSchema.index({ movie: 1, user: 1 }, { unique: true }); // One review per user per movie
reviewSchema.index({ movie: 1, createdAt: -1 });
reviewSchema.index({ user: 1, createdAt: -1 });
reviewSchema.index({ rating: -1 });

// Virtual for helpfulness ratio
reviewSchema.virtual('helpfulnessRatio').get(function() {
    const total = this.helpful + this.notHelpful;
    if (total === 0) return 0;
    return Math.round((this.helpful / total) * 100);
});

// Static method to get top reviews
reviewSchema.statics.getTopReviews = function(movieId, limit = 10) {
    return this.find({ movie: movieId, isApproved: true })
        .populate('user', 'name image')
        .sort({ rating: -1, helpful: -1 })
        .limit(limit);
};

// Static method to get recent reviews
reviewSchema.statics.getRecentReviews = function(movieId, limit = 10) {
    return this.find({ movie: movieId, isApproved: true })
        .populate('user', 'name image')
        .sort({ createdAt: -1 })
        .limit(limit);
};

// Static method to get user's review for a movie
reviewSchema.statics.getUserReview = function(userId, movieId) {
    return this.findOne({ user: userId, movie: movieId });
};

// Instance method to mark as helpful
reviewSchema.methods.markHelpful = async function(userId) {
    if (!this.likes.includes(userId)) {
        this.helpful += 1;
        this.likes.push(userId);
        return this.save();
    }
    return this;
};

// Instance method to report review
reviewSchema.methods.report = async function(reason) {
    this.isReported = true;
    this.reportReason = reason;
    return this.save();
};

export const reviewCollection = mongoose.model('reviews', reviewSchema);

