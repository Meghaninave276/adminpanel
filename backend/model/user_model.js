import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

/**
 * User Schema
 * Enterprise-level user model with comprehensive fields
 */
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
        index: true
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters'],
        select: false // Don't include password in queries by default
    },
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters'],
        index: true
    },
    phone: {
        type: String,
        trim: true,
        match: [/^[0-9]{10,15}$/, 'Invalid phone number format']
    },
    address: {
        street: String,
        city: String,
        state: String,
        country: String,
        zipCode: String
    },
    // Profile information
    image: {
        type: String,
        default: null
    },
    bio: {
        type: String,
        maxlength: [500, 'Bio cannot exceed 500 characters']
    },
    dateOfBirth: Date,
    gender: {
        type: String,
        enum: ['male', 'female', 'other', 'prefer_not_to_say']
    },
    // Employment details
    education: {
        type: String,
        maxlength: [200, 'Education details cannot exceed 200 characters']
    },
    age: {
        type: Number,
        min: [1, 'Invalid age'],
        max: [150, 'Invalid age']
    },
    exp: {
        type: String,
        maxlength: [200, 'Experience cannot exceed 200 characters']
    },
    // Role-based access
    role: {
        type: String,
        enum: ['user', 'admin', 'moderator', 'super_admin'],
        default: 'user',
        index: true
    },
    // Account status
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    isVerified: {
        type: Boolean,
        default: false,
        index: true
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    isPhoneVerified: {
        type: Boolean,
        default: false
    },
    // Login tracking
    lastLogin: {
        type: Date,
        default: null
    },
    loginCount: {
        type: Number,
        default: 0
    },
    loginHistory: [{
        date: { type: Date, default: Date.now },
        ip: String,
        device: String,
        location: String
    }],
    // Password management
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
    passwordResetCount: {
        type: Number,
        default: 0
    },
    // Security
    failedLoginAttempts: {
        type: Number,
        default: 0
    },
    lockUntil: Date,
    // Two-factor authentication
    twoFactorEnabled: {
        type: Boolean,
        default: false
    },
    twoFactorSecret: String,
    // Preferences
    preferences: {
        language: {
            type: String,
            default: 'en'
        },
        notifications: {
            email: { type: Boolean, default: true },
            push: { type: Boolean, default: true },
            sms: { type: Boolean, default: false }
        },
        theme: {
            type: String,
            enum: ['light', 'dark', 'auto'],
            default: 'light'
        }
    },
    // Social login
    socialLogin: {
        google: {
            id: String,
            email: String
        },
        facebook: {
            id: String,
            email: String
        }
    },
    // Favorites and watchlist
    favorites: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'movies'
    }],
    watchlist: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'movies'
    }],
    // Activity tracking
    watchedMovies: [{
        movie: { type: mongoose.Schema.Types.ObjectId, ref: 'movies' },
        watchedAt: { type: Date, default: Date.now }
    }],
    // Privacy settings
    profileVisibility: {
        type: String,
        enum: ['public', 'friends', 'private'],
        default: 'public'
    },
    showActivity: {
        type: Boolean,
        default: true
    },
    // Account deletion
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: Date,
    // Analytics
    roleHistory: [{
        role: String,
        changedAt: { type: Date, default: Date.now },
        changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'users' }
    }],
    // Metadata
    referrer: String,
    source: {
        type: String,
        enum: ['web', 'mobile', 'api', 'admin'],
        default: 'web'
    }
}, { 
    timestamps: true,
    toJSON: {
        virtuals: true,
        transform: function(doc, ret) {
            // Remove sensitive fields
            delete ret.password;
            delete ret.passwordResetToken;
            delete ret.passwordResetExpires;
            delete ret.twoFactorSecret;
            delete ret.socialLogin;
            delete ret.failedLoginAttempts;
            delete ret.lockUntil;
            delete ret.isDeleted;
            delete ret.deletedAt;
            return ret;
        }
    },
    toObject: {
        virtuals: true,
        transform: function(doc, ret) {
            delete ret.password;
            delete ret.passwordResetToken;
            delete ret.passwordResetExpires;
            delete ret.twoFactorSecret;
            delete ret.socialLogin;
            delete ret.failedLoginAttempts;
            delete ret.lockUntil;
            delete ret.isDeleted;
            delete ret.deletedAt;
            return ret;
        }
    }
});

