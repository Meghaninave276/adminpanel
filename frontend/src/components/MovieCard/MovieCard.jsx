import React from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <Link to={`/movie/${movie._id}`}>
        <img
          src={movie.poster || "https://via.placeholder.com/300x450"}
          alt={movie.title}
        />
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p>⭐ {movie.averageRating?.toFixed(1) || 0}</p>
        </div>
      </Link>
    </div>
  );
}