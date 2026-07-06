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

interface PulseRingsProps {
  color?: string;
  size?: number;
}

export default function PulseRings({ color = Colors.primaryContainer, size = 240 }: PulseRingsProps) {
  const ring1Scale = useSharedValue(0.8);
  const ring1Opacity = useSharedValue(0.8);
  const ring2Scale = useSharedValue(0.8);
  const ring2Opacity = useSharedValue(0.8);

  useEffect(() => {
    ring1Scale.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 1500, easing: Easing.out(Easing.ease) }),
        withTiming(0.8, { duration: 1500, easing: Easing.in(Easing.ease) })
      ),
      -1,
      false
    );
    ring1Opacity.value = withRepeat(
      withSequence(
        withTiming(0.15, { duration: 1500 }),
        withTiming(0.6, { duration: 1500 })
      ),
      -1,
      false
    );

    // Delayed second ring
    setTimeout(() => {
      ring2Scale.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 1500, easing: Easing.out(Easing.ease) }),
          withTiming(0.8, { duration: 1500, easing: Easing.in(Easing.ease) })
        ),
        -1,
        false
      );
      ring2Opacity.value = withRepeat(
        withSequence(
          withTiming(0.1, { duration: 1500 }),
          withTiming(0.4, { duration: 1500 })
        ),
        -1,
        false
      );
    }, 750);
  }, []);

  const ring1Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring1Scale.value }],
    opacity: ring1Opacity.value,
  }));

  const ring2Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring2Scale.value }],
    opacity: ring2Opacity.value,
  }));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.ring,
          { width: size, height: size, borderRadius: size / 2, borderColor: color },
          ring1Style,
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          { width: size * 0.75, height: size * 0.75, borderRadius: (size * 0.75) / 2, borderColor: color },
          ring2Style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: 1.5,
  },
});
