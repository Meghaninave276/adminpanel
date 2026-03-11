import React, { useState, useEffect } from "react";
import api from "../../../api/api";
import { useNavigate, useParams } from "react-router-dom";
import AdminSidebar from "../../../components/AdminSidebar/AdminSidebar";

export default function AddEditMovie() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [movie, setMovie] = useState({
    title: "",
    description: "",
    genre: "",
    releaseYear: "",
    director: "",
    cast: "",
    duration: "",
    poster: "",
  });

  useEffect(() => {
    if (id) fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      const res = await api.get(`/movies/${id}`);
      if (res.data.status) {
        setMovie(res.data.movie);
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = id
        ? await api.put(`/movies/${id}`, movie)
        : await api.post("/movies", movie);

      alert(res.data.message);

      if (res.data.status) {
        navigate("/admin/dashboard");
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="flex">
      <AdminSidebar />

      <div className="ml-64 w-full p-6 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-bold mb-4">
          {id ? "Edit Movie" : "Add Movie"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={movie.title}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            name="genre"
            placeholder="Genre (comma-separated)"
            value={movie.genre}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />

          <input
            type="number"
            name="releaseYear"
            placeholder="Release Year"
            value={movie.releaseYear}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            name="director"
            placeholder="Director"
            value={movie.director}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            name="cast"
            placeholder="Cast (comma-separated)"
            value={movie.cast}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            type="text"
            name="duration"
            placeholder="Duration"
            value={movie.duration}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            type="text"
            name="poster"
            placeholder="Poster URL"
            value={movie.poster}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={movie.description}
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded col-span-2"
          >
            {id ? "Update Movie" : "Add Movie"}
          </button>
        </form>
      </div>
    </div>
  );
}