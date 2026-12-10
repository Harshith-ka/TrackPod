import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { ControlScreen } from './src/screens/ControlScreen';
import { MapScreen } from './src/screens/MapScreen';
import { Colors } from './src/theme/colors';
import { Device } from 'react-native-ble-plx';
import 'react-native-reanimated';
import 'react-native-gesture-handler';

type Screen = 'home' | 'control' | 'map';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);

  const handleDeviceSelect = (device: Device) => {
    setSelectedDevice(device);
    setCurrentScreen('control');
  };

  const handleBackToHome = () => {
    setSelectedDevice(null);
    setCurrentScreen('home');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {currentScreen === 'home' && (
        <HomeScreen onDeviceSelect={handleDeviceSelect} />
      )}
      {currentScreen === 'control' && selectedDevice && (
        <ControlScreen 
          device={selectedDevice} 
          onBack={handleBackToHome}
          onViewMap={() => setCurrentScreen('map')}
        />
      )}
      {currentScreen === 'map' && (
        <MapScreen onBack={() => setCurrentScreen('control')} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});


