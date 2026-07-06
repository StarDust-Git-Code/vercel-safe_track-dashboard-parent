import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingStack';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import StepIndicator from '../../components/ui/StepIndicator';
import Button from '../../components/ui/Button';

type Props = { navigation: NativeStackNavigationProp<OnboardingStackParamList, 'WatchComplete'> };

export default function WatchCompleteScreen({ navigation }: Props) {
  const steps = [
    { label: 'Scan', status: 'done' as const },
    { label: 'Connect', status: 'done' as const },
    { label: 'Done', status: 'active' as const },
  ];

  const scale = useSharedValue(0);
  const checkScale = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 12, stiffness: 100 });
    checkScale.value = withDelay(400, withSpring(1, { damping: 10, stiffness: 120 }));
    textOpacity.value = withDelay(600, withTiming(1, { duration: 500 }));
  }, []);

  const circleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const checkStyle = useAnimatedStyle(() => ({ transform: [{ scale: checkScale.value }] }));
  const textStyle = useAnimatedStyle(() => ({ opacity: textOpacity.value }));

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <StepIndicator steps={steps} />

        {/* Illustration */}
        <View style={styles.illustrationArea}>
          <View style={styles.glow} />

          {/* Sparkles */}
          <MaterialIcons name="auto-awesome" size={22} color={Colors.tertiaryFixed} style={styles.sparkle1} />
          <MaterialIcons name="auto-awesome" size={18} color={Colors.primaryFixedDim} style={styles.sparkle2} />
          <MaterialIcons name="auto-awesome" size={26} color={Colors.primaryFixed} style={styles.sparkle3} />

          <Animated.View style={[styles.watchCircle, circleStyle]}>
            <View style={styles.watchInner}>
              <View style={styles.watchScreen}>
                <MaterialIcons name="watch" size={52} color={Colors.onSurfaceVariant} />
              </View>
            </View>
            {/* Success Badge */}
            <Animated.View style={[styles.successBadge, checkStyle]}>
              <MaterialIcons name="check" size={20} color={Colors.onTertiary} />
            </Animated.View>
          </Animated.View>
        </View>

        {/* Text */}
        <Animated.View style={[styles.textArea, textStyle]}>
          <Text style={styles.title}>Watch Paired{'\n'}Successfully!</Text>
          <Text style={styles.subtitle}>
            Your student watch is now linked to your account. You can now proceed to configure safe zones and routes.
          </Text>
        </Animated.View>
      </View>

      {/* Bottom Action */}
      <View style={styles.bottomBar}>
        <Button
          title="Continue to Configuration"
          onPress={() => navigation.navigate('WatchAllSet')}
          icon={<MaterialIcons name="arrow-forward" size={20} color={Colors.onPrimary} />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 16 },
  illustrationArea: {
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 32,
  },
  glow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.primaryFixed,
    opacity: 0.3,
  },
  sparkle1: { position: 'absolute', top: 20, left: 30, transform: [{ rotate: '12deg' }] },
  sparkle2: { position: 'absolute', bottom: 40, left: 16, transform: [{ rotate: '-12deg' }] },
  sparkle3: { position: 'absolute', top: 40, right: 20, transform: [{ rotate: '45deg' }] },
  watchCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
    position: 'relative',
  },
  watchInner: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: Colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  watchScreen: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  successBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.tertiaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.surfaceContainerLowest,
    shadowColor: Colors.tertiaryContainer,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  textArea: { alignItems: 'center', gap: 12, paddingHorizontal: 16 },
  title: {
    ...Typography.displayLg,
    color: Colors.onBackground,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.bodyLg,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    maxWidth: 300,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 12,
    backgroundColor: Colors.surfaceContainerLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 8,
  },
});
