import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { Colors } from '../theme/colors';
import { Search } from 'lucide-react-native';

export const Radar = ({ isScanning }: { isScanning: boolean }) => {
  return (
    <View style={styles.container}>
      {[0, 1, 2].map((index) => (
        <MotiView
          key={index}
          from={{ opacity: 0.5, scale: 1 }}
          animate={{
            opacity: isScanning ? 0 : 0.5,
            scale: isScanning ? 2.5 : 1,
          }}
          transition={{
            type: 'timing',
            duration: 2000,
            loop: true,
            delay: index * 400,
            repeatReverse: false,
          }}
          style={[styles.circle, { borderColor: Colors.primary }]}
        />
      ))}
      <View style={styles.center}>
        <Search color={Colors.white} size={32} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 200,
    width: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    position: 'absolute',
    height: 100,
    width: 100,
    borderRadius: 50,
    borderWidth: 2,
  },
  center: {
    height: 80,
    width: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
});
