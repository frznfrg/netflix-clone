import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import TrailerModal from '../components/TrailerModal';
import { mockMovies, mockHeroContent } from '../mock';

const Home = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (query) => {
    if (!query.trim()) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const allContent = [
      ...mockMovies.trending,
      ...mockMovies.popular,
      ...mockMovies.topRated,
      ...mockMovies.tvShows,
    ];

    const results = allContent.filter(
      (item) =>
        (item.title?.toLowerCase().includes(lowerQuery) ||
          item.name?.toLowerCase().includes(lowerQuery) ||
          item.overview?.toLowerCase().includes(lowerQuery))
    );

    setSearchResults(results);
    setIsSearching(true);
  };

  const handlePlayTrailer = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="bg-black min-h-screen">
      <Navbar onSearch={handleSearch} />

      {!isSearching ? (
        <>
          <Hero content={mockHeroContent} onPlayTrailer={handlePlayTrailer} />

          <div className="relative -mt-32 z-10 space-y-8 pb-20">
            <MovieRow
              title="Trending Now"
              movies={mockMovies.trending}
              onMovieClick={handlePlayTrailer}
            />
            <MovieRow
              title="Popular on Netflix"
              movies={mockMovies.popular}
              onMovieClick={handlePlayTrailer}
            />
            <MovieRow
              title="Top Rated"
              movies={mockMovies.topRated}
              onMovieClick={handlePlayTrailer}
            />
            <MovieRow
              title="TV Shows"
              movies={mockMovies.tvShows}
              onMovieClick={handlePlayTrailer}
            />
          </div>
        </>
      ) : (
        <div className="pt-28 px-4 md:px-12 pb-20">
          <h2 className="text-white text-2xl font-semibold mb-6">
            Search Results ({searchResults.length})
          </h2>
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {searchResults.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => handlePlayTrailer(movie)}
                  className="cursor-pointer transition-transform hover:scale-105"
                >
                  <img
                    src={movie.poster_path}
                    alt={movie.title || movie.name}
                    className="w-full h-auto rounded"
                  />
                  <p className="text-white text-sm mt-2 line-clamp-1">
                    {movie.title || movie.name}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-lg">
              No results found. Try a different search.
            </p>
          )}
        </div>
      )}

      {selectedMovie && (
        <TrailerModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Home;
