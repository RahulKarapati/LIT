import { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import Player from './components/Player';
import { Track } from './types/music';
import { useAudioPlayer } from './hooks/useAudioPlayer';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    playTrack,
    togglePlayPause,
    seekTo,
    setVolumeLevel,
  } = useAudioPlayer();

  const handleTrackSelect = (track: Track) => {
    playTrack(track);
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Background Gradient */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-gray-900 via-purple-900/20 to-black transition-all duration-1000" />

      {/* App Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Main Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <Sidebar 
            currentView={currentView} 
            setCurrentView={setCurrentView} 
            isCollapsed={sidebarCollapsed}
            onToggleCollapse={toggleSidebar}
          />

          {/* Content Area */}
          <div className="flex-1 flex flex-col transition-all duration-300">
            {/* Main Content */}
            <MainContent
              currentView={currentView}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onTrackSelect={handleTrackSelect}
              currentTrack={currentTrack}
              isPlaying={isPlaying}
            />

            {/* Player */}
            <Player
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              currentTime={currentTime}
              duration={duration}
              volume={volume}
              onTogglePlayPause={togglePlayPause}
              onSeek={seekTo}
              onVolumeChange={setVolumeLevel}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
