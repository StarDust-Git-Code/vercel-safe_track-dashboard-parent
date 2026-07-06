import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingStack';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import StepIndicator from '../../components/ui/StepIndicator';
import Button from '../../components/ui/Button';

type Props = { navigation: NativeStackNavigationProp<OnboardingStackParamList, 'WatchAllSet'> };

export default function WatchAllSetScreen({ navigation }: Props) {
  const steps = [
    { label: 'Watch', status: 'active' as const },
    { label: 'Home', status: 'inactive' as const },
    { label: 'School', status: 'inactive' as const },
    { label: 'Route', status: 'inactive' as const },
  ];

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back-ios-new" size={20} color={Colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <StepIndicator steps={steps} />

        <Text style={styles.title}>All Set! 🎉</Text>
        <Text style={styles.subtitle}>Your student watch is connected successfully.</Text>

        {/* Illustration */}
        <View style={styles.illustrationArea}>
          <View style={styles.glowBlob} />
          <View style={styles.watchCircle}>
            <View style={styles.watchBody}>
              <View style={styles.watchScreen}>
                <MaterialIcons name="watch" size={44} color={Colors.primaryContainer} />
              </View>
              <View style={styles.watchSideBtn} />
            </View>
            <View style={styles.checkBadge}>
              <MaterialIcons name="check-circle" size={28} color={Colors.tertiary} />
            </View>
          </View>
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          {/* Watch Row */}
          <View style={styles.statusRow}>
            <View style={[styles.statusIconBg, { backgroundColor: Colors.tertiaryFixed + '30' }]}>
              <MaterialIcons name="check-circle" size={22} color={Colors.tertiary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.statusLabel}>Watch Connected</Text>
              <Text style={styles.statusSub}>ID: SW-24A5-7X9B-00123</Text>
            </View>
            <TouchableOpacity style={styles.editBtn}>
              <MaterialIcons name="edit" size={18} color={Colors.outline} />
            </TouchableOpacity>
          </View>

          <View style={styles.statusDivider} />

          {/* Battery Row */}
          <View style={styles.statusRow}>
            <View style={[styles.statusIconBg, { backgroundColor: Colors.primaryFixed }]}>
              <MaterialIcons name="bluetooth" size={22} color={Colors.primaryContainer} />
            </View>
            <Text style={[styles.statusLabel, { flex: 1 }]}>Battery</Text>
            <View style={styles.batteryRow}>
              <Text style={styles.batteryText}>85%</Text>
              <MaterialIcons name="battery-6-bar" size={22} color={Colors.tertiary} />
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          title="Continue"
          onPress={() => navigation.navigate('HomeAddress')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface },
  header: { paddingHorizontal: 20, paddingTop: 8 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: {
    ...Typography.displayLg,
    color: Colors.onSurface,
    marginBottom: 8,
  },
  subtitle: {
    ...Typography.bodyLg,
    color: Colors.onSurfaceVariant,
    marginBottom: 32,
  },
  illustrationArea: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    position: 'relative',
  },
  glowBlob: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.primaryFixedDim,
    opacity: 0.25,
  },
  watchCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
    position: 'relative',
  },
  watchBody: { alignItems: 'center', position: 'relative' },
  watchScreen: {
    width: 60,
    height: 74,
    borderRadius: 16,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.onSurface,
  },
  watchSideBtn: {
    position: 'absolute',
    right: -8,
    top: 22,
    width: 5,
    height: 18,
    borderRadius: 3,
    backgroundColor: Colors.outline,
  },
  checkBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 3,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 4,
  },
  statusIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusLabel: { ...Typography.labelMd, color: Colors.onSurface, fontSize: 14 },
  statusSub: { ...Typography.bodyMd, color: Colors.secondary, fontSize: 13 },
  editBtn: {
    padding: 8,
    borderRadius: 20,
  },
  statusDivider: {
    height: 1,
    backgroundColor: Colors.outlineVariant,
    marginVertical: 12,
    opacity: 0.4,
  },
  batteryRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  batteryText: { ...Typography.labelMd, color: Colors.onSurface },
  bottomBar: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 12,
    backgroundColor: Colors.surface,
  },
});
