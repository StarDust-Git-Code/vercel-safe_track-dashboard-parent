import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Circle, Line } from 'react-native-svg';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingStack';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import StepIndicator from '../../components/ui/StepIndicator';
import Button from '../../components/ui/Button';

type Props = { navigation: NativeStackNavigationProp<OnboardingStackParamList, 'HomeAddress'> };

export default function HomeAddressScreen({ navigation }: Props) {
  const [address, setAddress] = useState('221B Baker Street, London');
  const [radius, setRadius] = useState(200);

  const steps = [
    { label: 'Watch', status: 'done' as const },
    { label: 'Home', status: 'active' as const },
    { label: 'School', status: 'inactive' as const },
    { label: 'Route', status: 'inactive' as const },
  ];

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepIndicator steps={steps} />
        <Text style={styles.title}>Set Home Address</Text>
        <Text style={styles.subtitle}>
          Set the safe zone around your home. We'll alert you when your child enters or leaves this area.
        </Text>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <MaterialIcons name="location-on" size={22} color={Colors.onSurfaceVariant} />
          <TextInput
            style={styles.searchInput}
            value={address}
            onChangeText={setAddress}
            placeholder="Search address"
            placeholderTextColor={Colors.onSurfaceVariant}
          />
          <TouchableOpacity onPress={() => setAddress('')}>
            <View style={styles.clearBtn}>
              <MaterialIcons name="close" size={14} color={Colors.onSurfaceVariant} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Map Placeholder with SVG overlay */}
        <View style={styles.mapArea}>
          {/* Simulated map grid */}
          <View style={styles.mapGrid}>
            {/* Roads */}
            <View style={[styles.road, styles.roadH, { top: '40%' }]} />
            <View style={[styles.road, styles.roadH, { top: '70%' }]} />
            <View style={[styles.road, styles.roadV, { left: '30%' }]} />
            <View style={[styles.road, styles.roadV, { left: '65%' }]} />
            {/* Parks */}
            <View style={[styles.park, { top: '10%', left: '10%', width: '25%', height: '25%' }]} />
            <View style={[styles.park, { top: '55%', right: '8%', width: '20%', height: '20%' }]} />
            {/* Buildings */}
            <View style={[styles.building, { top: '15%', right: '15%', width: 40, height: 30 }]} />
            <View style={[styles.building, { top: '50%', left: '10%', width: 30, height: 22 }]} />
          </View>

          {/* Safe Zone Circle SVG */}
          <Svg style={StyleSheet.absoluteFill} viewBox="0 0 300 300">
            <Circle
              cx={150}
              cy={150}
              r={80}
              fill={Colors.primaryContainer}
              fillOpacity={0.12}
              stroke={Colors.primaryContainer}
              strokeWidth={2}
              strokeDasharray="8,5"
            />
            <Circle cx={150} cy={70} r={4} fill={Colors.primaryContainer} />
            <Circle cx={150} cy={230} r={4} fill={Colors.primaryContainer} />
            <Circle cx={70} cy={150} r={4} fill={Colors.primaryContainer} />
            <Circle cx={230} cy={150} r={4} fill={Colors.primaryContainer} />
          </Svg>

          {/* Home Pin */}
          <View style={styles.homePin}>
            <View style={styles.homePinBubble}>
              <MaterialIcons name="home" size={18} color={Colors.onPrimary} />
            </View>
            <View style={styles.homePinTail} />
          </View>
        </View>

        {/* Radius Slider */}
        <View style={styles.sliderCard}>
          <View style={styles.sliderHeader}>
            <Text style={styles.sliderLabel}>
              Radius: <Text style={{ fontWeight: '700' }}>{radius} m</Text>
            </Text>
          </View>
          <View style={styles.sliderRow}>
            <TouchableOpacity onPress={() => setRadius(Math.max(50, radius - 25))}>
              <MaterialIcons name="remove" size={24} color={Colors.onSurfaceVariant} />
            </TouchableOpacity>
            <View style={styles.sliderTrack}>
              <View
                style={[
                  styles.sliderFill,
                  { width: `${((radius - 50) / 950) * 100}%` },
                ]}
              />
            </View>
            <TouchableOpacity onPress={() => setRadius(Math.min(1000, radius + 25))}>
              <MaterialIcons name="add" size={24} color={Colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          title="Save and Continue"
          onPress={() => navigation.navigate('SelectSchool')}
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
  content: { paddingHorizontal: 20, paddingBottom: 120, paddingTop: 12 },
  title: { ...Typography.headlineMd, color: Colors.onSurface, marginBottom: 8 },
  subtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: 20 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 3,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    ...Typography.bodyMd,
    color: Colors.onSurface,
  },
  clearBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapArea: {
    height: 280,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#e8f0e4',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 3,
    position: 'relative',
  },
  mapGrid: { ...StyleSheet.absoluteFillObject },
  road: { position: 'absolute', backgroundColor: '#d4d0c8' },
  roadH: { left: 0, right: 0, height: 12 },
  roadV: { top: 0, bottom: 0, width: 12 },
  park: {
    position: 'absolute',
    backgroundColor: '#b8d4a8',
    borderRadius: 8,
  },
  building: {
    position: 'absolute',
    backgroundColor: '#c8c4bc',
    borderRadius: 4,
  },
  homePin: {
    position: 'absolute',
    top: '46%',
    left: '48%',
    alignItems: 'center',
    transform: [{ translateX: -16 }, { translateY: -38 }],
  },
  homePinBubble: {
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
    elevation: 6,
  },
  homePinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderStyle: 'solid',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.primaryContainer,
  },
  sliderCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 3,
  },
  sliderHeader: { marginBottom: 12 },
  sliderLabel: { ...Typography.bodyMd, color: Colors.onSurface },
  sliderRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sliderTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surfaceContainer,
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: Colors.primaryContainer,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 12,
    backgroundColor: Colors.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 8,
  },
});
