import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminSidebar from "../../../components/AdminSidebar/AdminSidebar";
// import { getGenres, addGenre, deleteGenre } from "../../../api/genreApi";
import { getGenres,addGenre,deleteGenre } from "../../../api/genre_api";

export default function ManageGenres() {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newGenre, setNewGenre] = useState({ name: "", description: "" });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchGenres();
  }, []);

  const fetchGenres = async () => {
    try {
      setLoading(true);
      const res = await getGenres();
      if (res.status) {
        setGenres(res.genres || []);
      }
    } catch (err) {
      console.error("Error fetching genres:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddGenre = async (e) => {
    e.preventDefault();
    if (!newGenre.name.trim()) {
      setMessage({ type: "danger", text: "Genre name is required" });
      return;
    }

    try {
      setSubmitting(true);
      const res = await addGenre(newGenre);
      if (res.status) {
        setMessage({ type: "success", text: "Genre added successfully!" });
        setNewGenre({ name: "", description: "" });
        setShowModal(false);
        fetchGenres();
      } else {
        setMessage({ type: "danger", text: res.message || "Failed to add genre" });
      }
    } catch (err) {
      setMessage({ type: "danger", text: "An error occurred" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteGenre = async (id) => {
    if (!window.confirm("Are you sure you want to delete this genre?")) {
      return;
    }

    try {
      const res = await deleteGenre(id);
      if (res.status) {
        setMessage({ type: "success", text: "Genre deleted successfully!" });
        fetchGenres();
      } else {
        setMessage({ type: "danger", text: res.message || "Failed to delete genre" });
      }
    } catch (err) {
      setMessage({ type: "danger", text: "An error occurred" });
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main">
        {/* Header */}
        <div className="admin-header">
          <div>
            <h1 className="admin-title">Manage Genres</h1>
            <p className="admin-subtitle">Organize your movie genres</p>
          </div>
          <div className="admin-actions">
            <button 
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              <i className="bi bi-plus-lg"></i> Add Genre
            </button>
          </div>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div className={`alert alert-${message.type} mb-4`}>
            {message.text}
          </div>
        )}

        {/* Genres Grid */}
        {loading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "40vh" }}>
            <div className="spinner"></div>
          </div>
        ) : genres.length > 0 ? (
          <div className="genres-grid">
            {genres.map((genre) => (
              <div className="genre-card" key={genre._id}>
                <div className="genre-info">
                  <h3>{genre.name}</h3>
                  <p>{genre.description || "No description"}</p>
                  <span className="genre-count">
                    {genre.movieCount || 0} movies
                  </span>
                </div>
                <div className="genre-actions">
                  <button 
                    className="btn-icon delete"
                    onClick={() => handleDeleteGenre(genre._id)}
                    title="Delete Genre"
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <i className="bi bi-tag"></i>
            <h3>No Genres Found</h3>
            <p>Add your first genre to get started</p>
            <button 
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              Add Genre
            </button>
          </div>
        )}
      </div>

      {/* Add Genre Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Genre</h3>
              <button 
                className="btn-close"
                onClick={() => setShowModal(false)}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
            <form onSubmit={handleAddGenre}>
              <div className="modal-body">
                <div className="form-group mb-3">
                  <label className="form-label">Genre Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newGenre.name}
                    onChange={(e) => setNewGenre({ ...newGenre, name: e.target.value })}
                    placeholder="e.g., Action, Comedy, Drama"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newGenre.description}
                    onChange={(e) => setNewGenre({ ...newGenre, description: e.target.value })}
                    placeholder="Brief description of this genre"
                    rows="3"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-light"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? "Adding..." : "Add Genre"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .genres-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .genre-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          transition: all 0.3s ease;
        }

        .genre-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-xl);
          border-color: var(--primary-color);
        }

        .genre-info h3 {
          color: var(--text-primary);
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }

        .genre-info p {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .genre-count {
          color: var(--primary-light);
          font-size: 0.85rem;
          font-weight: 500;
        }

        .genre-actions {
          display: flex;
          gap: 0.5rem;
        }

        .btn-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: none;
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary-light);
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .btn-icon:hover {
          background: var(--primary-color);
          color: white;
        }

        .btn-icon.delete {
          background: rgba(239, 68, 68, 0.1);
          color: var(--danger-color);
        }

        .btn-icon.delete:hover {
          background: var(--danger-color);
          color: white;
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
        }

        .empty-state i {
          font-size: 4rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .empty-state h3 {
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .empty-state p {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }

        .modal-content {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          width: 100%;
          max-width: 500px;
          animation: fadeInUp 0.3s ease;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .modal-header h3 {
          margin: 0;
          color: var(--text-primary);
        }

        .modal-body {
          padding: 1.5rem;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          padding: 1.5rem;
          border-top: 1px solid var(--border-color);
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .mb-3 {
          margin-bottom: 1rem;
        }

        .mb-4 {
          margin-bottom: 1.5rem;
        }
      `}</style>
    </div>
  );
}

