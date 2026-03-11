import mongoose from 'mongoose';

/**
 * Genre Schema
 * For managing movie genres/categories
 */
const genreSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Genre name is required'],
        unique: true,
        trim: true,
        maxlength: [50, 'Genre name cannot exceed 50 characters'],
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
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    icon: {
        type: String // Icon class or URL
    },
    color: {
        type: String,
        match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Invalid color format']
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    displayOrder: {
        type: Number,
        default: 0
    },
    parentGenre: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'genres'
    },
    movieCount: {
        type: Number,
        default: 0
    },
    // SEO
    metaTitle: String,
    metaDescription: String
}, { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Create slug from name before saving
genreSchema.pre('save', function(next) {
    if (this.isModified('name')) {
        this.slug = this.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }
    next();
});

// Virtual for sub-genres
genreSchema.virtual('subGenres', {
    ref: 'genres',
    localField: '_id',
    foreignField: 'parentGenre'
});

// Static method to get active genres
genreSchema.statics.getActive = function() {
    return this.find({ isActive: true })
        .sort({ displayOrder: 1, name: 1 });
};

// Static method to get genre by slug
genreSchema.statics.findBySlug = function(slug) {
    return this.findOne({ slug });
};

export const genreCollection = mongoose.model('genres', genreSchema);

