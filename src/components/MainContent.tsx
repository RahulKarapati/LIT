import React, { useEffect, useState } from 'react';
import {
  TrendingUp,
  Headphones,
  Sparkles,
} from 'lucide-react';
import SearchBar from './SearchBar';
import PlaylistCard from './PlaylistCard';
import TrackList from './TrackList';
import { Track } from '../types/music';
import { ytmusicApi } from '../services/ytmusicApi';  // updated import

interface MainContentProps {
  currentView: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onTrackSelect: (track: Track) => void;
  currentTrack: Track | null;
  isPlaying: boolean;
}

const genreImages: Record<string, string> = {
  trance: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=300',
  house: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300',
  techno: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=300',
  electronic: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=300',
  ambient: 'https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=300',
  progressive: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300',
};

const MainContent: React.FC<MainContentProps> = ({
  currentView,
  searchQuery,
  setSearchQuery,
  onTrackSelect,
  currentTrack,
  isPlaying,
}) => {
  const [popularTracks, setPopularTracks] = useState<Track[]>([]);
  const [searchResults, setSearchResults] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [genres, setGenres] = useState<string[]>([]);
  // Removed featuredArtists and setFeaturedArtists since unused
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    fetchInitialData();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      searchTracks();
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Removed unused loadPopularTracks function (replaced by fetchInitialData)

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const popular = await ytmusicApi.getPopularTracks();
      setPopularTracks(popular);

      // Extract unique genres dynamically from popular tracks
      const uniqueGenres = Array.from(
        new Set(popular.map((track) => track.genre || 'Unknown').filter(Boolean))
      );
      setGenres(uniqueGenres);
      
      // If you want featured artists, implement API and update here
      
    } catch (err) {
      console.error('Failed to fetch initial data', err);
    } finally {
      setLoading(false);
    }
  };

  const searchTracks = async () => {
    setLoading(true);
    try {
      const results = await ytmusicApi.searchTracks(searchQuery);
      setSearchResults(results);
    } catch (err) {
      console.error('Search failed', err);
    } finally {
      setLoading(false);
    }
  };

  const loadGenreTracks = async (genre: string) => {
    try {
      const tracks = await ytmusicApi.getTracksByGenre(genre);
      return tracks.slice(0, 5);
    } catch (error) {
      console.error(`Error loading ${genre} tracks`, error);
      return [];
    }
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="flex-1 bg-black text-white overflow-y-auto">
      {/* Top Header: greeting/time on top row and search/account on bottom row */}
      <div className="sticky top-0 bg-black/80 backdrop-blur-lg z-10 p-6 border-b border-gray-800">
        {/* Greeting and Time */}
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-white">{getGreeting()}</h1>
          <div className="bg-black/50 backdrop-blur-md rounded-full px-4 py-2 border border-gray-700 shadow-lg">
            <p className="text-blue-300 text-sm">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
        {/* Search and Account */}
        <div className="flex items-center justify-between ml-auto space-x-4">
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <button
            className="w-10 h-10 rounded-full bg-gray-700 border-2 border-gray-600 flex items-center justify-center shadow-md hover:bg-gray-600 transition-colors duration-300"
            aria-label="User Account"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="User"
              className="w-10 h-10 rounded-full object-cover"
            />
          </button>
        </div>
      </div>

      {/* Featured Genres */}
      <section>
        <div className="flex items-center space-x-3 mb-6">
          <Sparkles className="text-blue-400" />
          <h2 className="text-xl font-semibold text-white">Featured Genres</h2>
        </div>
        {genres.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {genres.map((genre) => (
              <PlaylistCard
                key={genre}
                title={genre.charAt(0).toUpperCase() + genre.slice(1)}
                description={`Top ${genre} tracks`}
                image={
                  popularTracks.find((t) => t.genre === genre)?.image ||
                  'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300'
                }
                onPlay={async () => {
                  const tracks = await loadGenreTracks(genre);
                  if (tracks.length > 0) {
                    onTrackSelect(tracks[0]);
                  }
                }}
                glassmorphism
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-400 italic px-4 py-8">Loading genres...</p>
        )}
      </section>

      {/* Trending Tracks */}
      <section>
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="text-blue-400" />
          <h2 className="text-xl font-semibold text-white">Trending Now</h2>
        </div>
        <div className="bg-black/50 backdrop-blur-md rounded-xl border border-gray-800 p-6 shadow-xl">
          {loading ? (
            <div className="flex flex-col justify-center items-center h-32 space-y-2">
              <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500" />
              <p className="text-blue-400 animate-pulse font-semibold">Loading trending tracks...</p>
            </div>
          ) : (
            <TrackList
              tracks={popularTracks}
              onTrackSelect={onTrackSelect}
              currentTrack={currentTrack}
              isPlaying={isPlaying}
            />
          )}
        </div>
      </section>

      {/* Search Results */}
      {currentView === 'search' && searchQuery && (
        <section>
          <div className="flex items-center space-x-3 mb-6">
            <Headphones className="text-blue-400" />
            <h2 className="text-xl font-semibold text-white">Search Results</h2>
          </div>
          <div className="bg-black/50 backdrop-blur-md rounded-xl border border-gray-800 p-6 shadow-xl">
            {loading ? (
              <div className="flex justify-center items-center h-32">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
              </div>
            ) : searchResults.length > 0 ? (
              <TrackList
                tracks={searchResults}
                onTrackSelect={onTrackSelect}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
              />
            ) : (
              <div className="text-center py-10">
                <p className="text-gray-400">No tracks found matching "{searchQuery}"</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default MainContent;
