import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LAST_SEEN_KEY = '@trackpod_last_seen';

export const useLocation = () => {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    })();
  }, []);

  const saveLastSeen = async () => {
    try {
      const currentLoc = await Location.getCurrentPositionAsync({});
      const data = {
        coords: currentLoc.coords,
        timestamp: new Date().toISOString(),
      };
      await AsyncStorage.setItem(LAST_SEEN_KEY, JSON.stringify(data));
      return data;
    } catch (e) {
      console.error('Failed to save location', e);
    }
  };

  const getLastSeen = async () => {
    try {
      const saved = await AsyncStorage.getItem(LAST_SEEN_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error('Failed to get location', e);
      return null;
    }
  };

  return { location, errorMsg, saveLastSeen, getLastSeen };
};