// Compound indexes
userSchema.index({ email: 1, isActive: 1 });
userSchema.index({ role: 1, isActive: 1 });
userSchema.index({ createdAt: -1 });

// Virtual for full name
userSchema.virtual('fullName').get(function() {
    return this.name;
});

// Virtual for age calculation (if DOB provided)
userSchema.virtual('calculatedAge').get(function() {
    if (!this.dateOfBirth) return null;
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
});

// Check if account is locked
userSchema.virtual('isLocked').get(function() {
    return this.lockUntil && this.lockUntil > Date.now();
});

// Static method to find by email
userSchema.statics.findByEmail = function(email) {
    return this.findOne({ email: email.toLowerCase() });
};

// Static method to get active users
userSchema.statics.getActiveUsers = function() {
    return this.find({ isActive: true, isDeleted: false });
};

// Static method to get users by role
userSchema.statics.getUsersByRole = function(role) {
    return this.find({ role, isActive: true });
};

// Static method to search users
userSchema.statics.searchUsers = function(query, options = {}) {
    const { page = 1, limit = 10, role } = options;
    const searchQuery = {
        $or: [
            { name: { $regex: query, $options: 'i' } },
            { email: { $regex: query, $options: 'i' } }
        ],
        isDeleted: false
    };
    
    if (role) {
        searchQuery.role = role;
    }
    
    return this.find(searchQuery)
        .select('-password')
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 });
};

// Instance method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Instance method to check if password changed after token issued
userSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
    if (this.passwordChangedAt) {
        const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
        return JWTTimestamp < changedTimestamp;
    }
    return false;
};

// Instance method to record login
userSchema.methods.recordLogin = async function(ip, device) {
    this.lastLogin = new Date();
    this.loginCount += 1;
    this.failedLoginAttempts = 0;
    this.lockUntil = null;
    
    this.loginHistory.push({
        date: new Date(),
        ip: ip,
        device: device
    });
    
    // Keep only last 10 login attempts
    if (this.loginHistory.length > 10) {
        this.loginHistory = this.loginHistory.slice(-10);
    }
    
    return this.save();
};

// Instance method to record failed login
userSchema.methods.recordFailedLogin = async function() {
    this.failedLoginAttempts += 1;
    
    // Lock account after 5 failed attempts
    if (this.failedLoginAttempts >= 5) {
        this.lockUntil = new Date(Date.now() + 15 * 60 * 1000); // Lock for 15 minutes
    }
    
    return this.save();
};

// Instance method to add to favorites
userSchema.methods.addToFavorites = async function(movieId) {
    if (!this.favorites.includes(movieId)) {
        this.favorites.push(movieId);
        return this.save();
    }
    return this;
};

// Instance method to remove from favorites
userSchema.methods.removeFromFavorites = async function(movieId) {
    this.favorites = this.favorites.filter(id => id.toString() !== movieId.toString());
    return this.save();
};

// Instance method to add to watchlist
userSchema.methods.addToWatchlist = async function(movieId) {
    if (!this.watchlist.includes(movieId)) {
        this.watchlist.push(movieId);
        return this.save();
    }
    return this;
};

// Instance method to remove from watchlist
userSchema.methods.removeFromWatchlist = async function(movieId) {
    this.watchlist = this.watchlist.filter(id => id.toString() !== movieId.toString());
    return this.save();
};

// Pre-save middleware to hash password
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    // Hash password
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    
    // Set password changed timestamp
    if (!this.isNew) {
        this.passwordChangedAt = new Date();
    }
    
    next();
});

// Pre-find query to exclude deleted users
userSchema.pre(/^find/, function(next) {
    this.where({ isDeleted: false });
    next();
});

export const usercollection = mongoose.model('users', userSchema);

