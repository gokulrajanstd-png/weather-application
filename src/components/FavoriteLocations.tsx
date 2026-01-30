import React, { useState, useEffect } from 'react';
import { Star, StarOff, MapPin, Loader2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
    getFavoriteLocations,
    addFavoriteLocation,
    removeFavoriteLocation,
    FavoriteLocation
} from '../services/userService';

interface FavoriteLocationsProps {
    currentLocation: string;
    currentCoords?: { lat: number; lng: number };
    onSelectLocation: (location: string) => void;
    theme: any;
}

const FavoriteLocations: React.FC<FavoriteLocationsProps> = ({
    currentLocation,
    currentCoords,
    onSelectLocation,
    theme
}) => {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState<FavoriteLocation[]>([]);
    const [loading, setLoading] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);

    // Load favorites on mount
    useEffect(() => {
        const loadFavorites = async () => {
            if (user?.uid) {
                try {
                    const favs = await getFavoriteLocations(user.uid);
                    setFavorites(favs);
                } catch (err) {
                    console.error('Error loading favorites:', err);
                }
            }
        };
        loadFavorites();
    }, [user?.uid]);

    // Check if current location is a favorite
    useEffect(() => {
        const isCurrentFav = favorites.some(
            fav => fav.name.toLowerCase() === currentLocation.toLowerCase()
        );
        setIsFavorite(isCurrentFav);
    }, [currentLocation, favorites]);

    const handleToggleFavorite = async () => {
        if (!user?.uid || loading) return;

        setLoading(true);
        try {
            if (isFavorite) {
                // Remove from favorites
                const favToRemove = favorites.find(
                    f => f.name.toLowerCase() === currentLocation.toLowerCase()
                );
                if (favToRemove) {
                    await removeFavoriteLocation(user.uid, favToRemove.id);
                    setFavorites(prev => prev.filter(f => f.id !== favToRemove.id));
                }
            } else {
                // Add to favorites
                await addFavoriteLocation(user.uid, {
                    name: currentLocation,
                    coordinates: currentCoords || { lat: 0, lng: 0 }
                });
                // Reload favorites to get the new one with ID
                const updatedFavs = await getFavoriteLocations(user.uid);
                setFavorites(updatedFavs);
            }
        } catch (err) {
            console.error('Error toggling favorite:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveFavorite = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (!user?.uid || loading) return;

        setLoading(true);
        try {
            await removeFavoriteLocation(user.uid, id);
            setFavorites(prev => prev.filter(f => f.id !== id));
        } catch (err) {
            console.error('Error removing favorite:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative">
            {/* Favorite Toggle Button */}
            <button
                onClick={handleToggleFavorite}
                disabled={loading}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200
                    ${isFavorite
                        ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'
                        : `${theme.panel} ${theme.secondary} hover:bg-white/20`
                    }`}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
                {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                ) : isFavorite ? (
                    <Star className="w-5 h-5 fill-current" />
                ) : (
                    <StarOff className="w-5 h-5" />
                )}
                <span className="hidden sm:inline text-sm font-medium">
                    {isFavorite ? 'Saved' : 'Save'}
                </span>
            </button>

            {/* Favorites Dropdown */}
            {favorites.length > 0 && (
                <div className="mt-2">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className={`flex items-center gap-2 text-sm ${theme.secondary} hover:underline`}
                    >
                        <MapPin className="w-4 h-4" />
                        {favorites.length} saved location{favorites.length !== 1 ? 's' : ''}
                    </button>

                    {isExpanded && (
                        <div className={`mt-2 p-2 rounded-lg ${theme.panel} backdrop-blur-md border border-white/20 shadow-lg`}>
                            {favorites.map(fav => (
                                <div
                                    key={fav.id}
                                    onClick={() => {
                                        onSelectLocation(fav.name);
                                        setIsExpanded(false);
                                    }}
                                    className={`flex items-center justify-between p-2 rounded-lg cursor-pointer
                                        ${fav.name.toLowerCase() === currentLocation.toLowerCase()
                                            ? 'bg-white/20'
                                            : 'hover:bg-white/10'
                                        } transition-colors`}
                                >
                                    <span className={`text-sm ${theme.primary}`}>{fav.name}</span>
                                    <button
                                        onClick={(e) => handleRemoveFavorite(e, fav.id)}
                                        className={`p-1 rounded hover:bg-red-100 hover:text-red-600 ${theme.secondary}`}
                                        title="Remove"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default FavoriteLocations;
