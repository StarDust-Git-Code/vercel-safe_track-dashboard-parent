import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

const ALERTS = [
  {
    icon: 'warning',
    type: 'Geofence Alert',
    message: 'Leo left the school safe zone.',
    time: '3:15 PM • Today',
    color: Colors.error,
    bg: Colors.errorContainer,
    unread: true,
  },
  {
    icon: 'check-circle',
    type: 'Arrived Safely',
    message: 'Leo arrived at Green Valley School.',
    time: '8:20 AM • Today',
    color: Colors.tertiary,
    bg: Colors.tertiaryFixed + '40',
    unread: false,
  },
  {
    icon: 'directions-walk',
    type: 'Route Started',
    message: 'Leo started the route from home.',
    time: '8:02 AM • Today',
    color: Colors.primaryContainer,
    bg: Colors.primaryFixed,
    unread: false,
  },
  {
    icon: 'battery-alert',
    type: 'Low Battery',
    message: 'Watch battery is at 20%. Please charge.',
    time: '2:44 PM • Yesterday',
    color: Colors.error,
    bg: Colors.errorContainer,
    unread: false,
  },
];

export default function AlertsScreen() {
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Alerts</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>3 new</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {ALERTS.map((alert, i) => (
          <TouchableOpacity key={i} style={[styles.alertCard, alert.unread && styles.alertCardUnread]} activeOpacity={0.8}>
            <View style={[styles.alertIcon, { backgroundColor: alert.bg }]}>
              <MaterialIcons name={alert.icon as any} size={22} color={alert.color} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.alertHeader}>
                <Text style={styles.alertType}>{alert.type}</Text>
                {alert.unread && <View style={styles.unreadDot} />}
              </View>
              <Text style={styles.alertMessage}>{alert.message}</Text>
              <Text style={styles.alertTime}>{alert.time}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color={Colors.outlineVariant} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  title: { ...Typography.headlineSm, color: Colors.onBackground },
  badge: {
    backgroundColor: Colors.error,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: { ...Typography.labelMd, color: Colors.onError },
  content: { paddingHorizontal: 20, paddingBottom: 24, gap: 12 },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '50',
  },
  alertCardUnread: {
    borderColor: Colors.primaryContainer + '40',
    backgroundColor: Colors.primaryFixed + '20',
  },
  alertIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  alertHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  alertType: { ...Typography.labelMd, color: Colors.onSurface, fontSize: 13 },
  unreadDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: Colors.primaryContainer },
  alertMessage: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: 4 },
  alertTime: { ...Typography.labelMd, color: Colors.outline, fontWeight: '400' },
});
