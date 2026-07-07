import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { useApp } from '../../context/AppContext';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

type Props = { navigation: NativeStackNavigationProp<AuthStackParamList, 'SignUp'> };

export default function SignUpScreen({ navigation }: Props) {
  const { register } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const hasMin8 = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasUpper = /[A-Z]/.test(password);

  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (!agreed) {
      Alert.alert('Error', 'Please agree to the terms');
      return;
    }
    setLoading(true);
    try {
      await register(email, password, name);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      if (msg.includes('email-already-in-use')) {
        Alert.alert('Registration Failed', 'Email is already registered.');
      } else if (msg.includes('weak-password')) {
        Alert.alert('Registration Failed', 'Password is too weak.');
      } else {
        Alert.alert('Registration Failed', msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.root} contentContainerStyle={styles.scrollContent} bounces={false}>
        {/* Hero Header */}
        <View style={styles.hero}>
          <LinearGradient
            colors={['#0f2770', Colors.primaryContainer, '#4a6fff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroContent}>
            <View style={styles.iconBubble}>
              <MaterialIcons name="person-add" size={52} color="rgba(255,255,255,0.9)" />
            </View>
            <Text style={styles.heroTitle}>Join Safe Track</Text>
            <Text style={styles.heroSubtitle}>Keep your child safe every step</Text>
          </View>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <MaterialIcons name="arrow-back" size={22} color={Colors.onPrimary} />
          </TouchableOpacity>
        </View>

        {/* Form Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Create Account</Text>
          <Text style={styles.cardSubtitle}>Sign up to track your child's journey</Text>

          <View style={styles.form}>
            <Input
              label="Full Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              leftIcon={<MaterialIcons name="person" size={20} color={Colors.outline} />}
            />
            <Input
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="Enter your email address"
              leftIcon={<MaterialIcons name="mail" size={20} color={Colors.outline} />}
            />
            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="Enter your phone number"
              leftIcon={<MaterialIcons name="call" size={20} color={Colors.outline} />}
            />
            <View>
              <Input
                label="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPass}
                placeholder="Create a password"
                leftIcon={<MaterialIcons name="lock" size={20} color={Colors.outline} />}
                rightIcon={
                  <MaterialIcons
                    name={showPass ? 'visibility-off' : 'visibility'}
                    size={20}
                    color={Colors.outline}
                  />
                }
                onRightIconPress={() => setShowPass(!showPass)}
              />
              {/* Password strength */}
              <View style={styles.strength}>
                <StrengthItem label="At least 8 characters" met={hasMin8} />
                <StrengthItem label="Include a number" met={hasNumber} />
                <StrengthItem label="Include an uppercase letter" met={hasUpper} />
              </View>
            </View>
            <Input
              label="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPass}
              placeholder="Confirm your password"
              leftIcon={<MaterialIcons name="lock" size={20} color={Colors.outline} />}
            />

            {/* Terms */}
            <TouchableOpacity style={styles.termsRow} onPress={() => setAgreed(!agreed)}>
              <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                {agreed && <MaterialIcons name="check" size={14} color={Colors.onPrimary} />}
              </View>
              <Text style={styles.termsText}>
                I agree to the{' '}
                <Text style={styles.termsLink}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

            <Button
              title="Sign Up"
              onPress={handleSignUp}
              loading={loading}
              disabled={!agreed}
            />
          </View>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <MaterialIcons name="verified-user" size={14} color={Colors.onSurfaceVariant} />
            <Text style={styles.footerText}>Your data is safe and secure with us.</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function StrengthItem({ label, met }: { label: string; met: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <MaterialIcons
        name={met ? 'check-circle' : 'radio-button-unchecked'}
        size={14}
        color={met ? Colors.tertiaryContainer : Colors.outlineVariant}
      />
      <Text style={{ ...Typography.labelMd, color: met ? Colors.tertiary : Colors.onSurfaceVariant }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { flexGrow: 1 },
  hero: {
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroContent: { alignItems: 'center', gap: 10 },
  iconBubble: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    ...Typography.headlineMd,
    color: Colors.onPrimary,
  },
  heroSubtitle: {
    ...Typography.bodyMd,
    color: 'rgba(255,255,255,0.8)',
  },
  backBtn: {
    position: 'absolute',
    top: 48,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -32,
    padding: 28,
    flex: 1,
  },
  cardTitle: { ...Typography.headlineMd, color: Colors.onSurface, marginBottom: 4 },
  cardSubtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: 24 },
  form: { gap: 16 },
  strength: { gap: 4, marginTop: 8, paddingLeft: 4 },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxChecked: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  termsText: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, flex: 1 },
  termsLink: { color: Colors.primaryContainer, fontWeight: '600' },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24, marginBottom: 16 },
  loginText: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  loginLink: { ...Typography.labelMd, color: Colors.primaryContainer },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingBottom: 24,
  },
  footerText: { ...Typography.labelMd, color: Colors.onSurfaceVariant },
});
