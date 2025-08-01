import React, { useState } from 'react';
import { Play, MoreHorizontal, Heart, Share2, Plus } from 'lucide-react';
import { Track } from '../types/music';

interface TrackListProps {
  tracks: Track[];
  onTrackSelect: (track: Track) => void;
  currentTrack: Track | null;
  isPlaying: boolean;
  loading?: boolean;
  glassmorphism?: boolean;
}

const TrackList: React.FC<TrackListProps> = ({ 
  tracks, 
  onTrackSelect, 
  currentTrack, 
  isPlaying,
  loading = false,
  glassmorphism = false
}) => {
  const [likedTracks, setLikedTracks] = useState<Set<string>>(new Set());

  const formatTime = (seconds: number): string => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const floored = Math.floor(seconds);
    const mins = Math.floor(floored / 60);
    const secs = floored % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleLike = (trackId: string) => {
    const newLikedTracks = new Set(likedTracks);
    newLikedTracks.has(trackId) ? newLikedTracks.delete(trackId) : newLikedTracks.add(trackId);
    setLikedTracks(newLikedTracks);
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, index) => (
          <div 
            key={index} 
            className={`flex items-center px-4 py-3 rounded-xl ${
              glassmorphism 
                ? 'bg-gray-800/30 backdrop-blur-md' 
                : 'bg-gray-800/50'
            } animate-pulse`}
          >
            <div className="w-8 text-center">
              <div className="w-6 h-6 bg-gray-700 rounded-full mx-auto"></div>
            </div>
            <div className="w-12 h-12 mx-4 rounded-xl bg-gray-700"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-700 rounded w-3/4"></div>
              <div className="h-3 bg-gray-700 rounded w-1/2"></div>
            </div>
            <div className="flex items-center space-x-3 ml-2">
              <div className="w-12 h-4 bg-gray-700 rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tracks.map((track, index) => {
        const isCurrentTrack = currentTrack?.id === track.id;
        const isLiked = likedTracks.has(track.id);

        return (
          <div
            key={track.id}
            onClick={() => onTrackSelect(track)}
            className={`group flex items-center px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 ${
              glassmorphism 
                ? 'backdrop-blur-md' 
                : ''
            } ${
              isCurrentTrack
                ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/10 border border-purple-500/30'
                : 'hover:bg-gray-800/30 border border-transparent'
            }`}
          >
            {/* Track Index or Play Animation */}
            <div className="w-8 flex justify-center">
              {isCurrentTrack && isPlaying ? (
                <div className="flex space-x-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-4 rounded-full ${
                        isCurrentTrack 
                          ? 'bg-purple-400' 
                          : 'bg-gray-500'
                      }`}
                      style={{
                        animation: `pulse 1s ease-in-out infinite ${i * 0.1}s`,
                        height: `${Math.random() * 12 + 4}px`
                      }}
                    />
                  ))}
                </div>
              ) : (
                <>
                  <span className={`text-sm font-medium ${
                    isCurrentTrack 
                      ? 'text-purple-400' 
                      : 'text-gray-400 group-hover:text-gray-300'
                  } group-hover:hidden`}>
                    {index + 1}
                  </span>
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hidden group-hover:flex shadow-lg hover:scale-110 transition-transform">
                    <Play className="w-3 h-3 text-white ml-0.5" />
                  </div>
                </>
              )}
            </div>

            {/* Cover Image */}
            <div className="relative mx-3">
              <img
                src={track.image}
                alt={track.title}
                className={`w-12 h-12 rounded-xl object-cover shadow-md transition-all duration-300 ${
                  isCurrentTrack ? 'ring-2 ring-purple-500/50' : 'group-hover:ring-1 group-hover:ring-purple-500/30'
                }`}
              />
              {isCurrentTrack && isPlaying && (
                <div className="absolute inset-0 bg-black/30 rounded-xl flex items-center justify-center">
                  <div className="w-6 h-6 bg-purple-500/80 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Play className="w-3 h-3 text-white ml-0.5" />
                  </div>
                </div>
              )}
            </div>

            {/* Track Info */}
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-semibold truncate ${
                isCurrentTrack 
                  ? 'text-purple-200' 
                  : 'text-white'
              }`}>
                {track.title}
              </p>
              <p className="text-xs text-gray-400 truncate flex items-center space-x-1">
                <span>{track.artist}</span>
                {track.genre && (
                  <>
                    <span className="mx-1">•</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      isCurrentTrack 
                        ? 'bg-purple-500/30 text-purple-300' 
                        : 'bg-gray-700/50 text-gray-300'
                    }`}>
                      {track.genre}
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Album (optional) */}
            <p className="hidden lg:block text-gray-400 text-sm mx-6 truncate max-w-xs">
              {track.album}
            </p>

            {/* Actions */}
            <div className="flex items-center space-x-2 ml-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(track.id);
                }}
                className={`p-1.5 rounded-full transition-all duration-200 ${
                  isLiked
                    ? 'text-pink-500 bg-pink-500/10'
                    : 'text-gray-400 hover:text-pink-500 hover:bg-pink-500/10'
                }`}
              >
                <Heart className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} />
              </button>
              <button
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-full transition-all opacity-0 group-hover:opacity-100"
              >
                <Plus className="w-4 h-4" />
              </button>
              <span className={`text-xs w-10 text-center font-mono ${
                isCurrentTrack ? 'text-purple-400' : 'text-gray-500'
              }`}>
                {formatTime(track.duration)}
              </span>
              <button
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-full transition-all opacity-0 group-hover:opacity-100"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-full transition-all opacity-0 group-hover:opacity-100"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TrackList;