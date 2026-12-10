import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, SafeAreaView, Platform } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Colors, Spacing } from '../theme/colors';
import { useLocation } from '../hooks/useLocation';
import { ChevronLeft, Navigation, Clock } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface MapScreenProps {
  onBack: () => void;
}

export const MapScreen: React.FC<MapScreenProps> = ({ onBack }) => {
  const { getLastSeen } = useLocation();
  const [lastSeen, setLastSeen] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const data = await getLastSeen();
      setLastSeen(data);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <SafeAreaView>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={onBack} style={styles.iconBtn}>
              <ChevronLeft color={Colors.white} size={28} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Last Seen</Text>
            <View style={{ width: 44 }} />
          </View>
        </SafeAreaView>
      </View>

      <View style={styles.mapWrapper}>
        {lastSeen ? (
          <MapView
            provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
            style={styles.map}
            initialRegion={{
              latitude: lastSeen.coords.latitude,
              longitude: lastSeen.coords.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            customMapStyle={darkMapStyle}
          >
            <Marker
              coordinate={{
                latitude: lastSeen.coords.latitude,
                longitude: lastSeen.coords.longitude,
              }}
            >
              <View style={styles.markerContainer}>
                <LinearGradient colors={Colors.gradients.primary} style={styles.markerCircle}>
                  <Navigation color={Colors.white} size={20} />
                </LinearGradient>
                <View style={styles.markerTail} />
              </View>
            </Marker>
          </MapView>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No location data available yet.</Text>
          </View>
        )}
      </View>

      {lastSeen && (
        <View style={styles.floatingCard}>
          <LinearGradient colors={['#161616EE', '#0A0A0AEE']} style={styles.cardContent}>
            <View style={styles.infoRow}>
              <View style={styles.iconCircle}>
                <Navigation color={Colors.primary} size={24} />
              </View>
              <View style={styles.infoText}>
                <Text style={styles.locationName}>Saket, New Delhi</Text>
                <View style={styles.timeRow}>
                  <Clock color={Colors.textSecondary} size={12} />
                  <Text style={styles.timeText}>
                    {new Date(lastSeen.timestamp).toLocaleString()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.navigateBtn}>
              <Text style={styles.navigateText}>GET DIRECTIONS</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      )}
    </View>
  );
};

const darkMapStyle = [
  {
    "elementType": "geometry",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "elementType": "labels.icon",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "elementType": "labels.text.stroke",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "featureType": "administrative",
    "elementType": "geometry",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "featureType": "poi",
    "elementType": "geometry",
    "stylers": [{ "color": "#181818" }]
  },
  {
    "featureType": "road",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#2c2c2c" }]
  },
  {
    "featureType": "water",
    "elementType": "geometry",
    "stylers": [{ "color": "#000000" }]
  }
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: '#00000080',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  iconBtn: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#ffffff20',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  mapWrapper: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerContainer: {
    alignItems: 'center',
  },
  markerCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  markerTail: {
    width: 4,
    height: 8,
    backgroundColor: Colors.white,
    marginTop: -2,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: Colors.textSecondary,
    fontSize: 16,
  },
  floatingCard: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  cardContent: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#ffffff10',
    borderRadius: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#3B82F620',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    marginLeft: 16,
    flex: 1,
  },
  locationName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  timeText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#ffffff10',
    marginVertical: 16,
  },
  navigateBtn: {
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  navigateText: {
    color: Colors.white,
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 1,
  },
});

