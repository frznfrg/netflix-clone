import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const TrailerModal = ({ movie, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!movie) return null;

  const videoKey = movie.video_key;
  const title = movie.title || movie.name;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      <div className="relative w-full max-w-5xl bg-black rounded-lg overflow-hidden shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/80 rounded-full flex items-center justify-center hover:bg-black transition-colors"
        >
          <X size={24} className="text-white" />
        </button>

        <div className="relative pt-[56.25%]">
          {videoKey ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&controls=1&rel=0`}
              title={title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <p className="text-white text-xl">Trailer not available</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-[#181818]">
          <h2 className="text-white text-2xl font-bold mb-2">{title}</h2>
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-green-400 font-semibold">
              {Math.round(movie.vote_average * 10)}% Match
            </span>
            <span className="text-white">
              {movie.release_date?.substring(0, 4) ||
                movie.first_air_date?.substring(0, 4)}
            </span>
            {movie.media_type && (
              <span className="text-white bg-gray-700 px-2 py-0.5 text-sm rounded">
                {movie.media_type === 'tv' ? 'TV Show' : 'Movie'}
              </span>
            )}
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            {movie.overview}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;
