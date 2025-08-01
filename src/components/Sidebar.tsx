import { useState } from 'react';
import {
  Home,
  Search,
  Library,
  Plus,
  Heart,
  Clock,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  setCurrentView,
  isCollapsed = false,
  onToggleCollapse = () => {}
}) => {
  const [isHoveringCollapse, setIsHoveringCollapse] = useState(false);

  const mainNavItems = [
    { id: 'home', icon: Home, label: 'Discover' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'trending', icon: Library, label: 'Trending' },
    { id: 'library', icon: Library, label: 'My Music' },
  ];

  const playlistItems = [
    { name: 'Liked Tracks', icon: Heart, count: 42 },
    { name: 'Recently Played', icon: Clock, count: 15 },
  ];

  return (
    <div
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } h-full flex flex-col transition-all duration-300 bg-black text-white`}
      /* Removed border-r border-neutral-800 for no separator */
    >
      {/* Logo + Toggle */}
      <div className="flex items-center justify-between p-5">
        {/* Removed border-b border-neutral-800 */}
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold tracking-widest text-white">
              LIT
            </div>
            <span className="text-xs text-neutral-400 bg-neutral-800 px-2 py-1 rounded-full">
              Beta
            </span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-full hover:bg-neutral-800 transition duration-300"
          onMouseEnter={() => setIsHoveringCollapse(true)}
          onMouseLeave={() => setIsHoveringCollapse(false)}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight
              className={`w-4 h-4 transition-transform duration-300 ${
                isHoveringCollapse ? 'scale-110' : ''
              } text-neutral-400 hover:text-white`}
            />
          ) : (
            <ChevronLeft
              className={`w-4 h-4 transition-transform duration-300 ${
                isHoveringCollapse ? 'scale-110' : ''
              } text-neutral-400 hover:text-white`}
            />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="px-3 py-4 flex-1 overflow-y-auto">
        <ul className="space-y-1">
          {mainNavItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentView === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center w-full p-3 rounded-xl transition-all duration-300 group ${
                    isActive
                      ? 'bg-neutral-800 text-white'
                      : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-lg ${
                      isActive
                        ? 'bg-neutral-700 text-white'
                        : 'bg-neutral-900 group-hover:bg-neutral-800 group-hover:text-white'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                  {!isCollapsed && (
                    <span className="ml-3 text-sm font-medium">{item.label}</span>
                  )}
                  {isActive && !isCollapsed && (
                    <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Playlists */}
      <div className="px-3 py-4">
        {/* Removed border-t border-neutral-800 */}
        <button
          className={`flex items-center w-full p-3 rounded-xl transition-all duration-300 group ${
            isCollapsed ? 'justify-center' : 'justify-start'
          } text-neutral-400 hover:bg-neutral-800 hover:text-white`}
        >
          <div className="p-1.5 rounded-lg bg-neutral-900 group-hover:bg-neutral-800">
            <Plus className="w-4 h-4" />
          </div>
          {!isCollapsed && <span className="ml-3 text-sm font-medium">Create Mix</span>}
        </button>

        <h3
          className={`mt-4 mb-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
            isCollapsed ? 'opacity-0 h-0' : 'opacity-100 px-3'
          } text-neutral-500`}
        >
          Your Library
        </h3>

        <ul className="space-y-1">
          {playlistItems.map((playlist, index) => {
            const IconComponent = playlist.icon;
            return (
              <li key={index}>
                <button
                  className={`flex items-center w-full p-2 rounded-lg transition-all duration-200 group ${
                    isCollapsed ? 'justify-center' : 'justify-between'
                  } text-neutral-400 hover:bg-neutral-800 hover:text-white`}
                >
                  <div className="flex items-center">
                    <div className="p-1 rounded-md bg-neutral-900 group-hover:bg-neutral-800">
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>
                    {!isCollapsed && (
                      <span className="ml-3 text-sm truncate max-w-[120px]">{playlist.name}</span>
                    )}
                  </div>
                  {!isCollapsed && (
                    <span className="text-xs text-neutral-400 bg-neutral-800 px-1.5 py-0.5 rounded-full">
                      {playlist.count}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
