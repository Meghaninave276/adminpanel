import { movieCollection } from "../model/movie_model.js";
import { usercollection } from "../model/user_model.js";

import asyncHandler from "../utils/asyncHandler.js";

// Admin Dashboard Stats
export const getDashboardStats = asyncHandler(async (req, res) => {
    const totalUsers = await usercollection.countDocuments();
    const totalMovies = await movieCollection.countDocuments();
    const mostRated = await movieCollection.find().sort({ averageRating: -1 }).limit(1);
    const activeUsers = await usercollection.countDocuments({ lastLogin: { $gte: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30) } }); // last 30 days

    res.json({ status: true, totalUsers, totalMovies, mostRated: mostRated[0], activeUsers });
});