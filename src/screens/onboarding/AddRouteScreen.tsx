import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Path, Circle, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingStack';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import StepIndicator from '../../components/ui/StepIndicator';
import Button from '../../components/ui/Button';

type Props = { navigation: NativeStackNavigationProp<OnboardingStackParamList, 'AddRoute'> };

export default function AddRouteScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'draw' | 'suggested'>('draw');

  const steps = [
    { label: 'Watch', status: 'done' as const },
    { label: 'Home', status: 'done' as const },
    { label: 'School', status: 'done' as const },
    { label: 'Route', status: 'active' as const },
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
        <Text style={styles.title}>Add Route to School</Text>
        <Text style={styles.subtitle}>Draw or confirm the route your child takes from home to school.</Text>

        {/* Segmented Control */}
        <View style={styles.segmented}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'draw' && styles.tabActive]}
            onPress={() => setActiveTab('draw')}
          >
            <Text style={[styles.tabText, activeTab === 'draw' && styles.tabTextActive]}>
              Draw Route
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'suggested' && styles.tabActive]}
            onPress={() => setActiveTab('suggested')}
          >
            <Text style={[styles.tabText, activeTab === 'suggested' && styles.tabTextActive]}>
              Use Suggested
            </Text>
          </TouchableOpacity>
        </View>

        {/* Route Details Card */}
        <View style={styles.routeCard}>
          <View style={styles.routeRow}>
            <View style={[styles.routeIconBg, { backgroundColor: Colors.primaryFixed }]}>
              <MaterialIcons name="home" size={18} color={Colors.primaryContainer} />
            </View>
            <View>
              <Text style={styles.routeFrom}>From <Text style={styles.routePlace}>Home</Text></Text>
              <Text style={styles.routeAddress}>221B Baker Street, London</Text>
            </View>
          </View>
          <View style={styles.routeConnector} />
          <View style={styles.routeRow}>
            <View style={[styles.routeIconBg, { backgroundColor: '#E0E7FF' }]}>
              <MaterialIcons name="school" size={18} color="#4338CA" />
            </View>
            <View>
              <Text style={styles.routeFrom}>To <Text style={styles.routePlace}>Green Valley School</Text></Text>
              <Text style={styles.routeAddress}>128 Green St, London</Text>
            </View>
          </View>
        </View>

        {/* Map with Route SVG */}
        <View style={styles.mapArea}>
          {/* Map grid */}
          <View style={styles.mapGrid}>
            <View style={[styles.road, styles.roadH, { top: '35%' }]} />
            <View style={[styles.road, styles.roadH, { top: '65%' }]} />
            <View style={[styles.road, styles.roadV, { left: '25%' }]} />
            <View style={[styles.road, styles.roadV, { left: '60%' }]} />
            <View style={[styles.road, styles.roadV, { left: '80%' }]} />
            <View style={[styles.park, { top: '5%', left: '5%', width: '20%', height: '25%' }]} />
            <View style={[styles.park, { bottom: '10%', right: '5%', width: '18%', height: '22%' }]} />
          </View>

          {/* SVG Route */}
          <Svg style={StyleSheet.absoluteFill} viewBox="0 0 360 280">
            <Defs>
              <SvgGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <Stop offset="0%" stopColor={Colors.primaryContainer} stopOpacity={1} />
                <Stop offset="100%" stopColor="#5b7fff" stopOpacity={1} />
              </SvgGradient>
            </Defs>
            {/* Route shadow */}
            <Path
              d="M 70 220 C 110 190, 140 230, 180 170 C 210 120, 265 145, 300 85"
              fill="none"
              stroke={Colors.primaryContainer}
              strokeOpacity={0.2}
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Main route */}
            <Path
              d="M 70 220 C 110 190, 140 230, 180 170 C 210 120, 265 145, 300 85"
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth={5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Animated dots along route (static for now) */}
            <Circle cx={130} cy={205} r={3} fill={Colors.onPrimary} fillOpacity={0.8} />
            <Circle cx={185} cy={165} r={3} fill={Colors.onPrimary} fillOpacity={0.8} />
            <Circle cx={250} cy={120} r={3} fill={Colors.onPrimary} fillOpacity={0.8} />
          </Svg>

          {/* Home Pin */}
          <View style={styles.homePin}>
            <View style={[styles.pin, { backgroundColor: Colors.primaryContainer }]}>
              <MaterialIcons name="home" size={14} color={Colors.onPrimary} />
            </View>
          </View>

          {/* School Pin */}
          <View style={styles.schoolPin}>
            <View style={[styles.pin, { backgroundColor: '#4338CA' }]}>
              <MaterialIcons name="school" size={14} color={Colors.onPrimary} />
            </View>
          </View>

          {/* Map Controls */}
          <View style={styles.mapControls}>
            <TouchableOpacity style={styles.mapControlBtn}>
              <MaterialIcons name="my-location" size={20} color={Colors.onSurface} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapControlBtn}>
              <MaterialIcons name="refresh" size={20} color={Colors.onSurface} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button title="Save Route" onPress={() => navigation.navigate('SetupComplete')} />
        <Button
          title="Skip for now"
          variant="ghost"
          onPress={() => navigation.navigate('SetupComplete')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surfaceContainerLowest },
  header: { paddingHorizontal: 20, paddingTop: 8 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingBottom: 160, paddingTop: 12 },
  title: { ...Typography.headlineMd, color: Colors.onBackground, marginBottom: 8 },
  subtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: 20 },
  segmented: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 10,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: Colors.surfaceContainerLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: { ...Typography.bodyMd, color: Colors.outline },
  tabTextActive: { ...Typography.buttonText, color: Colors.primaryContainer, fontSize: 14 },
  routeCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    padding: 16,
    marginBottom: 16,
    gap: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 3,
  },
  routeRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  routeIconBg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  routeConnector: {
    width: 1,
    height: 18,
    backgroundColor: Colors.outlineVariant,
    marginLeft: 16,
    marginVertical: 4,
  },
  routeFrom: { ...Typography.labelMd, color: Colors.outline, fontSize: 12 },
  routePlace: { ...Typography.buttonText, color: Colors.onSurface, fontSize: 14 },
  routeAddress: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginTop: 2 },
  mapArea: {
    height: 280,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#e8f0e4',
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    position: 'relative',
  },
  mapGrid: { ...StyleSheet.absoluteFillObject },
  road: { position: 'absolute', backgroundColor: '#d4d0c8' },
  roadH: { left: 0, right: 0, height: 10 },
  roadV: { top: 0, bottom: 0, width: 10 },
  park: { position: 'absolute', backgroundColor: '#b8d4a8', borderRadius: 6 },
  homePin: {
    position: 'absolute',
    top: 207,
    left: 54,
    transform: [{ translateX: -16 }, { translateY: -16 }],
  },
  schoolPin: {
    position: 'absolute',
    top: 69,
    left: 284,
    transform: [{ translateX: -16 }, { translateY: -16 }],
  },
  pin: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.surfaceContainerLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  mapControls: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    gap: 8,
  },
  mapControlBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 12,
    backgroundColor: Colors.surfaceContainerLowest,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 8,
  },
});
