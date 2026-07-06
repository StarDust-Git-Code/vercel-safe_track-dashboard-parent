import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingStack';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import StepIndicator from '../../components/ui/StepIndicator';
import PulseRings from '../../components/animations/PulseRings';

type Props = { navigation: NativeStackNavigationProp<OnboardingStackParamList, 'WatchConnect'> };

export default function WatchConnectScreen({ navigation }: Props) {
  const steps = [
    { label: 'Scan', status: 'done' as const },
    { label: 'Connect', status: 'active' as const },
    { label: 'Done', status: 'inactive' as const },
  ];

  // Progress bar animation
  const progress = useSharedValue(0.6);
  const progressText = useSharedValue(60);

  // Bounce for bluetooth icon
  const btBounce = useSharedValue(0);

  // Spinner rotation
  const rotation = useSharedValue(0);

  useEffect(() => {
    // Animate progress from 60% to 92%
    progress.value = withTiming(0.92, { duration: 8000, easing: Easing.out(Easing.ease) });

    // Bounce Bluetooth badge
    btBounce.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 400, easing: Easing.out(Easing.ease) }),
        withTiming(0, { duration: 400, easing: Easing.in(Easing.ease) })
      ),
      -1,
      false
    );

    // Spinner
    rotation.value = withRepeat(withTiming(360, { duration: 900, easing: Easing.linear }), -1, false);

    // Auto navigate after 3 seconds
    const timer = setTimeout(() => navigation.navigate('WatchComplete'), 3500);
    return () => clearTimeout(timer);
  }, []);

  const progressBarStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%` as any,
  }));

  const btBounceStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: btBounce.value }],
  }));

  const spinStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Step Indicator */}
        <StepIndicator steps={steps} />

        {/* Title */}
        <Text style={styles.title}>Connecting to{'\n'}Student Watch</Text>
        <Text style={styles.subtitle}>
          Please wait while we connect and verify your student watch. This may take a few seconds.
        </Text>

        {/* Animated Watch Illustration */}
        <View style={styles.illustrationContainer}>
          <PulseRings color={Colors.primaryContainer} size={220} />
          <View style={styles.watchCircle}>
            <View style={styles.watchBody}>
              <View style={styles.watchScreen}>
                <MaterialIcons name="watch" size={40} color={Colors.primaryContainer} />
              </View>
              <View style={styles.watchSideBtn} />
            </View>
            <Animated.View style={[styles.btBadge, btBounceStyle]}>
              <MaterialIcons name="bluetooth" size={18} color={Colors.onPrimary} />
            </Animated.View>
          </View>
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <View style={styles.progressIconBg}>
              <MaterialIcons name="link" size={22} color={Colors.primaryContainer} />
            </View>
            <Text style={styles.progressTitle}>Establishing connection...</Text>
            <Text style={styles.progressSubtitle}>Keep the watch close to your phone.</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarBg}>
            <Animated.View style={[styles.progressBarFill, progressBarStyle]} />
          </View>

          {/* Status List */}
          <View style={styles.statusList}>
            <StatusItem icon="bluetooth" label="Finding device" done={true} />
            <StatusItem icon="link" label="Connecting" loading={true} spinStyle={spinStyle} />
            <StatusItem icon="verified-user" label="Verifying device" pending={true} />
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <MaterialIcons name="help-outline" size={16} color={Colors.primaryContainer} />
          <Text style={styles.footerText}>Need help? </Text>
          <Text style={styles.footerLink}>View guide</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatusItem({
  icon,
  label,
  done,
  loading,
  pending,
  spinStyle,
}: {
  icon: any;
  label: string;
  done?: boolean;
  loading?: boolean;
  pending?: boolean;
  spinStyle?: any;
}) {
  return (
    <View style={[statusStyles.row, pending && { opacity: 0.4 }]}>
      <View style={[statusStyles.iconBg, done && statusStyles.iconBgDone]}>
        <MaterialIcons
          name={icon}
          size={18}
          color={done || loading ? Colors.primaryContainer : Colors.outline}
        />
      </View>
      <Text style={statusStyles.label}>{label}</Text>
      {done && <MaterialIcons name="check-circle" size={20} color={Colors.tertiaryContainer} />}
      {loading && (
        <Animated.View style={spinStyle}>
          <MaterialIcons name="refresh" size={20} color={Colors.primaryContainer} />
        </Animated.View>
      )}
      {pending && <MaterialIcons name="schedule" size={20} color={Colors.outline} />}
    </View>
  );
}

const statusStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBgDone: {
    backgroundColor: Colors.primaryFixed,
  },
  label: { ...Typography.bodyMd, color: Colors.onBackground, flex: 1 },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  title: { ...Typography.displayLg, color: Colors.onBackground, marginBottom: 12 },
  subtitle: { ...Typography.bodyLg, color: Colors.onSurfaceVariant, marginBottom: 32 },
  illustrationContainer: {
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  watchCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
    borderWidth: 1,
    borderColor: Colors.surfaceContainer,
    position: 'relative',
  },
  watchBody: {
    alignItems: 'center',
    position: 'relative',
  },
  watchScreen: {
    width: 68,
    height: 84,
    borderRadius: 18,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.onSurface,
  },
  watchSideBtn: {
    position: 'absolute',
    right: -10,
    top: 28,
    width: 6,
    height: 22,
    borderRadius: 3,
    backgroundColor: Colors.outline,
  },
  btBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  progressCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 4,
    borderWidth: 1,
    borderColor: Colors.surfaceContainerLow,
    marginBottom: 24,
  },
  progressHeader: {
    alignItems: 'center',
    marginBottom: 20,
    gap: 6,
  },
  progressIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  progressTitle: { ...Typography.headlineSm, color: Colors.onBackground },
  progressSubtitle: { ...Typography.labelMd, color: Colors.outline },
  progressBarBg: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surfaceContainerHigh,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: Colors.primaryContainer,
  },
  statusList: {
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceContainer,
    paddingTop: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  footerText: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  footerLink: { ...Typography.buttonText, color: Colors.primaryContainer, fontSize: 14 },
});
