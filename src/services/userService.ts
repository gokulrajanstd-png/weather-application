import { doc, updateDoc, getDoc, arrayUnion, arrayRemove, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';

// Types for user preferences
export interface UserPreferences {
    temperatureUnit: 'celsius' | 'fahrenheit';
    windSpeedUnit: 'kmh' | 'mph';
    timeFormat: '12h' | '24h';
}

export interface FavoriteLocation {
    id: string;
    name: string;
    coordinates: { lat: number; lng: number };
    addedAt: Date;
}

export interface AlertSettings {
    enabled: boolean;
    types: string[];
}

// Get user preferences
export const getUserPreferences = async (uid: string): Promise<UserPreferences | null> => {
    try {
        const userDoc = await getDoc(doc(db, 'users', uid));
        if (userDoc.exists()) {
            return userDoc.data().preferences as UserPreferences;
        }
        return null;
    } catch (error) {
        console.error('Error getting user preferences:', error);
        throw error;
    }
};

// Update user preferences
export const updateUserPreferences = async (uid: string, preferences: Partial<UserPreferences>): Promise<void> => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
            preferences: preferences,
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error('Error updating preferences:', error);
        throw error;
    }
};

// Update single preference
export const updateSinglePreference = async (uid: string, key: keyof UserPreferences, value: string): Promise<void> => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
            [`preferences.${key}`]: value,
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error('Error updating preference:', error);
        throw error;
    }
};

// Add favorite location
export const addFavoriteLocation = async (uid: string, location: Omit<FavoriteLocation, 'id' | 'addedAt'>): Promise<void> => {
    try {
        const userRef = doc(db, 'users', uid);
        const newFavorite: FavoriteLocation = {
            ...location,
            id: `fav_${Date.now()}`,
            addedAt: new Date()
        };
        await updateDoc(userRef, {
            favoriteLocations: arrayUnion(newFavorite),
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error('Error adding favorite location:', error);
        throw error;
    }
};

// Remove favorite location
export const removeFavoriteLocation = async (uid: string, locationId: string): Promise<void> => {
    try {
        const userRef = doc(db, 'users', uid);
        const userDoc = await getDoc(userRef);

        if (userDoc.exists()) {
            const favorites = userDoc.data().favoriteLocations || [];
            const locationToRemove = favorites.find((loc: FavoriteLocation) => loc.id === locationId);

            if (locationToRemove) {
                await updateDoc(userRef, {
                    favoriteLocations: arrayRemove(locationToRemove),
                    updatedAt: serverTimestamp()
                });
            }
        }
    } catch (error) {
        console.error('Error removing favorite location:', error);
        throw error;
    }
};

// Get favorite locations
export const getFavoriteLocations = async (uid: string): Promise<FavoriteLocation[]> => {
    try {
        const userDoc = await getDoc(doc(db, 'users', uid));
        if (userDoc.exists()) {
            return userDoc.data().favoriteLocations || [];
        }
        return [];
    } catch (error) {
        console.error('Error getting favorite locations:', error);
        throw error;
    }
};

// Update alert settings
export const updateAlertSettings = async (uid: string, settings: Partial<AlertSettings>): Promise<void> => {
    try {
        const userRef = doc(db, 'users', uid);
        const userDoc = await getDoc(userRef);

        if (userDoc.exists()) {
            const currentSettings = userDoc.data().alertSettings || {};
            await updateDoc(userRef, {
                alertSettings: { ...currentSettings, ...settings },
                updatedAt: serverTimestamp()
            });
        }
    } catch (error) {
        console.error('Error updating alert settings:', error);
        throw error;
    }
};
