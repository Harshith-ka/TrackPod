import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Platform } from 'react-native';
import { Colors, Spacing } from '../theme/colors';
import { Device } from 'react-native-ble-plx';
import { bleService } from '../services/BLEManager';
import { TRACKPOD_SERVICE_UUID, COMMAND_CHARACTERISTIC_UUID, COMMANDS } from '../constants/ble';
import { Button } from '../components/Button';
import { ChevronLeft, Volume2, Lightbulb, MapPin, Battery, Zap } from 'lucide-react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';

interface ControlScreenProps {
  device: Device;
  onBack: () => void;
  onViewMap: () => void;
}

export const ControlScreen: React.FC<ControlScreenProps> = ({ device, onBack, onViewMap }) => {
  const [rssi, setRssi] = useState<number | null>(device.rssi);
  const [battery, setBattery] = useState<number>(85);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const updatedDevice = await device.readRSSI();
        setRssi(updatedDevice.rssi);
      } catch (e) {
        console.error('RSSI read error', e);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [device]);

  const calculateDistance = (rssi: number | null) => {
    if (rssi === null) return 'Unknown';
    if (rssi > -60) return 'Immediate';
    if (rssi > -75) return 'Near';
    if (rssi > -90) return 'Within Range';
    return 'Weak Signal';
  };

  const sendBleCommand = async (command: string) => {
    try {
      await bleService.sendCommand(TRACKPOD_SERVICE_UUID, COMMAND_CHARACTERISTIC_UUID, command);
    } catch (e) {
      console.error('Command failed', e);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={Colors.gradients.dark}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.iconBtn}>
            <ChevronLeft color={Colors.white} size={28} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{device.name || 'TrackPod Pro'}</Text>
          <View style={styles.batteryBadge}>
            <Battery color={battery < 20 ? Colors.error : Colors.secondary} size={18} />
            <Text style={styles.batteryText}>{battery}%</Text>
          </View>
        </View>

        <View style={styles.distanceDisplay}>
          <MotiView
            from={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 12 }}
            style={styles.outerRing}
          >
            <MotiView
              animate={{
                borderColor: rssi && rssi > -70 ? Colors.primary : '#ffffff20',
                scale: [1, 1.05, 1],
              }}
              transition={{ loop: true, duration: 2000 }}
              style={styles.innerRing}
            >
              <Text style={styles.distanceState}>{calculateDistance(rssi)}</Text>
              <View style={styles.rssiBadge}>
                <Zap color={Colors.primary} size={12} />
                <Text style={styles.rssiValue}>{rssi} dBm</Text>
              </View>
            </MotiView>
          </MotiView>
        </View>

        <View style={styles.dashboard}>
          <View style={styles.grid}>
            <TouchableOpacity 
              activeOpacity={0.7}
              style={styles.actionCard} 
              onPress={() => sendBleCommand(COMMANDS.PLAY_SOUND)}
            >
              <LinearGradient colors={['#3B82F625', '#3B82F610']} style={styles.cardContent}>
                <View style={styles.iconCircle}>
                  <Volume2 color={Colors.primary} size={32} />
                </View>
                <Text style={styles.actionTitle}>Play Sound</Text>
                <Text style={styles.actionDesc}>Buzzer Alert</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              activeOpacity={0.7}
              style={styles.actionCard}
              onPress={() => sendBleCommand(COMMANDS.BLINK_LED)}
            >
              <LinearGradient colors={['#10B98125', '#10B98110']} style={styles.cardContent}>
                <View style={[styles.iconCircle, { backgroundColor: '#10B98120' }]}>
                  <Lightbulb color={Colors.secondary} size={32} />
                </View>
                <Text style={styles.actionTitle}>Blink LED</Text>
                <Text style={styles.actionDesc}>Visual Alert</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            activeOpacity={0.7}
            style={styles.mapCard} 
            onPress={onViewMap}
          >
            <LinearGradient colors={['#F59E0B20', '#F59E0B05']} style={styles.mapCardContent}>
              <View style={styles.mapIconCircle}>
                <MapPin color={Colors.accent} size={24} />
              </View>
              <View style={styles.mapInfo}>
                <Text style={styles.mapTitle}>Last Seen Location</Text>
                <Text style={styles.mapSubtitle}>Pinned at Saket, New Delhi</Text>
              </View>
              <ChevronLeft color={Colors.white} size={20} style={{ transform: [{ rotate: '180deg' }], opacity: 0.5 }} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Button 
            title="Disconnect" 
            variant="outline" 
            onPress={onBack} 
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  iconBtn: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#ffffff10',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: -0.5,
  },
  batteryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff10',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  batteryText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  distanceDisplay: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.xl,
  },
  outerRing: {
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#ffffff05',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ffffff10',
  },
  innerRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00000030',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  distanceState: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: -1,
  },
  rssiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: '#3B82F620',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  rssiValue: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
    marginLeft: 4,
  },
  dashboard: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  actionCard: {
    width: '48%',
    borderRadius: 24,
    overflow: 'hidden',
  },
  cardContent: {
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ffffff10',
    borderRadius: 24,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#3B82F620',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  actionDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  mapCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: Spacing.sm,
  },
  mapCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: '#ffffff10',
    borderRadius: 24,
  },
  mapIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#F59E0B20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapInfo: {
    flex: 1,
    marginLeft: 16,
  },
  mapTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  mapSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  footer: {
    padding: Spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 0 : Spacing.lg,
  },
});

