import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '../../constants/colors';

interface ScanLaserProps {
  height?: number;
}

export default function ScanLaser({ height = 180 }: ScanLaserProps) {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(
      withSequence(
        withTiming(height, { duration: 1800, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1800, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const laserStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.laser, laserStyle]} pointerEvents="none">
      <View style={styles.laserLine} />
      <View style={styles.laserGlow} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  laser: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 4,
    alignItems: 'center',
  },
  laserLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.primaryContainer,
  },
  laserGlow: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 8,
    backgroundColor: Colors.primaryContainer,
    opacity: 0.3,
    top: -3,
  },
});
