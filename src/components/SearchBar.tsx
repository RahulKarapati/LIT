import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchQuery, setSearchQuery }) => (
  <div className="flex items-center bg-gray-800 rounded-full px-4 py-2 w-72">
    <Search className="w-5 h-5 text-gray-400 mr-2" />
    <input
      type="text"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search for tracks, artists..."
      className="bg-transparent outline-none text-white placeholder-gray-400 flex-1"
    />
  </div>
);

export default SearchBar;
