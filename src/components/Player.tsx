import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Shuffle,
  Repeat,
  Heart,
  Share2,
  MoreHorizontal,
  Maximize2,
} from 'lucide-react';
import { Track } from '../types/music';

interface PlayerProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  onTogglePlayPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
}

const Player: React.FC<PlayerProps> = ({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  volume,
  onTogglePlayPause,
  onSeek,
  onVolumeChange,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState(0);
  const [isHoveringProgress, setIsHoveringProgress] = useState(false);
  const [isHoveringVolume, setIsHoveringVolume] = useState(false);

  const formatTime = (seconds: number): string => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const floored = Math.floor(seconds);
    const mins = Math.floor(floored / 60);
    const secs = floored % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const percentage = (e.clientX - rect.left) / rect.width;
    onSeek(percentage * duration);
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percentage = (e.clientX - rect.left) / rect.width;
    onVolumeChange(Math.min(1, Math.max(0, percentage)));
  };

  return (
    <div className="h-24 bg-black relative overflow-hidden">
      {/* Glassmorphic overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-md z-0" />

      {/* Main player content */}
      <div className="relative z-10 px-6 flex items-center justify-between h-full text-white">
        {/* Track Info */}
        <div className="flex items-center space-x-4 w-1/3 min-w-[300px]">
          <div className="relative group">
            <img
              src={currentTrack?.image || 'https://via.placeholder.com/64x64?text=🎵'}
              alt={currentTrack?.title || 'No Track'}
              className={`w-14 h-14 rounded-xl object-cover shadow-lg border transition-all duration-500 ${
                isPlaying ? 'border-white/10' : 'border-gray-700/50 group-hover:border-white/10'
              }`}
            />
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Play className="w-3 h-3 text-white ml-0.5" />
                </div>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{currentTrack?.title || 'Select a Track'}</p>
            <p className="text-gray-400 text-xs truncate">{currentTrack?.artist || '---'}</p>
            {currentTrack?.genre && (
              <p className="text-[10px] text-white/70 bg-white/5 px-2 py-0.5 rounded-full inline-block mt-1">
                {currentTrack.genre}
              </p>
            )}
          </div>

          <div className="flex space-x-1">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-1.5 rounded-full transition-all duration-200 ${
                isLiked
                  ? 'text-pink-500 bg-pink-500/10'
                  : 'text-gray-400 hover:text-pink-500 hover:bg-pink-500/10'
              }`}
              aria-pressed={isLiked}
              aria-label={isLiked ? 'Unlike track' : 'Like track'}
              type="button"
            >
              <Heart className="w-3.5 h-3.5" fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button
              className="p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Share track"
              type="button"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex flex-col items-center w-1/3 max-w-lg space-y-2">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsShuffled(!isShuffled)}
              className={`p-1.5 rounded-full transition-all duration-200 ${
                isShuffled
                  ? 'text-white bg-white/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
              aria-pressed={isShuffled}
              aria-label="Toggle shuffle"
              type="button"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
              aria-label="Previous track"
              type="button"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              onClick={onTogglePlayPause}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                isPlaying
                  ? 'bg-white/20 shadow hover:bg-white/30'
                  : 'bg-white/10 hover:bg-white/20'
              } hover:scale-105`}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              type="button"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-white" />
              ) : (
                <Play className="w-4 h-4 text-white ml-0.5" />
              )}
            </button>

            <button
              className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
              aria-label="Next track"
              type="button"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            <button
              onClick={() => setRepeatMode((prev) => (prev + 1) % 3)}
              className={`relative p-1.5 rounded-full transition-all duration-200 ${
                repeatMode > 0
                  ? 'text-blue-400 bg-blue-400/10'
                  : 'text-gray-400 hover:text-blue-400 hover:bg-blue-400/10'
              }`}
              aria-label={`Repeat mode ${repeatMode === 0 ? 'off' : repeatMode === 1 ? 'all' : 'one'}`}
              type="button"
            >
              <Repeat className="w-4 h-4" />
              {repeatMode === 2 && (
                <span className="absolute -mt-1 ml-1 text-[8px] text-blue-400">1</span>
              )}
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center space-x-2 w-full">
            <span className="text-xs text-gray-400 w-10 text-right font-mono">
              {formatTime(currentTime)}
            </span>
            <div
              className="flex-1 h-1.5 rounded-full cursor-pointer relative group"
              onClick={handleProgressClick}
              onMouseEnter={() => setIsHoveringProgress(true)}
              onMouseLeave={() => setIsHoveringProgress(false)}
              role="slider"
              aria-valuemin={0}
              aria-valuemax={duration}
              aria-valuenow={currentTime}
              tabIndex={0}
              aria-label="Seek slider"
            >
              <div className="absolute inset-0 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white/50 rounded-full relative transition-all duration-150"
                  style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                >
                  <div
                    className={`absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow transition-all ${
                      isHoveringProgress ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    }`}
                  />
                </div>
              </div>
            </div>
            <span className="text-xs text-gray-400 w-10 font-mono">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume + More Controls */}
        <div className="flex items-center space-x-3 w-1/3 justify-end">
          <button
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
            aria-label="Maximize player"
            type="button"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-2 w-32">
            <Volume2 className="w-4 h-4 text-gray-400" />
            <div
              className="flex-1 h-1.5 rounded-full cursor-pointer relative group"
              onClick={handleVolumeClick}
              onMouseEnter={() => setIsHoveringVolume(true)}
              onMouseLeave={() => setIsHoveringVolume(false)}
              role="slider"
              aria-valuemin={0}
              aria-valuemax={1}
              aria-valuenow={volume}
              tabIndex={0}
              aria-label="Volume slider"
            >
              <div className="absolute inset-0 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white/50 rounded-full relative transition-all duration-150"
                  style={{ width: `${volume * 100}%` }}
                >
                  <div
                    className={`absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow transition-all ${
                      isHoveringVolume ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
            aria-label="More options"
            type="button"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Player;
