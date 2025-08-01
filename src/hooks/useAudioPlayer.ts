import { useEffect, useRef, useState } from 'react';
import { Track } from '../types/music';

export const useAudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(new Audio());
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  // Handle setting and playing new track
  const playTrack = (track: Track) => {
    const audio = audioRef.current;

    if (track.audioUrl !== currentTrack?.audioUrl) {
      audio.pause();
      audio.src = track.audioUrl;
      audio.load();

      audio.play().then(() => {
        setCurrentTrack(track);
        setIsPlaying(true);
      }).catch(err => {
        console.error('Audio play error:', err);
        setIsPlaying(false);
      });
    } else {
      togglePlayPause();
    }
  };

  const togglePlayPause = () => {
    const audio = audioRef.current;

    if (!audio.src) return;

    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(console.error);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const seekTo = (time: number) => {
    const audio = audioRef.current;
    audio.currentTime = time;
    setCurrentTime(time);
  };

  const setVolumeLevel = (vol: number) => {
    const audio = audioRef.current;
    audio.volume = vol;
    setVolume(vol);
  };

  useEffect(() => {
    const audio = audioRef.current;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleDurationChange = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.src = '';
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  return {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    playTrack,
    togglePlayPause,
    seekTo,
    setVolumeLevel,
  };
};
