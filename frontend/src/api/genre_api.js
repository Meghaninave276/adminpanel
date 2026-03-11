import api from "./api";

// Get all genres
export const getGenres = async () => {
  try {
    const response = await api.get("/genres");
    return response.data;
  } catch (error) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to fetch genres",
    };
  }
};

// Add genre
export const addGenre = async (genreData) => {
  try {
    const response = await api.post("/genres", genreData);
    return response.data;
  } catch (error) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to add genre",
    };
  }
};

// Update genre
export const updateGenre = async (id, genreData) => {
  try {
    const response = await api.put(`/genres/${id}`, genreData);
    return response.data;
  } catch (error) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to update genre",
    };
  }
};

// Delete genre
export const deleteGenre = async (id) => {
  try {
    const response = await api.delete(`/genres/${id}`);
    return response.data;
  } catch (error) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to delete genre",
    };
  }
};

