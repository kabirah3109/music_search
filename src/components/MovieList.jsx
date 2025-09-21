import React from 'react';
import MovieCard from './MovieCard';
import Loading from './Loading';
import './MovieList.css';

const MovieList = ({ movies, loading }) => {
  if (loading) {
    return <Loading />;
  }

  if (movies.length === 0) {
    return (
      <div className="no-results">
        <p>No movies found. Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;