import React, { useState } from 'react';
import { Play, Heart, MoreHorizontal } from 'lucide-react';

interface PlaylistCardProps {
  title: string;
  description: string;
  image: string;
  onPlay: () => void;
  glassmorphism?: boolean;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({
  title,
  description,
  image,
  onPlay,
  glassmorphism = false,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden transition-all duration-500 cursor-pointer
        ${
          glassmorphism
            ? 'bg-gray-900/30 backdrop-blur-lg border border-gray-700/50 hover:border-blue-400/40'
            : 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-800/50'
        }
        rounded-2xl p-4 shadow-lg hover:shadow-blue-500/20 hover:-translate-y-1.5 focus-within:ring-2 focus-within:ring-blue-400 focus-within:outline-none`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      tabIndex={0} // to make entire card focusable for keyboard users
      aria-label={`Playlist: ${title}`}
    >
      {/* Glow effect on hover */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 to-sky-400/10
          opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
      ></div>

      {/* Image container */}
      <div className="relative mb-4 overflow-hidden rounded-xl aspect-square">
        <img
          src={image}
          alt={title}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-105' : 'scale-100'
          }`}
          loading="lazy"
        />
        {/* Dark gradient overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent
            transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-70'}`}
          aria-hidden="true"
        ></div>

        {/* Play button - appears on hover or focus within card */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPlay();
          }}
          className={`absolute bottom-4 right-4 w-12 h-12 flex items-center justify-center rounded-full
            bg-gradient-to-r from-blue-700 to-blue-500 shadow-lg
            transition-all duration-300 transform
            ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}
            hover:scale-110 hover:shadow-blue-500/40 focus:outline-none focus:ring-2 focus:ring-blue-400`}
          aria-label={`Play ${title}`}
          tabIndex={isHovered ? 0 : -1} // only tab-focusable when visible
        >
          <Play className="w-5 h-5 text-white ml-0.5" />
        </button>

        {/* Action buttons (Like and More) */}
        <div
          className={`absolute top-4 right-4 flex space-x-2 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={!isHovered}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md 
              transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                isLiked
                  ? 'bg-blue-500/90 text-white shadow-blue-500/30'
                  : 'bg-black/40 text-gray-300 hover:bg-black/60 hover:text-sky-400'
              }`}
            aria-pressed={isLiked}
            aria-label={isLiked ? 'Unlike playlist' : 'Like playlist'}
          >
            <Heart
              className={`w-4 h-4 transition-transform ${isLiked ? 'scale-110' : 'scale-100'}`}
              fill={isLiked ? 'currentColor' : 'none'}
            />
          </button>
          <button
            className="w-9 h-9 bg-black/40 rounded-full flex items-center justify-center
              backdrop-blur-md text-gray-300 hover:bg-black/60 hover:text-white 
              transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
            aria-label="More options"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Text content */}
      <div className="relative z-10 space-y-2 px-1">
        <h3
          className={`text-white font-bold text-lg truncate transition-colors duration-300 ${
            isHovered ? 'text-blue-300' : ''
          }`}
        >
          {title}
        </h3>
        <p
          className={`text-sm line-clamp-2 transition-colors duration-300 ${
            isHovered ? 'text-blue-200/90' : 'text-gray-400'
          }`}
        >
          {description}
        </p>
      </div>

      {/* Subtle pulse animation when hovered */}
      {isHovered && (
        <div
          className="absolute inset-0 rounded-2xl border-2 border-blue-400/20 pointer-events-none animate-pulse"
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default PlaylistCard;
