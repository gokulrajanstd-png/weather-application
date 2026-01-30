import React, { useState } from 'react';
import { Search, Navigation } from 'lucide-react';
import { Theme } from '../types';

interface Props {
  onSearch: (term: string) => void;
  onLocate: () => void;
  isLoading: boolean;
  theme: Theme;
}

const SearchBar: React.FC<Props> = ({ onSearch, onLocate, isLoading, theme }) => {
  const [term, setTerm] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (term.trim()) {
      onSearch(term);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative flex items-center group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className={`h-5 w-5 ${theme.secondary} transition-colors duration-500`} />
        </div>
        <input
          type="text"
          className={`block w-full pl-12 pr-12 py-4 bg-white/90 backdrop-blur-sm border ${theme.panel} rounded-full text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-opacity-50 focus:border-transparent shadow-sm transition-all duration-300 ${isLoading ? 'opacity-80' : ''}`}
          // We apply the ring color dynamically via style because Tailwind ring utility with arbitrary values can be tricky with string interpolation
          style={{ '--tw-ring-color': theme.chart } as React.CSSProperties} 
          placeholder="Search city..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          disabled={isLoading}
        />
        {/* Helper class for dynamic ring since inline style above is for custom property */}
        <style>{`.focus\\:ring-2:focus { box-shadow: 0 0 0 2px ${theme.chart}40; }`}</style>
        
        <button
          type="button"
          onClick={onLocate}
          className={`absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer hover:scale-110 transition-all duration-200`}
          disabled={isLoading}
          title="Use current location"
        >
          <Navigation className={`h-5 w-5 ${isLoading ? 'animate-pulse text-slate-300' : theme.secondary}`} />
        </button>
      </form>
    </div>
  );
};

export default SearchBar;