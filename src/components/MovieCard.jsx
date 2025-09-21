import React, { useState, useEffect } from 'react';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const [details, setDetails] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
//   const API_KEY = process.env.REACT_APP_OMDB_API_KEY || '10b56bc1';
const API_KEY = '10b56bc1';
  const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&i=`;

  const fetchMovieDetails = async () => {
    if (showDetails && !details) {
      try {
        const response = await fetch(`${API_URL}${movie.imdbID}`);
        const data = await response.json();
        setDetails(data);
      } catch (error) {
        console.error('Error fetching movie details:', error);
      }
    }
  };

  useEffect(() => {
    if (showDetails) {
      fetchMovieDetails();
    }
  }, [showDetails]);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  const placeholderImage = "https://via.placeholder.com/300x450?text=No+Image+Available";

  return (
    <div className="movie-card">
      <div className="movie-poster-container">
        <img 
          src={movie.Poster !== 'N/A' ? movie.Poster : placeholderImage} 
          alt={movie.Title}
          className="movie-poster"
          onError={(e) => {
            e.target.src = placeholderImage;
          }}
        />
        <button 
          className="details-button"
          onClick={toggleDetails}
          aria-label={showDetails ? "Hide details" : "Show details"}
        >
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        <p className="movie-type">{movie.Type}</p>
      </div>

      {showDetails && details && (
        <div className="movie-details">
          <p><strong>Released:</strong> {details.Released}</p>
          <p><strong>Runtime:</strong> {details.Runtime}</p>
          <p><strong>Genre:</strong> {details.Genre}</p>
          <p><strong>Director:</strong> {details.Director}</p>
          <p><strong>Actors:</strong> {details.Actors}</p>
          <p><strong>Plot:</strong> {details.Plot}</p>
          <p><strong>IMDb Rating:</strong> {details.imdbRating}/10</p>
        </div>
      )}
    </div>
  );
};

export default MovieCard;