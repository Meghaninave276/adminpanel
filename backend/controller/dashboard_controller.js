import { movieCollection } from "../model/movie_model.js";
import { usercollection } from "../model/user_model.js";
import { reviewCollection } from "../model/review_model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

/**
 * Get Admin Dashboard Stats
 * Returns comprehensive statistics for the admin dashboard
 */
export const getDashboardStats = asyncHandler(async (req, res, next) => {
    // Get basic counts
    const [
        totalUsers,
        totalMovies,
        totalReviews,
        activeUsersLast30Days,
        activeUsersLast7Days,
        newUsersThisMonth,
        newMoviesThisMonth
    ] = await Promise.all([
        usercollection.countDocuments(),
        movieCollection.countDocuments(),
        reviewCollection.countDocuments(),
        usercollection.countDocuments({
            lastLogin: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
        }),
        usercollection.countDocuments({
            lastLogin: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
        }),
        usercollection.countDocuments({
            createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
        }),
        movieCollection.countDocuments({
            createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
        })
    ]);

    // Get top rated movies
    const topRatedMovies = await movieCollection
        .find({ averageRating: { $gt: 0 } })
        .sort({ averageRating: -1 })
        .limit(5)
        .select('title averageRating poster viewCount');

    // Get most viewed movies
    const mostViewedMovies = await movieCollection
        .find()
        .sort({ viewCount: -1 })
        .limit(5)
        .select('title viewCount poster averageRating');

    // Get recent reviews
    const recentReviews = await reviewCollection
        .find()
        .populate('user', 'name image')
        .populate('movie', 'title poster')
        .sort({ createdAt: -1 })
        .limit(10);

    // Get user role distribution
    const userRoleDistribution = await usercollection.aggregate([
        { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    // Get genre distribution
    const genreDistribution = await movieCollection.aggregate([
        { $unwind: '$genre' },
        { $group: { _id: '$genre', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 }
    ]);

    // Get movies added per month (last 6 months)
    const moviesPerMonth = await movieCollection.aggregate([
        {
            $match: {
                createdAt: { $gte: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000) }
            }
        },
        {
            $group: {
                _id: {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' }
                },
                count: { $sum: 1 }
            }
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Get users registered per month (last 6 months)
    const usersPerMonth = await usercollection.aggregate([
        {
            $match: {
                createdAt: { $gte: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000) }
            }
        },
        {
            $group: {
                _id: {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' }
                },
                count: { $sum: 1 }
            }
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Calculate average rating
    const ratingStats = await movieCollection.aggregate([
        { $match: { averageRating: { $gt: 0 } } },
        {
            $group: {
                _id: null,
                avgRating: { $avg: '$averageRating' },
                minRating: { $min: '$averageRating' },
                maxRating: { $max: '$averageRating' },
                totalRated: { $sum: 1 }
            }
        }
    ]);

    // Calculate engagement rate
    const totalFavorites = await movieCollection.aggregate([
        { $project: { favoriteCount: { $size: '$favorites' } } },
        { $group: { _id: null, total: { $sum: '$favoriteCount' } } }
    ]);

    res.json({
        status: true,
        data: {
            overview: {
                totalUsers,
                totalMovies,
                totalReviews,
                activeUsersLast30Days,
                activeUsersLast7Days,
                newUsersThisMonth,
                newMoviesThisMonth,
                userGrowthRate: totalUsers > 0 ? ((newUsersThisMonth / totalUsers) * 100).toFixed(2) : 0,
                movieGrowthRate: totalMovies > 0 ? ((newMoviesThisMonth / totalMovies) * 100).toFixed(2) : 0
            },
            ratings: {
                average: ratingStats[0]?.avgRating?.toFixed(2) || 0,
                min: ratingStats[0]?.minRating?.toFixed(2) || 0,
                max: ratingStats[0]?.maxRating?.toFixed(2) || 0,
                totalRated: ratingStats[0]?.totalRated || 0
            },
            engagement: {
                totalFavorites: totalFavorites[0]?.total || 0,
                reviewsPerMovie: totalMovies > 0 ? (totalReviews / totalMovies).toFixed(2) : 0
            },
            topRatedMovies,
            mostViewedMovies,
            recentReviews,
            userRoleDistribution,
            genreDistribution,
            moviesPerMonth,
            usersPerMonth
        }
    });
});

/**
 * Get User Dashboard Stats
 * Returns personalized statistics for the logged-in user
 */
export const getUserDashboardStats = asyncHandler(async (req, res, next) => {
    const userId = req.user._id;

    // Get user's review count
    const userReviewCount = await reviewCollection.countDocuments({ user: userId });

    // Get user's favorite count
    const user = await usercollection.findById(userId);
    const favoriteCount = user?.favorites?.length || 0;
    const watchlistCount = user?.watchlist?.length || 0;

    // Get user's watched movies count
    const watchedCount = user?.watchedMovies?.length || 0;

    // Get user's reviews with movie details
    const userReviews = await reviewCollection
        .find({ user: userId })
        .populate('movie', 'title poster averageRating')
        .sort({ createdAt: -1 })
        .limit(5);

    // Get user's favorite movies
    const favoriteMovies = await movieCollection
        .find({ _id: { $in: user?.favorites || [] } })
        .select('title poster averageRating')
        .limit(5);

    // Get recommendations based on favorites
    const favoriteGenres = await movieCollection.aggregate([
        { $match: { _id: { $in: user?.favorites || [] } } },
        { $unwind: '$genre' },
        { $group: { _id: '$genre', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 3 }
    ]);

    const recommendedMovies = await movieCollection
        .find({
            _id: { $nin: user?.favorites || [] },
            genre: { $in: favoriteGenres.map(g => g._id) },
            status: 'published'
        })
        .sort({ averageRating: -1 })
        .limit(5)
        .select('title poster averageRating');

    res.json({
        status: true,
        data: {
            stats: {
                reviewCount: userReviewCount,
                favoriteCount,
                watchlistCount,
                watchedCount
            },
            recentReviews: userReviews,
            favoriteMovies,
            recommendedMovies,
            favoriteGenres: favoriteGenres.map(g => g._id)
        }
    });
});

/**
 * Get Analytics Data
 * Returns detailed analytics for admin
 */
export const getAnalytics = asyncHandler(async (req, res, next) => {
    const { period = '30' } = req.query;
    const daysAgo = parseInt(period);
    const startDate = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

    // Get daily stats
    const dailyStats = await Promise.all([
        reviewCollection.aggregate([
            { $match: { createdAt: { $gte: startDate } } },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                    count: { $sum: 1 },
                    avgRating: { $avg: '$rating' }
                }
            },
            { $sort: { _id: 1 } }
        ]),
        usercollection.aggregate([
            { $match: { createdAt: { $gte: startDate } } },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]),
        movieCollection.aggregate([
            { $match: { createdAt: { $gte: startDate } } },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ])
    ]);

    // Get hourly activity (for today)
    const hourlyActivity = await reviewCollection.aggregate([
        {
            $match: {
                createdAt: {
                    $gte: new Date(new Date().setHours(0, 0, 0, 0)),
                    $lt: new Date(new Date().setHours(23, 59, 59, 999))
                }
            }
        },
        {
            $group: {
                _id: { $hour: '$createdAt' },
                count: { $sum: 1 }
            }
        },
        { $sort: { _id: 1 } }
    ]);

    res.json({
        status: true,
        data: {
            period: daysAgo,
            reviews: dailyStats[0],
            newUsers: dailyStats[1],
            newMovies: dailyStats[2],
            hourlyActivity
        }
    });
});

