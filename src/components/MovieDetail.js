import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './MovieDetail.css';

function MovieDetail() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchMovie() {
            try {
                const response = await fetch(`/api/movies/${id}`);
                if (!response.ok) {
                    throw new Error('Movie not found');
                }
                const payload = await response.json();
                setMovie(payload.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchMovie();
    }, [id]);

    // Localize release_date based on browser settings
    function formatDate(dateStr) {
        if (!dateStr) return 'Unknown';
        // The date format in the JSON is DD/MM/YY
        const parts = dateStr.split('/');
        if (parts.length !== 3) return dateStr;
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1; // 0-indexed
        let year = parseInt(parts[2], 10);
        // Handle 2-digit year: assume 1900s for values >= 25, 2000s for < 25
        if (year < 100) {
            year = year >= 25 ? 1900 + year : 2000 + year;
        }
        const date = new Date(year, month, day);
        return new Intl.DateTimeFormat(navigator.language, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(date);
    }

    function getRatingColor(rating) {
        if (rating >= 7.5) return '#4caf50';
        if (rating >= 5) return '#ff9800';
        return '#f44336';
    }

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading movie details...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <h2>😔 {error}</h2>
                <Link to="/" className="back-button">← Back to Movies</Link>
            </div>
        );
    }

    return (
        <div className="movie-detail-page">
            <Link to="/" className="back-button" id="back-to-list">
                ← Back to Movies
            </Link>

            <div className="detail-card">
                <div className="detail-header">
                    <h1 className="detail-title">{movie.title}</h1>
                    {movie.original_title !== movie.title && (
                        <p className="original-title">
                            Original: <em>{movie.original_title}</em>
                        </p>
                    )}
                    {movie.tagline && (
                        <p className="detail-tagline">"{movie.tagline}"</p>
                    )}
                </div>

                <div className="detail-meta">
                    <div className="meta-item">
                        <span className="meta-label">📅 Release Date</span>
                        <span className="meta-value">{formatDate(movie.release_date)}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-label">⏱️ Runtime</span>
                        <span className="meta-value">{movie.runtime} min</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-label">📊 Status</span>
                        <span className="meta-value status-badge">{movie.status}</span>
                    </div>
                    <div className="meta-item rating-item">
                        <span className="meta-label">⭐ Rating</span>
                        <div className="rating-display">
                            <span
                                className="rating-number"
                                style={{ color: getRatingColor(movie.vote_average) }}
                            >
                                {movie.vote_average}
                            </span>
                            <span className="rating-max">/ 10</span>
                            <span className="vote-count">({movie.vote_count} votes)</span>
                        </div>
                    </div>
                </div>

                {/* Rating bar */}
                <div className="rating-bar-container">
                    <div
                        className="rating-bar"
                        style={{
                            width: `${(movie.vote_average / 10) * 100}%`,
                            backgroundColor: getRatingColor(movie.vote_average),
                        }}
                    ></div>
                </div>

                <div className="detail-overview">
                    <h2>Overview</h2>
                    <p>{movie.overview || 'No overview available.'}</p>
                </div>
            </div>
        </div>
    );
}

export default MovieDetail;
