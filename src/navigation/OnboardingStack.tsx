import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WatchScanScreen from '../screens/onboarding/WatchScanScreen';
import WatchConnectScreen from '../screens/onboarding/WatchConnectScreen';
import WatchCompleteScreen from '../screens/onboarding/WatchCompleteScreen';
import WatchAllSetScreen from '../screens/onboarding/WatchAllSetScreen';
import HomeAddressScreen from '../screens/onboarding/HomeAddressScreen';
import SelectSchoolScreen from '../screens/onboarding/SelectSchoolScreen';
import AddRouteScreen from '../screens/onboarding/AddRouteScreen';
import SetupCompleteScreen from '../screens/onboarding/SetupCompleteScreen';

export type OnboardingStackParamList = {
  WatchScan: undefined;
  WatchConnect: undefined;
  WatchComplete: undefined;
  WatchAllSet: undefined;
  HomeAddress: undefined;
  SelectSchool: undefined;
  AddRoute: undefined;
  SetupComplete: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="WatchScan" component={WatchScanScreen} />
      <Stack.Screen name="WatchConnect" component={WatchConnectScreen} />
      <Stack.Screen name="WatchComplete" component={WatchCompleteScreen} />
      <Stack.Screen name="WatchAllSet" component={WatchAllSetScreen} />
      <Stack.Screen name="HomeAddress" component={HomeAddressScreen} />
      <Stack.Screen name="SelectSchool" component={SelectSchoolScreen} />
      <Stack.Screen name="AddRoute" component={AddRouteScreen} />
      <Stack.Screen name="SetupComplete" component={SetupCompleteScreen} />
    </Stack.Navigator>
  );
}
