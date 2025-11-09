import React from 'react';
import { Play, Info } from 'lucide-react';

const Hero = ({ content, onPlayTrailer }) => {
  if (!content) return null;

  return (
    <div className="relative h-[85vh] w-full">
      <div className="absolute inset-0">
        <img
          src={content.backdrop_path}
          alt={content.title || content.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      </div>

      <div className="relative h-full flex flex-col justify-center px-4 md:px-12 max-w-2xl pt-20">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
          {content.title || content.name}
        </h1>
        <div className="flex items-center space-x-4 mb-4">
          <span className="text-green-400 font-semibold text-lg">
            {Math.round(content.vote_average * 10)}% Match
          </span>
          <span className="text-white text-lg">
            {content.release_date?.substring(0, 4) ||
              content.first_air_date?.substring(0, 4)}
          </span>
          {content.media_type && (
            <span className="text-white bg-gray-700/80 px-2 py-0.5 text-sm rounded">
              {content.media_type === 'tv' ? 'TV Show' : 'Movie'}
            </span>
          )}
        </div>
        <p className="text-white text-lg md:text-xl mb-6 line-clamp-3 drop-shadow-lg">
          {content.overview}
        </p>
        <div className="flex space-x-4">
          <button
            onClick={() => onPlayTrailer(content)}
            className="flex items-center space-x-2 bg-white text-black px-8 py-3 rounded hover:bg-white/80 transition-all font-semibold text-lg shadow-lg hover:scale-105"
          >
            <Play size={24} fill="currentColor" />
            <span>Play</span>
          </button>
          <button className="flex items-center space-x-2 bg-gray-500/70 text-white px-8 py-3 rounded hover:bg-gray-500/50 transition-all font-semibold text-lg shadow-lg hover:scale-105">
            <Info size={24} />
            <span>More Info</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
