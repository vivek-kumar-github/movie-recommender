import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/recommend";

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    if (selectedMovie) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedMovie]);

  const formatOverview = (description = "") => {
    if (!description) return "Description not available.";
    const [firstSentence] = description.split(". ");
    const sentence = firstSentence?.trim();
    if (!sentence) return "Description not available.";
    const capitalized = sentence.charAt(0).toUpperCase() + sentence.slice(1);
    return capitalized.endsWith(".") ? capitalized : `${capitalized}.`;
  };

  const extractKeywords = (description = "") => {
    if (!description) return [];
    const [, ...rest] = description.split(". ");
    const keywordSource = rest.join(" ");
    if (!keywordSource.trim()) return [];

    return keywordSource
      .split(/\s+/)
      .map((word) => word.replace(/[^a-z0-9_]/gi, "").toLowerCase())
      .filter(Boolean)
      .slice(0, 10);
  };

  const searchMovie = async () => {
    if (!query.trim()) {
      alert("Please enter a movie name");
      return;
    }

    setLoading(true);
    setResults([]);

    try {
      const response = await fetch(`${API_URL}?title=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (!response.ok) {
        setResults([]);
        alert(data.error || "Movie not found");
      } else {
        setResults(data.results);
      }
    } catch (err) {
      alert("Backend not reachable. Start your Node server!");
      console.log(err);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchMovie();
  };

  const openDetails = (movie) => {
    setSelectedMovie(movie);
  };

  const closeDetails = () => {
    setSelectedMovie(null);
  };

  const keywordList = selectedMovie ? extractKeywords(selectedMovie.description) : [];

  return (
    <div className="app-container">
      {/* Background gradient overlay */}
      <div className="background-gradient"></div>
      
      {/* Main content */}
      <div className="main-content">
        {/* Header Section */}
        <header className="header-section">
          <div className="logo-container">
            <span className="logo-icon">🎬</span>
            <h1 className="app-title">MovieRecommender</h1>
          </div>
          <p className="app-subtitle">Discover your next favorite film</p>
        </header>

        {/* Search Section */}
        <section className="search-section">
          <div className="search-container">
            <div className="search-input-wrapper">
              <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search for a movie..."
                value={query}
                onKeyDown={handleKeyPress}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <button
              onClick={searchMovie}
              className="search-button"
              disabled={loading}
            >
              {loading ? (
                <span className="button-loading">
                  <span className="spinner"></span>
                  Searching...
                </span>
              ) : (
                <>
                  <span>Search</span>
                  <svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="loading-section">
            <div className="loading-spinner-large"></div>
            <p className="loading-text">Finding perfect recommendations...</p>
          </div>
        )}

        {/* Skeleton Loading */}
        {loading && (
          <div className="results-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="movie-card skeleton-card">
                <div className="skeleton-poster"></div>
                <div className="skeleton-title"></div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && results.length === 0 && query.trim() && (
          <div className="empty-state">
            <div className="empty-icon">🎭</div>
            <h3 className="empty-title">No recommendations found</h3>
            <p className="empty-text">Try searching for a different movie</p>
          </div>
        )}

        {/* Results Grid */}
        {!loading && results.length > 0 && (
          <section className="results-section">
            <h2 className="results-header">
              <span className="results-count">{results.length}</span> Recommendations Found
            </h2>
            <div className="results-grid">
              {results.map((movie, index) => (
                <div
                  key={index}
                  className="movie-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="movie-poster-container">
                    {movie.poster_url ? (
                      <img
                        src={movie.poster_url}
                        alt={movie.title}
                        className="movie-poster"
                        loading="lazy"
                      />
                    ) : (
                      <div className="movie-poster-placeholder">
                        <svg className="placeholder-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                        </svg>
                      </div>
                    )}
                    <div className="movie-overlay">
                      <button
                        className="movie-action-button"
                        type="button"
                        onClick={() => openDetails(movie)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                  <div className="movie-info">
                    <h3 className="movie-title">{movie.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Initial State */}
        {!loading && results.length === 0 && !query.trim() && (
          <div className="welcome-section">
            <div className="welcome-content">
              <h2 className="welcome-title">Welcome to MovieRecommender</h2>
              <p className="welcome-text">
                Enter a movie name above to discover personalized recommendations
              </p>
              <div className="feature-list">
                <div className="feature-item">
                  <span className="feature-icon">🎯</span>
                  <span>Personalized Recommendations</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🔍</span>
                  <span>Smart Search</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">⭐</span>
                  <span>Curated Selection</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedMovie && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="movie-details-title"
          onClick={closeDetails}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeDetails} aria-label="Close details panel">
              &times;
            </button>
            <div className="modal-header">
              <h3 id="movie-details-title">{selectedMovie.title}</h3>
              <p className="modal-subtitle">Recommended just for you</p>
            </div>
            <div className="modal-body">
              <div className="modal-poster-wrapper">
                {selectedMovie.poster_url ? (
                  <img
                    src={selectedMovie.poster_url}
                    alt={selectedMovie.title}
                    className="modal-poster"
                  />
                ) : (
                  <div className="modal-poster-placeholder">
                    <svg className="placeholder-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                      />
                    </svg>
                  </div>
                )}
              </div>
              <div className="modal-details">
                <p className="modal-overview">{formatOverview(selectedMovie.description)}</p>
                {keywordList.length > 0 && (
                  <div className="modal-tags">
                    <h4>Story Highlights</h4>
                    <div className="chip-list">
                      {keywordList.map((keyword, index) => (
                        <span key={`${keyword}-${index}`} className="chip">
                          #{keyword.replace(/_/g, " ")}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-primary" onClick={closeDetails}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
