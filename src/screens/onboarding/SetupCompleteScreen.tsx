import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingStack';
import { useApp } from '../../context/AppContext';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import Button from '../../components/ui/Button';

type Props = { navigation: NativeStackNavigationProp<OnboardingStackParamList, 'SetupComplete'> };

const SUMMARY = [
  { icon: 'watch', label: 'Watch', detail: 'SW-24A5-7X9B-00123', badge: 'Connected', badgeColor: Colors.tertiary },
  { icon: 'home', label: 'Home', detail: '221B Baker Street, London', badge: 'Safe Zone • 200 m', badgeColor: Colors.outline },
  { icon: 'school', label: 'School', detail: 'Green Valley School', badge: 'Safe Zone • 150 m', badgeColor: Colors.outline },
  { icon: 'route', label: 'Route to School', detail: '', badge: '1.2 km • ~18 min (Walk)', badgeColor: Colors.outline },
  { icon: 'route', label: 'Route Back Home', detail: '', badge: '1.2 km • ~17 min (Walk)', badgeColor: Colors.outline },
];

export default function SetupCompleteScreen({ navigation }: Props) {
  const { setOnboardingComplete } = useApp();

  const illustrationScale = useSharedValue(0);
  const illustrationOpacity = useSharedValue(0);
  const badgeScale = useSharedValue(0);
  const cardOpacity = useSharedValue(0);
  const titleOpacity = useSharedValue(0);

  useEffect(() => {
    illustrationScale.value = withSpring(1, { damping: 14, stiffness: 90 });
    illustrationOpacity.value = withTiming(1, { duration: 600 });
    badgeScale.value = withDelay(400, withSpring(1, { damping: 10 }));
    titleOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    cardOpacity.value = withDelay(600, withTiming(1, { duration: 500 }));
  }, []);

  const illusStyle = useAnimatedStyle(() => ({
    transform: [{ scale: illustrationScale.value }],
    opacity: illustrationOpacity.value,
  }));
  const badgeStyle = useAnimatedStyle(() => ({ transform: [{ scale: badgeScale.value }] }));
  const titleStyle = useAnimatedStyle(() => ({ opacity: titleOpacity.value }));
  const cardStyle = useAnimatedStyle(() => ({ opacity: cardOpacity.value }));

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Illustration */}
        <View style={styles.illustrationArea}>
          <Animated.View style={[styles.illustrationCircle, illusStyle]}>
            {/* Mother & child illustration with icons */}
            <View style={styles.familyGroup}>
              <View style={styles.parentFigure}>
                <View style={styles.personHead} />
                <View style={styles.personBody} />
              </View>
              <View style={[styles.parentFigure, styles.childFigure]}>
                <View style={[styles.personHead, styles.childHead]} />
                <View style={[styles.personBody, styles.childBody]} />
              </View>
            </View>
            <Animated.View style={[styles.checkBadge, badgeStyle]}>
              <MaterialIcons name="check" size={16} color={Colors.onTertiary} />
            </Animated.View>
          </Animated.View>
        </View>

        {/* Title */}
        <Animated.View style={[styles.titleArea, titleStyle]}>
          <Text style={styles.title}>Setup Complete! 🥳</Text>
          <Text style={styles.subtitle}>
            You'll now get real-time updates and alerts to keep your child safe and informed.
          </Text>
        </Animated.View>

        {/* Summary Card */}
        <Animated.View style={[styles.summaryCard, cardStyle]}>
          {SUMMARY.map((item, i) => (
            <View key={i} style={[styles.summaryRow, i < SUMMARY.length - 1 && styles.summaryRowBorder]}>
              <View style={styles.summaryIconBg}>
                <MaterialIcons name={item.icon as any} size={20} color={Colors.primaryContainer} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.summaryRowHeader}>
                  <Text style={styles.summaryLabel}>{item.label}</Text>
                  <Text style={[styles.summaryBadge, { color: item.badgeColor }]}>{item.badge}</Text>
                </View>
                {item.detail ? <Text style={styles.summaryDetail}>{item.detail}</Text> : null}
              </View>
            </View>
          ))}
        </Animated.View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          title="Go to Dashboard"
          onPress={() => setOnboardingComplete(true)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surfaceContainerLowest },
  content: { paddingHorizontal: 20, paddingBottom: 120, paddingTop: 24 },
  illustrationArea: {
    alignItems: 'center',
    marginBottom: 28,
  },
  illustrationCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  familyGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  parentFigure: { alignItems: 'center', gap: 2 },
  personHead: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primaryContainer,
    opacity: 0.85,
  },
  personBody: {
    width: 24,
    height: 36,
    borderRadius: 8,
    backgroundColor: Colors.primaryContainer,
    opacity: 0.7,
  },
  childFigure: {},
  childHead: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.tertiaryContainer,
    opacity: 0.85,
  },
  childBody: {
    width: 18,
    height: 26,
    borderRadius: 6,
    backgroundColor: Colors.tertiaryContainer,
    opacity: 0.7,
  },
  checkBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.tertiaryFixedDim,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.surfaceContainerLowest,
  },
  titleArea: { alignItems: 'center', marginBottom: 24 },
  title: { ...Typography.headlineMd, color: Colors.onSurface, marginBottom: 8 },
  subtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, textAlign: 'center', maxWidth: 280 },
  summaryCard: {
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 20,
    elevation: 2,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    padding: 16,
  },
  summaryRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.outlineVariant,
    borderBottomColor: Colors.outlineVariant + '66',
  },
  summaryIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryFixed + '50',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  summaryRowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 2,
  },
  summaryLabel: { ...Typography.labelMd, color: Colors.onSurface, fontSize: 13 },
  summaryBadge: { ...Typography.labelMd, fontSize: 11, fontWeight: '400' },
  summaryDetail: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, fontSize: 13 },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 12,
    backgroundColor: Colors.surfaceContainerLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 8,
  },
});
