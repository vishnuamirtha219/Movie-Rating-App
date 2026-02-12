import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MovieList.css';

function MovieList() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMovies() {
            try {
                const response = await fetch('/api/movies');
                const payload = await response.json();
                setMovies(payload.data);
            } catch (err) {
                console.error('Failed to fetch movies:', err);
            } finally {
                setLoading(false);
            }
        }
        fetchMovies();
    }, []);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading movies...</p>
            </div>
        );
    }

    return (
        <div className="movie-list-page">
            <header className="page-header">
                <h1>🎬 Movie Browser</h1>
                <p className="subtitle">Discover your next favorite film</p>
            </header>
            <div className="movie-grid">
                {movies.map((movie) => (
                    <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-card">
                        <div className="card-content">
                            <div className="vote-badge">
                                <span className="vote-value">{movie.vote_average}</span>
                                <span className="vote-max">/ 10</span>
                            </div>
                            <h2 className="movie-title">{movie.title}</h2>
                            <p className="movie-tagline">
                                {movie.tagline || <em className="no-tagline">No tagline available</em>}
                            </p>
                        </div>
                        <div className="card-hover-indicator">
                            <span>View Details →</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default MovieList;
