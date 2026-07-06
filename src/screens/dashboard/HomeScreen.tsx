import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

const ACTIVITY = [
  {
    icon: 'logout',
    title: 'Left School Safe Zone',
    subtitle: 'Green Valley School • 3:15 PM',
    color: Colors.tertiaryContainer,
    textColor: Colors.tertiary,
    active: true,
  },
  {
    icon: 'directions-walk',
    title: 'Started Route Home',
    subtitle: 'Automated tracking active • 3:16 PM',
    color: Colors.primaryFixed,
    textColor: Colors.primaryContainer,
    active: true,
  },
  {
    icon: 'login',
    title: 'Arrived at School',
    subtitle: 'Green Valley School • 8:20 AM',
    color: Colors.surfaceVariant,
    textColor: Colors.onSurfaceVariant,
    active: false,
  },
  {
    icon: 'logout',
    title: 'Left Home Safe Zone',
    subtitle: '221B Baker St • 8:05 AM',
    color: Colors.surfaceVariant,
    textColor: Colors.onSurfaceVariant,
    active: false,
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {/* Header */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <MaterialIcons name="shield" size={26} color={Colors.primaryContainer} />
          <Text style={styles.appTitle}>SAFE TRACK</Text>
        </View>
        <View style={styles.topBarRight}>
          <TouchableOpacity style={styles.notifBtn}>
            <MaterialIcons name="notifications" size={24} color={Colors.onSurfaceVariant} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.avatar}>
            <View style={styles.avatarInner}>
              <MaterialIcons name="person" size={22} color={Colors.primaryContainer} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Live Map Card */}
        <View style={styles.mapCard}>
          {/* Map background */}
          <View style={styles.mapBg}>
            {/* Illustrated map */}
            <View style={styles.mapGrid}>
              <View style={[styles.road, styles.roadH, { top: '30%' }]} />
              <View style={[styles.road, styles.roadH, { top: '60%' }]} />
              <View style={[styles.road, styles.roadH, { top: '80%' }]} />
              <View style={[styles.road, styles.roadV, { left: '20%' }]} />
              <View style={[styles.road, styles.roadV, { left: '50%' }]} />
              <View style={[styles.road, styles.roadV, { left: '75%' }]} />
              <View style={[styles.park, { top: '5%', left: '5%', width: '18%', height: '22%' }]} />
              <View style={[styles.park, { top: '45%', right: '5%', width: '22%', height: '20%' }]} />
            </View>

            {/* Route SVG */}
            <Svg style={StyleSheet.absoluteFill} viewBox="0 0 400 360">
              <Path
                d="M60 300 Q140 240 200 160 T320 60"
                fill="none"
                stroke={Colors.primaryContainer}
                strokeOpacity={0.6}
                strokeWidth={3}
                strokeDasharray="8,5"
              />
            </Svg>

            {/* Safe Zone */}
            <View style={styles.safeZone} />

            {/* Child Pin */}
            <View style={styles.childPin}>
              <View style={styles.childPinAvatar}>
                <MaterialIcons name="child-care" size={20} color={Colors.primaryContainer} />
              </View>
              <View style={styles.childPinBadge}>
                <Text style={styles.childPinText}>Located</Text>
              </View>
            </View>
          </View>

          {/* Map Overlay Header */}
          <View style={styles.mapOverlayTop}>
            <View style={styles.mapInfoCard}>
              <MaterialIcons name="child-care" size={18} color={Colors.primaryContainer} />
              <View>
                <Text style={styles.mapInfoTitle}>Leo's Location</Text>
                <View style={styles.mapInfoRow}>
                  <MaterialIcons name="schedule" size={12} color={Colors.outline} />
                  <Text style={styles.mapInfoSub}>Last seen 2 mins ago</Text>
                </View>
              </View>
            </View>
            <View style={styles.mapButtons}>
              <TouchableOpacity style={styles.mapBtn}>
                <MaterialIcons name="my-location" size={20} color={Colors.onSurfaceVariant} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.mapBtn}>
                <MaterialIcons name="layers" size={20} color={Colors.onSurfaceVariant} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Status Bar */}
          <View style={styles.statusBar}>
            <View style={styles.statusIcon}>
              <MaterialIcons name="school" size={20} color={Colors.onSecondaryContainer} />
            </View>
            <View>
              <Text style={styles.statusLabel}>Current Status</Text>
              <Text style={styles.statusValue}>In Transit</Text>
            </View>
            <View style={[styles.statusBadge]}>
              <View style={styles.statusDot} />
              <Text style={styles.statusBadgeText}>Live</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {[
              { icon: 'directions', label: 'Navigate' },
              { icon: 'phone', label: 'Call Leo' },
              { icon: 'notifications-active', label: 'Send Alert' },
              { icon: 'history', label: 'History' },
            ].map((action, i) => (
              <TouchableOpacity key={i} style={styles.actionCard} activeOpacity={0.7}>
                <View style={styles.actionIcon}>
                  <MaterialIcons name={action.icon as any} size={24} color={Colors.primaryContainer} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.activityCard}>
            <View style={styles.timeline}>
              {ACTIVITY.map((item, i) => (
                <View key={i} style={[styles.activityItem, !item.active && { opacity: 0.5 }]}>
                  {/* Timeline line */}
                  {i < ACTIVITY.length - 1 && <View style={styles.timelineLine} />}
                  {/* Dot */}
                  <View style={[styles.activityDot, { backgroundColor: item.color }]}>
                    <MaterialIcons name={item.icon as any} size={16} color={item.textColor} />
                  </View>
                  <View style={{ flex: 1, paddingTop: 2 }}>
                    <Text style={styles.activityTitle}>{item.title}</Text>
                    <Text style={styles.activitySub}>{item.subtitle}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Silent Mode Promo Card */}
        <View style={styles.section}>
          <LinearGradient
            colors={[Colors.primaryContainer, '#1a3aff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.promoCard}
          >
            <View style={styles.promoIcon}>
              <MaterialIcons name="security" size={80} color="rgba(255,255,255,0.08)" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.promoTitle}>Silent Mode Active</Text>
              <Text style={styles.promoSubtitle}>Watch is currently muted during school hours.</Text>
              <TouchableOpacity style={styles.promoBtn}>
                <Text style={styles.promoBtnText}>Manage Schedule</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  appTitle: { ...Typography.headlineSm, color: Colors.onBackground, fontWeight: '800' },
  topBarRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.error,
    borderWidth: 1.5,
    borderColor: Colors.background,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
  },
  avatarInner: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapCard: {
    marginHorizontal: 20,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 4,
    marginBottom: 20,
  },
  mapBg: {
    height: 340,
    backgroundColor: '#e8f0e4',
    position: 'relative',
    overflow: 'hidden',
  },
  mapGrid: { ...StyleSheet.absoluteFillObject },
  road: { position: 'absolute', backgroundColor: '#d4d0c8' },
  roadH: { left: 0, right: 0, height: 12 },
  roadV: { top: 0, bottom: 0, width: 12 },
  park: { position: 'absolute', backgroundColor: '#b8d4a8', borderRadius: 8 },
  safeZone: {
    position: 'absolute',
    top: '15%',
    right: '15%',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primaryContainer,
    opacity: 0.08,
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
    borderStyle: 'dashed',
  },
  childPin: {
    position: 'absolute',
    top: '32%',
    left: '52%',
    transform: [{ translateX: -20 }, { translateY: -50 }],
    alignItems: 'center',
    gap: 4,
  },
  childPinAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: Colors.primaryContainer,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  childPinBadge: {
    backgroundColor: Colors.primaryContainer,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  childPinText: { ...Typography.labelMd, color: Colors.onPrimary },
  mapOverlayTop: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  mapInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  mapInfoTitle: { ...Typography.headlineSm, color: Colors.onBackground, fontSize: 16 },
  mapInfoRow: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 2 },
  mapInfoSub: { ...Typography.labelMd, color: Colors.outline },
  mapButtons: { gap: 8 },
  mapBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceVariant,
  },
  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusLabel: { ...Typography.labelMd, color: Colors.outline },
  statusValue: { ...Typography.buttonText, color: Colors.onBackground, fontSize: 15 },
  statusBadge: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.tertiaryFixed + '30',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.tertiary },
  statusBadgeText: { ...Typography.labelMd, color: Colors.tertiary },
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: { ...Typography.bodyLg, color: Colors.onBackground, fontWeight: '700', marginBottom: 12 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  viewAll: { ...Typography.labelMd, color: Colors.primaryContainer },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    minWidth: '44%',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 3,
  },
  actionIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: { ...Typography.buttonText, color: Colors.onBackground, fontSize: 14 },
  activityCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 4,
  },
  timeline: { position: 'relative', gap: 20 },
  timelineLine: {
    position: 'absolute',
    left: 19,
    top: 40,
    bottom: -20,
    width: 1,
    backgroundColor: Colors.surfaceVariant,
    zIndex: 0,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    zIndex: 1,
  },
  activityDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3.5,
    borderColor: Colors.surfaceContainerLowest,
    flexShrink: 0,
  },
  activityTitle: { ...Typography.buttonText, color: Colors.onBackground, fontSize: 14 },
  activitySub: { ...Typography.labelMd, color: Colors.outline, marginTop: 2 },
  promoCard: {
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  promoIcon: {
    position: 'absolute',
    right: -10,
    top: -10,
  },
  promoTitle: { ...Typography.headlineSm, color: Colors.onPrimary, marginBottom: 4 },
  promoSubtitle: { ...Typography.bodyMd, color: 'rgba(255,255,255,0.85)', marginBottom: 14 },
  promoBtn: {
    backgroundColor: Colors.onPrimary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  promoBtnText: { ...Typography.buttonText, color: Colors.primaryContainer, fontSize: 14 },
});
