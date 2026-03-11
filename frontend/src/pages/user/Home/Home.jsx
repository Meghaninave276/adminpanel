import React, { useEffect, useState } from "react";
import { getMovies } from "../../../api/movies_api";
import MovieCard from "../../../components/MovieCard/MovieCard";
import Loader from "../../../components/Loader/Loader";
import UserNavbar from "../../../components/Navbar/Navbar";
import "./Home.css";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const res = await getMovies();
      setMovies(res?.data || res?.data?.data || []);
    } catch (err) {
      console.error(err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <UserNavbar />

      <div className="home-container">
        <h1 className="home-title">Discover Amazing Movies</h1>

        <input
          type="text"
          placeholder="Search your favorite movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        {loading ? (
          <Loader />
        ) : (
          <div className="movie-grid">
            {filteredMovies.map(movie => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}