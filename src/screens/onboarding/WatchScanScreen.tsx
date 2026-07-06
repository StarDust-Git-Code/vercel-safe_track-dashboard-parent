import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingStack';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import StepIndicator from '../../components/ui/StepIndicator';
import ScanLaser from '../../components/animations/ScanLaser';
import Button from '../../components/ui/Button';

type Props = { navigation: NativeStackNavigationProp<OnboardingStackParamList, 'WatchScan'> };

export default function WatchScanScreen({ navigation }: Props) {
  const steps = [
    { label: 'Scan', status: 'active' as const },
    { label: 'Connect', status: 'inactive' as const },
    { label: 'Done', status: 'inactive' as const },
  ];

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.primaryContainer} />
        </TouchableOpacity>
        <StepIndicator steps={steps} />
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title Row */}
        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Let's Set Up{'\n'}the Student Watch</Text>
            <Text style={styles.subtitle}>
              Please scan the barcode on the student watch box to add and connect the watch.
            </Text>
          </View>
          {/* Watch Box Illustration */}
          <View style={styles.watchBox}>
            <View style={styles.watchGlow} />
            <View style={styles.watchIllustration}>
              <View style={styles.watchFaceOuter}>
                <View style={styles.watchFaceInner}>
                  <MaterialIcons name="watch" size={36} color={Colors.primaryContainer} />
                </View>
                <View style={styles.watchStrap} />
                <View style={[styles.watchStrap, styles.watchStrapBottom]} />
              </View>
            </View>
          </View>
        </View>

        {/* Scanner Card */}
        <View style={styles.scanCard}>
          {/* Card Header */}
          <View style={styles.scanCardHeader}>
            <View style={styles.scanIconBg}>
              <MaterialIcons name="qr-code-scanner" size={24} color={Colors.primaryContainer} />
            </View>
            <View>
              <Text style={styles.scanCardTitle}>Scan Barcode</Text>
              <Text style={styles.scanCardSubtitle}>Position the barcode inside the frame</Text>
            </View>
          </View>

          {/* Viewfinder */}
          <View style={styles.viewfinder}>
            {/* Simulated camera bg */}
            <View style={styles.cameraBg}>
              {/* Barcode pattern */}
              <View style={styles.barcodePattern}>
                {[...Array(12)].map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.barcodeLine,
                      { width: i % 3 === 0 ? 4 : i % 2 === 0 ? 2 : 3, marginRight: i % 2 === 0 ? 3 : 2 },
                    ]}
                  />
                ))}
              </View>
            </View>

            {/* Corner brackets */}
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />

            {/* Animated laser */}
            <ScanLaser height={160} />
          </View>

          {/* Flashlight */}
          <TouchableOpacity style={styles.flashBtn} activeOpacity={0.7}>
            <MaterialIcons name="flashlight-on" size={20} color={Colors.primaryContainer} />
            <Text style={styles.flashBtnText}>Tap to turn on flashlight</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Manual Input */}
          <TouchableOpacity
            style={styles.manualRow}
            onPress={() => navigation.navigate('WatchConnect')}
            activeOpacity={0.7}
          >
            <View style={styles.manualIcon}>
              <MaterialIcons name="edit" size={20} color={Colors.primaryContainer} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.manualTitle}>Enter Code Manually</Text>
              <Text style={styles.manualSubtitle}>Type the 12-digit code printed below the barcode</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={Colors.outline} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <MaterialIcons name="help-outline" size={18} color={Colors.primaryContainer} />
        <Text style={styles.footerText}>Need help? </Text>
        <Text style={styles.footerLink}>View guide</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    gap: 12,
  },
  title: { ...Typography.headlineMd, color: Colors.onBackground, marginBottom: 8 },
  subtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, maxWidth: 200 },
  watchBox: {
    width: 110,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  watchGlow: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: Colors.primaryFixed,
    opacity: 0.5,
  },
  watchIllustration: {
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  watchFaceOuter: {
    alignItems: 'center',
  },
  watchFaceInner: {
    width: 56,
    height: 68,
    borderRadius: 16,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.onSurface,
  },
  watchStrap: {
    width: 32,
    height: 14,
    backgroundColor: Colors.onSurface,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  watchStrapBottom: {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  scanCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 4,
    borderWidth: 1,
    borderColor: Colors.surfaceContainer,
  },
  scanCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  scanIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanCardTitle: { ...Typography.headlineSm, color: Colors.onBackground },
  scanCardSubtitle: { ...Typography.labelMd, color: Colors.outline },
  viewfinder: {
    height: 180,
    borderRadius: 12,
    backgroundColor: Colors.surfaceContainer,
    overflow: 'hidden',
    marginBottom: 12,
    position: 'relative',
  },
  cameraBg: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a2e',
  },
  barcodePattern: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    opacity: 0.7,
  },
  barcodeLine: {
    height: '100%',
    backgroundColor: '#ffffff',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: Colors.onPrimary,
  },
  cornerTL: { top: 12, left: 12, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 4 },
  cornerTR: { top: 12, right: 12, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 4 },
  cornerBL: { bottom: 12, left: 12, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 4 },
  cornerBR: { bottom: 12, right: 12, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 4 },
  flashBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: Colors.surfaceContainerLow,
    marginBottom: 16,
  },
  flashBtnText: { ...Typography.buttonText, color: Colors.primaryContainer, fontSize: 14 },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.outlineVariant },
  dividerText: { ...Typography.labelMd, color: Colors.outline, textTransform: 'uppercase' },
  manualRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  manualIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  manualTitle: { ...Typography.headlineSm, color: Colors.onBackground, fontSize: 16 },
  manualSubtitle: { ...Typography.labelMd, color: Colors.outline },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  footerText: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  footerLink: { ...Typography.buttonText, color: Colors.primaryContainer, fontSize: 14 },
});
