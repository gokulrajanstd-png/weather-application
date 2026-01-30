import React, { useState } from 'react';
import { MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { TAMILNADU_LOCATIONS } from '../../constants';

interface SuggestedLocationsProps {
    onSelectLocation: (location: string) => void;
    theme: any;
}

const SuggestedLocations: React.FC<SuggestedLocationsProps> = ({ onSelectLocation, theme }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSelect = (coords: string) => {
        onSelectLocation(coords);
        setIsExpanded(false);
    };

    return (
        <div className="mb-4">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`flex items-center gap-2 text-sm font-medium ${theme.secondary} hover:underline`}
            >
                <MapPin className="w-4 h-4" />
                <span>Tamil Nadu Cities</span>
                {isExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                ) : (
                    <ChevronDown className="w-4 h-4" />
                )}
            </button>

            {isExpanded && (
                <div className={`mt-2 p-3 rounded-xl ${theme.panel} backdrop-blur-md border shadow-lg max-h-64 overflow-y-auto`}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                        {TAMILNADU_LOCATIONS.map((loc) => (
                            <button
                                key={loc.name}
                                onClick={() => handleSelect(loc.coords)}
                                className={`
                                    text-left px-3 py-2 rounded-lg text-sm
                                    ${theme.secondary} hover:bg-white/30
                                    transition-colors duration-150
                                    border border-transparent hover:border-white/20
                                `}
                            >
                                <span className={`font-medium ${theme.primary}`}>{loc.name}</span>
                                <span className="block text-xs opacity-70">{loc.region}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SuggestedLocations;
