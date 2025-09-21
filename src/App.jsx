import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import './App.css';

const App = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // const API_KEY = process.env.REACT_APP_OMDB_API_KEY || '10b56bc1';
   const API_KEY ='10b56bc1';

  const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=`;

  useEffect(() => {
    if (searchTerm === '') {
      searchMovies('popular');
    }
  }, []);

  const searchMovies = async (term) => {
    if (!term.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}${term}`);
      const data = await response.json();
      
      if (data.Response === 'True') {
        setMovies(data.Search || []);
        setError('');
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term.trim()) {
      searchMovies(term);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Movie Search App</h1>
        <SearchBar onSearch={handleSearch} searchTerm={searchTerm} />
      </header>
      
      <main className="app-main">
        {error && <div className="error-message">{error}</div>}
        <MovieList movies={movies} loading={loading} />
      </main>
      
      <footer className="app-footer">
        <p>Powered by OMDb API</p>
      </footer>
    </div>
  );
};

export default App;
