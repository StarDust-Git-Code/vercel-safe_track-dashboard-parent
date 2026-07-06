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
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingStack';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import StepIndicator from '../../components/ui/StepIndicator';
import Button from '../../components/ui/Button';

const SCHOOLS = [
  { id: 'green_valley', name: 'Green Valley School', address: '128 Green St, London', icon: 'school', color: '#4CAF50', bg: '#E8F5E9' },
  { id: 'sunrise', name: 'Sunrise International School', address: '45 Park Rd, London', icon: 'account-balance', color: '#FF9800', bg: '#FFF3E0' },
  { id: 'maple', name: 'Maple Bear Elementary', address: '88 Oak Avenue, London', icon: 'verified-user', color: '#2196F3', bg: '#E3F2FD' },
  { id: 'stars', name: 'Little Stars School', address: '12 King St, London', icon: 'star', color: '#9C27B0', bg: '#F3E5F5' },
];

type Props = { navigation: NativeStackNavigationProp<OnboardingStackParamList, 'SelectSchool'> };

export default function SelectSchoolScreen({ navigation }: Props) {
  const [selected, setSelected] = useState('green_valley');
  const [search, setSearch] = useState('');

  const steps = [
    { label: 'Watch', status: 'done' as const },
    { label: 'Home', status: 'done' as const },
    { label: 'School', status: 'active' as const },
    { label: 'Route', status: 'inactive' as const },
  ];

  const filtered = SCHOOLS.filter(
    s => s.name.toLowerCase().includes(search.toLowerCase()) || s.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepIndicator steps={steps} />
        <Text style={styles.title}>Select School</Text>
        <Text style={styles.subtitle}>Search and select your child's school to set the school safe zone.</Text>

        {/* Search */}
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={22} color={Colors.outline} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search school name"
            placeholderTextColor={Colors.outline}
          />
        </View>

        {/* School List */}
        <View style={styles.schoolList}>
          {filtered.map(school => {
            const isSelected = school.id === selected;
            return (
              <TouchableOpacity
                key={school.id}
                style={[styles.schoolCard, isSelected && styles.schoolCardSelected]}
                onPress={() => setSelected(school.id)}
                activeOpacity={0.8}
              >
                {isSelected && <View style={styles.selectedAccent} />}
                <View style={[styles.schoolIconBg, { backgroundColor: school.bg }]}>
                  <MaterialIcons name={school.icon as any} size={22} color={school.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.schoolName}>{school.name}</Text>
                  <Text style={styles.schoolAddress}>{school.address}</Text>
                </View>
                <View style={[styles.radio, isSelected && styles.radioSelected]}>
                  {isSelected && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          title="Continue"
          onPress={() => navigation.navigate('AddRoute')}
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
  content: { paddingHorizontal: 20, paddingBottom: 120, paddingTop: 12 },
  title: { ...Typography.displayLg, color: Colors.onSurface, marginBottom: 8 },
  subtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: 20 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    ...Typography.bodyMd,
    color: Colors.onSurface,
  },
  schoolList: { gap: 12 },
  schoolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
    backgroundColor: Colors.surfaceContainerLowest,
    gap: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  schoolCardSelected: {
    borderColor: Colors.primaryContainer,
    backgroundColor: '#F4F7FE',
  },
  selectedAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: Colors.primaryContainer,
    borderTopLeftRadius: 14,
    borderBottomLeftRadius: 14,
  },
  schoolIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  schoolName: { ...Typography.buttonText, color: Colors.onSurface, fontSize: 15, marginBottom: 2 },
  schoolAddress: { ...Typography.labelMd, color: Colors.onSurfaceVariant },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: Colors.primaryContainer,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primaryContainer,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 16,
    background: `linear-gradient(to top, ${Colors.surfaceContainerLowest}, transparent)`,
    backgroundColor: Colors.surfaceContainerLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 8,
  },
});
