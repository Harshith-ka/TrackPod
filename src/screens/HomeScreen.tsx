import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { Colors, Spacing } from '../theme/colors';
import { useBLE } from '../hooks/useBLE';
import { Radar } from '../components/Radar';
import { Button } from '../components/Button';
import { Bluetooth, Signal, Cpu } from 'lucide-react-native';
import { Device } from 'react-native-ble-plx';
import { LinearGradient } from 'expo-linear-gradient';

interface HomeScreenProps {
  onDeviceSelect: (device: Device) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onDeviceSelect }) => {
  const { devices, isScanning, scanForDevices } = useBLE();

  const renderDevice = ({ item, index }: { item: Device; index: number }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.deviceCard}
      onPress={() => onDeviceSelect(item)}
    >
      <LinearGradient
        colors={['#ffffff10', '#ffffff05']}
        style={styles.cardGradient}
      >
        <View style={styles.deviceIcon}>
          <Cpu color={Colors.primary} size={24} />
        </View>
        <View style={styles.deviceInfo}>
          <Text style={styles.deviceName}>{item.name || 'Unknown TrackPod'}</Text>
          <Text style={styles.deviceStatus}>Signal Strength: {item.rssi} dBm</Text>
        </View>
        <View style={styles.actionIcon}>
          <Bluetooth color={Colors.white} size={18} opacity={0.6} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={Colors.gradients.dark}
        style={StyleSheet.absoluteFill}
      />
      
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>TrackPod</Text>
          <Text style={styles.subtitle}>Locate your essentials in seconds</Text>
        </View>

        <View style={styles.radarWrapper}>
          <Radar isScanning={isScanning} />
          <Text style={styles.scanStatus}>
            {isScanning ? 'SEARCHING NEARBY...' : 'TAP SCAN TO START'}
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.listHeader}>
            <Text style={styles.sectionTitle}>DEVICES FOUND</Text>
            {isScanning && <Text style={styles.scanningBadge}>LIVE</Text>}
          </View>
          
          <FlatList
            data={devices}
            keyExtractor={(item) => item.id}
            renderItem={renderDevice}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              !isScanning ? (
                <View style={styles.emptyState}>
                  <Bluetooth color={Colors.textSecondary} size={48} strokeWidth={1} />
                  <Text style={styles.emptyText}>No TrackPod detected yet.</Text>
                </View>
              ) : null
            }
          />
        </View>

        <View style={styles.footer}>
          <Button
            title={isScanning ? 'Scanning...' : 'Start New Scan'}
            onPress={scanForDevices}
            disabled={isScanning}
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
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? Spacing.md : Spacing.xxl,
    paddingBottom: Spacing.md,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginTop: 4,
  },
  radarWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 260,
  },
  scanStatus: {
    color: Colors.primary,
    marginTop: 24,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.textSecondary,
    letterSpacing: 1.5,
  },
  scanningBadge: {
    backgroundColor: Colors.error,
    color: Colors.white,
    fontSize: 10,
    fontWeight: '900',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  deviceCard: {
    marginBottom: Spacing.md,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: '#ffffff10',
    borderRadius: 20,
  },
  deviceIcon: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#3B82F615',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  deviceName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  deviceStatus: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  actionIcon: {
    padding: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    opacity: 0.6,
  },
  emptyText: {
    color: Colors.textSecondary,
    marginTop: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    padding: Spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 0 : Spacing.lg,
  },
});

