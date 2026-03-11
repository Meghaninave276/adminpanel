import api from "./api";

// Get all movies (with optional filters)
export const getMovies = async (filters = {}) => {
  const res = await api.get("/movies", { params: filters });
  return res.data;
};

// Get single movie by ID
export const getMovieById = async (id) => {
  const res = await api.get(`/movies/${id}`);
  return res.data;
};

// Admin: add a new movie
export const addMovie = async (movieData) => {
  const res = await api.post("/movies", movieData);
  return res.data;
};

// Admin: update a movie
export const updateMovie = async (id, movieData) => {
  const res = await api.put(`/movies/${id}`, movieData);
  return res.data;
};

// Admin: delete a movie
export const deleteMovie = async (id) => {
  const res = await api.delete(`/movies/${id}`);
  return res.data;
};

// User: toggle favorite
export const toggleFavorite = async (id) => {
  const res = await api.post(`/movies/${id}/favorite`);
  return res.data;
};

// Get user's favorite movies
export const getFavorites = async () => {
  const res = await api.get("/movies/favorites");
  return res.data;
};
