import { useState, useEffect, useCallback } from 'react';
import { Device } from 'react-native-ble-plx';
import { bleService } from '../services/BLEManager';

export const useBLE = () => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [connectedDevice, setConnectedDevice] = useState<Device | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const scanForDevices = useCallback(async () => {
    const hasPermission = await bleService.requestPermissions();
    if (!hasPermission) return;

    setIsScanning(true);
    setDevices([]);

    bleService.getManager().startDeviceScan(null, null, (error, device) => {
      if (error) {
        console.error('Scan error:', error);
        setIsScanning(false);
        return;
      }

      if (device && device.name?.includes('TrackPod')) {
        setDevices((prev) => {
          if (prev.find((d) => d.id === device.id)) return prev;
          return [...prev, device];
        });
      }
    });

    // Stop scan after 10 seconds
    setTimeout(() => {
      bleService.getManager().stopDeviceScan();
      setIsScanning(false);
    }, 10000);
  }, []);

  const connect = async (device: Device) => {
    try {
      const connected = await bleService.connectToDevice(device.id);
      setConnectedDevice(connected);
      return connected;
    } catch (error) {
      console.error('Connect error:', error);
      throw error;
    }
  };

  const disconnect = async () => {
    await bleService.disconnect();
    setConnectedDevice(null);
  };

  return {
    devices,
    connectedDevice,
    isScanning,
    scanForDevices,
    connect,
    disconnect,
  };
};
