import React, { useState } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';

const MovieCard = ({ movie, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  const title = movie.title || movie.name;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const year =
    movie.release_date?.substring(0, 4) ||
    movie.first_air_date?.substring(0, 4) ||
    '2024';

  return (
    <div
      className="relative min-w-[200px] md:min-w-[250px] cursor-pointer transition-all duration-300 ease-in-out"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`rounded overflow-hidden transition-all duration-300 ${
          isHovered ? 'scale-110 shadow-2xl z-20' : 'scale-100'
        }`}
      >
        <img
          src={movie.poster_path}
          alt={title}
          className="w-full h-[300px] md:h-[375px] object-cover"
        />

        {isHovered && (
          <div className="bg-[#181818] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <button
                  onClick={() => onClick(movie)}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Play size={16} fill="currentColor" className="text-black" />
                </button>
                <button className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors">
                  <Plus size={16} className="text-white" />
                </button>
                <button className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors">
                  <ThumbsUp size={14} className="text-white" />
                </button>
              </div>
              <button className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors">
                <ChevronDown size={16} className="text-white" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-green-400 font-semibold">
                  {Math.round(movie.vote_average * 10)}% Match
                </span>
                <span className="text-gray-400">{year}</span>
                {movie.media_type && (
                  <span className="text-gray-400 border border-gray-400 px-1 text-xs">
                    {movie.media_type === 'tv' ? 'TV' : 'HD'}
                  </span>
                )}
              </div>
              <p className="text-white text-sm line-clamp-2">
                {movie.overview}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
