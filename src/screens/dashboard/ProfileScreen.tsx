import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

const SETTINGS = [
  { icon: 'watch', label: 'Manage Watch', sub: 'SW-24A5-7X9B-00123' },
  { icon: 'home', label: 'Home Address', sub: '221B Baker Street, London' },
  { icon: 'school', label: 'School', sub: 'Green Valley School' },
  { icon: 'route', label: 'Routes', sub: '2 routes configured' },
  { icon: 'notifications', label: 'Notification Settings', sub: 'All alerts enabled' },
  { icon: 'security', label: 'Privacy & Security', sub: 'Data encrypted' },
  { icon: 'help', label: 'Help & Support', sub: 'FAQs and contact us' },
];

export default function ProfileScreen() {
  const { state, setLoggedIn, setOnboardingComplete } = useApp();

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Profile</Text>

        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarLarge}>
            <MaterialIcons name="person" size={40} color={Colors.primaryContainer} />
          </View>
          <View>
            <Text style={styles.userName}>{state.user.name}</Text>
            <Text style={styles.userRole}>Parent Account</Text>
            <Text style={styles.userEmail}>{state.user.email}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <MaterialIcons name="edit" size={18} color={Colors.primaryContainer} />
          </TouchableOpacity>
        </View>

        {/* Child Card */}
        <View style={styles.childCard}>
          <View style={styles.childCardLeft}>
            <View style={styles.childAvatar}>
              <MaterialIcons name="face" size={28} color={Colors.tertiaryContainer} />
            </View>
            <View>
              <Text style={styles.childName}>{state.child.name}</Text>
              <Text style={styles.childStatus}>{state.child.status}</Text>
            </View>
          </View>
          <View style={styles.watchInfo}>
            <MaterialIcons name="watch" size={16} color={Colors.primaryContainer} />
            <Text style={styles.watchBattery}>{state.watch.battery}%</Text>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.settingsCard}>
          {SETTINGS.map((item, i) => (
            <TouchableOpacity key={i} style={[styles.settingRow, i < SETTINGS.length - 1 && styles.settingRowBorder]} activeOpacity={0.7}>
              <View style={styles.settingIcon}>
                <MaterialIcons name={item.icon as any} size={20} color={Colors.primaryContainer} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <Text style={styles.settingSub}>{item.sub}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color={Colors.outlineVariant} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out */}
        <TouchableOpacity
          style={styles.signOutBtn}
          onPress={() => { setLoggedIn(false); setOnboardingComplete(false); }}
          activeOpacity={0.8}
        >
          <MaterialIcons name="logout" size={20} color={Colors.error} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Safe Track v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 40, paddingTop: 14 },
  title: { ...Typography.headlineSm, color: Colors.onBackground, marginBottom: 20, fontWeight: '800' },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 3,
  },
  avatarLarge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: Colors.primaryContainer,
    flexShrink: 0,
  },
  userName: { ...Typography.headlineSm, color: Colors.onSurface },
  userRole: { ...Typography.labelMd, color: Colors.primaryContainer, marginBottom: 2 },
  userEmail: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  editBtn: {
    marginLeft: 'auto',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primaryFixed,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.primaryFixedDim,
  },
  childCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  childAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childName: { ...Typography.buttonText, color: Colors.onPrimaryFixed, fontSize: 16 },
  childStatus: { ...Typography.labelMd, color: Colors.onPrimaryFixedVariant },
  watchInfo: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  watchBattery: { ...Typography.labelMd, color: Colors.primaryContainer },
  settingsCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 3,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  settingRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceContainerLow,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  settingLabel: { ...Typography.bodyMd, color: Colors.onSurface, fontWeight: '600' },
  settingSub: { ...Typography.labelMd, color: Colors.outline, fontWeight: '400' },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.errorContainer,
    backgroundColor: Colors.errorContainer + '20',
    marginBottom: 20,
  },
  signOutText: { ...Typography.buttonText, color: Colors.error, fontSize: 15 },
  version: { ...Typography.labelMd, color: Colors.outline, textAlign: 'center' },
});
