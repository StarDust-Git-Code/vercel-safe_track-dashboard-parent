import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Path, Circle } from 'react-native-svg';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

export default function TrackingScreen() {
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Live Tracking</Text>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveTxt}>Live</Text>
        </View>
      </View>
      <View style={styles.mapFull}>
        <View style={styles.mapGrid}>
          {[...Array(6)].map((_, i) => (
            <View key={`h${i}`} style={[styles.road, styles.roadH, { top: `${15 + i * 14}%` }]} />
          ))}
          {[...Array(5)].map((_, i) => (
            <View key={`v${i}`} style={[styles.road, styles.roadV, { left: `${10 + i * 18}%` }]} />
          ))}
          <View style={[styles.park, { top: '5%', left: '5%', width: '22%', height: '25%' }]} />
          <View style={[styles.park, { bottom: '8%', right: '5%', width: '18%', height: '22%' }]} />
        </View>
        <Svg style={StyleSheet.absoluteFill} viewBox="0 0 400 600">
          <Path
            d="M80 500 C 140 420, 180 460, 220 350 C 260 250, 310 280, 340 150"
            fill="none"
            stroke={Colors.primaryContainer}
            strokeOpacity={0.5}
            strokeWidth={4}
            strokeDasharray="10,6"
          />
          <Circle cx={80} cy={500} r={12} fill={Colors.surfaceContainerLowest} stroke={Colors.primaryContainer} strokeWidth={3} />
          <Circle cx={80} cy={500} r={5} fill={Colors.primaryContainer} />
        </Svg>
        <View style={styles.childPinFull}>
          <View style={styles.childPinBubble}>
            <MaterialIcons name="child-care" size={22} color={Colors.primaryContainer} />
          </View>
          <View style={styles.childPinLabel}>
            <Text style={styles.childPinName}>Leo</Text>
          </View>
        </View>
      </View>
      <ScrollView style={styles.infoPanel} contentContainerStyle={{ padding: 20 }}>
        <View style={styles.infoCard}>
          <MaterialIcons name="location-on" size={20} color={Colors.primaryContainer} />
          <View style={{ flex: 1 }}>
            <Text style={styles.infoLabel}>Current Location</Text>
            <Text style={styles.infoValue}>Oak Street, near Green Park</Text>
          </View>
          <View style={styles.infoBadge}>
            <Text style={styles.infoBadgeText}>In Transit</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <MaterialIcons name="speed" size={20} color={Colors.primaryContainer} />
            <Text style={styles.statValue}>4.2</Text>
            <Text style={styles.statLabel}>km/h</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="straighten" size={20} color={Colors.primaryContainer} />
            <Text style={styles.statValue}>0.8</Text>
            <Text style={styles.statLabel}>km left</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="timer" size={20} color={Colors.primaryContainer} />
            <Text style={styles.statValue}>~12</Text>
            <Text style={styles.statLabel}>min ETA</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  title: { ...Typography.headlineSm, color: Colors.onBackground },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.tertiaryFixed + '30',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: Colors.tertiary },
  liveTxt: { ...Typography.labelMd, color: Colors.tertiary },
  mapFull: {
    flex: 1,
    backgroundColor: '#e8f0e4',
    position: 'relative',
    overflow: 'hidden',
  },
  mapGrid: { ...StyleSheet.absoluteFillObject },
  road: { position: 'absolute', backgroundColor: '#d4d0c8' },
  roadH: { left: 0, right: 0, height: 10 },
  roadV: { top: 0, bottom: 0, width: 10 },
  park: { position: 'absolute', backgroundColor: '#b8d4a8', borderRadius: 8 },
  childPinFull: {
    position: 'absolute',
    top: '42%',
    left: '52%',
    alignItems: 'center',
    gap: 4,
  },
  childPinBubble: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.primaryContainer,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  childPinLabel: {
    backgroundColor: Colors.primaryContainer,
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 20,
  },
  childPinName: { ...Typography.labelMd, color: Colors.onPrimary },
  infoPanel: {
    maxHeight: 200,
    backgroundColor: Colors.surfaceContainerLowest,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 8,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    padding: 14,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 14,
  },
  infoLabel: { ...Typography.labelMd, color: Colors.outline },
  infoValue: { ...Typography.bodyMd, color: Colors.onSurface, fontWeight: '600' },
  infoBadge: {
    backgroundColor: Colors.primaryFixed,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  infoBadgeText: { ...Typography.labelMd, color: Colors.primaryContainer },
  statsRow: { flexDirection: 'row', gap: 12 },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    gap: 4,
  },
  statValue: { ...Typography.headlineSm, color: Colors.onSurface, fontSize: 22 },
  statLabel: { ...Typography.labelMd, color: Colors.outline },
});
