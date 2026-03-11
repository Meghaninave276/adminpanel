import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api";
import Loader from "../../components/Loader/Loader";
import MovieCard from "../../components/MovieCard/MovieCard";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [genres, setGenres] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchMovies();
    fetchGenres();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await api.get("/movies?page=1&limit=8");
      if (response.data.status) {
        setMovies(response.data.data || response.data.movies || []);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchGenres = async () => {
    try {
      const response = await api.get("/genres");
      if (response.data.status) {
        setGenres(response.data.data || []);
      }
    } catch (error) {
      console.error("Error fetching genres:", error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchMovies();
      return;
    }
    try {
      const response = await api.get(`/movies/search?q=${searchQuery}`);
      if (response.data.status) {
        setMovies(response.data.data || []);
      }
    } catch (error) {
      console.error("Error searching movies:", error);
    }
  };

  const features = [
    {
      icon: "bi-film",
      title: "Massive Movie Collection",
      description:
        "Access thousands of movies across all genres, from classics to the latest releases.",
    },
    {
      icon: "bi-star",
      title: "Rate & Review",
      description:
        "Share your thoughts and rate movies to help others discover great films.",
    },
    {
      icon: "bi-bookmark",
      title: "Personal Watchlist",
      description:
        "Create your own watchlist and never miss a movie you want to watch.",
    },
    {
      icon: "bi-people",
      title: "Community",
      description:
        "Connect with movie lovers and discover new favorites through recommendations.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="hero-content" data-aos="fade-right">
                <h1 className="hero-title">
                  Discover Your Next <span>Favorite Movie</span>
                </h1>
                <p className="hero-subtitle">
                  Stream, review, and manage your movie collection with our
                  enterprise-level platform. Join millions of movie enthusiasts
                  worldwide.
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <Link to="/signup" className="btn btn-primary btn-lg">
                    Get Started <i className="bi bi-arrow-right"></i>
                  </Link>
                  <Link to="/signin" className="btn btn-outline-light btn-lg">
                    Sign In
                  </Link>
                </div>

                <div className="hero-stats">
                  <div className="stat-item">
                    <div className="stat-number">10K+</div>
                    <div className="stat-label">Movies</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">50K+</div>
                    <div className="stat-label">Users</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">100K+</div>
                    <div className="stat-label">Reviews</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="floating-posters" data-aos="fade-left">
                <div className="floating-poster">
                  <img
                    src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400"
                    alt="Movie Poster"
                  />
                </div>
                <div className="floating-poster">
                  <img
                    src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400"
                    alt="Movie Poster"
                  />
                </div>
                <div className="floating-poster">
                  <img
                    src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400"
                    alt="Movie Poster"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <form onSubmit={handleSearch} className="search-form">
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="input-group input-group-lg">
                  <span className="input-group-text bg-white border-end-0">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control border-start-0"
                    placeholder="Search for movies, genres, actors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button className="btn btn-primary" type="submit">
                    Search
                  </button>
                </div>
              </div>
            </div>
          </form>

          {/* Genre Tags */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            {genres.slice(0, 8).map((genre) => (
              <span
                key={genre._id}
                className="badge bg-light text-dark px-3 py-2"
                style={{ cursor: "pointer" }}
              >
                {genre.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Why Choose CineVault?</h2>
            <p className="section-subtitle">
              Everything you need to manage and enjoy your movie experience
            </p>
          </div>
          <div className="row g-4">
            {features.map((feature, index) => (
              <div className="col-md-6 col-lg-3" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="feature-card h-100">
                  <div className="feature-icon">
                    <i className={`bi ${feature.icon}`}></i>
                  </div>
                  <h4 className="feature-title">{feature.title}</h4>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Movies Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Popular Movies</h2>
            <Link to="/movies" className="btn btn-outline-primary">
              View All <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
          {loading ? (
            <Loader />
          ) : (
            <div className="row g-4">
              {movies.length > 0 ? (
                movies.slice(0, 8).map((movie) => (
                  <div className="col-sm-6 col-md-4 col-lg-3" key={movie._id}>
                    <MovieCard movie={movie} />
                  </div>
                ))
              ) : (
                <div className="col-12 text-center py-5">
                  <i className="bi bi-film display-1 text-muted"></i>
                  <p className="mt-3">No movies found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="about-image">
                <img
                  src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600"
                  alt="About CineVault"
                  className="img-fluid rounded-3"
                />
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div className="about-content">
                <h2>
                  Your Ultimate Movie <span className="text-gradient">Companion</span>
                </h2>
                <p className="lead">
                  CineVault is an enterprise-level movie management platform
                  designed for movie enthusiasts who want more than just streaming.
                </p>
                <ul className="about-list">
                  <li>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Comprehensive movie database with detailed information</span>
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Advanced search and filtering capabilities</span>
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Personalized recommendations based on your preferences</span>
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Community-driven reviews and ratings</span>
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Create and manage your watchlist</span>
                  </li>
                </ul>
                <Link to="/signup" className="btn btn-primary btn-lg mt-3">
                  Join Now <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-gradient text-white">
        <div className="container text-center">
          <h2 className="mb-3">Ready to Start Your Movie Journey?</h2>
          <p className="mb-4 opacity-75">
            Join thousands of movie lovers and discover your next favorite film
          </p>
          <Link to="/signup" className="btn btn-light btn-lg">
            Get Started for Free
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;

