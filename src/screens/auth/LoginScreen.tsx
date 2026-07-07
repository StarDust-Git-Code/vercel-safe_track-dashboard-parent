import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { useApp } from '../../context/AppContext';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

type Props = { navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'> };

export default function LoginScreen({ navigation }: Props) {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      if (msg.includes('user-not-found') || msg.includes('wrong-password') || msg.includes('invalid-credential')) {
        Alert.alert('Login Failed', 'Invalid email or password.');
      } else if (msg.includes('too-many-requests')) {
        Alert.alert('Too Many Attempts', 'Please try again later.');
      } else {
        Alert.alert('Login Failed', msg);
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
            colors={['#1a3a8f', Colors.primaryContainer, '#5b7fff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          {/* Shield illustration */}
          <View style={styles.heroContent}>
            <View style={styles.shieldContainer}>
              <View style={styles.shieldOuter}>
                <MaterialIcons name="shield" size={64} color="rgba(255,255,255,0.9)" />
              </View>
              <View style={styles.shieldGlow} />
            </View>
            <View style={styles.floatingCard1}>
              <MaterialIcons name="location-on" size={14} color={Colors.primaryContainer} />
              <Text style={styles.floatingText}>Leo • In Transit</Text>
            </View>
            <View style={styles.floatingCard2}>
              <View style={styles.greenDot} />
              <Text style={styles.floatingText}>Safe Zone Active</Text>
            </View>
          </View>
        </View>

        {/* Floating Card */}
        <View style={styles.card}>
          {/* Brand */}
          <View style={styles.brand}>
            <View style={styles.brandIcon}>
              <MaterialIcons name="location-on" size={28} color={Colors.onPrimary} />
            </View>
            <View>
              <Text style={styles.brandTitle}>Safe Track</Text>
              <Text style={styles.brandSubtitle}>Stay connected. Stay informed.</Text>
            </View>
          </View>

          <Text style={styles.welcomeTitle}>Welcome Back! 👋</Text>
          <Text style={styles.welcomeSubtitle}>Sign in to continue to your account</Text>

          <View style={styles.form}>
            <Input
              label="Email or Phone Number"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="Enter email or phone number"
              leftIcon={<MaterialIcons name="mail" size={20} color={Colors.outline} />}
            />
            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPass}
              placeholder="Enter your password"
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
            <TouchableOpacity style={styles.forgotLink}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <Button title="Sign In" onPress={handleLogin} loading={loading} />
          </View>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Buttons */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
              <MaterialIcons name="g-mobiledata" size={22} color={Colors.onSurface} />
              <Text style={styles.socialBtnText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
              <MaterialIcons name="apple" size={22} color={Colors.onSurface} />
              <Text style={styles.socialBtnText}>Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Sign Up Link */}
          <View style={styles.signupRow}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <MaterialIcons name="verified-user" size={14} color={Colors.onSurfaceVariant} />
            <Text style={styles.footerText}>Your data is safe and secure with us.</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { flexGrow: 1 },
  hero: {
    height: 280,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
  },
  shieldOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  floatingCard1: {
    position: 'absolute',
    top: -8,
    right: -80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  floatingCard2: {
    position: 'absolute',
    bottom: -12,
    left: -90,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.tertiary,
  },
  floatingText: {
    ...Typography.labelMd,
    color: Colors.onSurface,
  },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -32,
    padding: 28,
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 8,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 28,
  },
  brandIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    ...Typography.headlineSm,
    color: Colors.onSurface,
  },
  brandSubtitle: {
    ...Typography.labelMd,
    color: Colors.onSurfaceVariant,
  },
  welcomeTitle: {
    ...Typography.headlineMd,
    color: Colors.onSurface,
    marginBottom: 6,
  },
  welcomeSubtitle: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    marginBottom: 24,
  },
  form: { gap: 16 },
  forgotLink: { alignSelf: 'flex-end' },
  forgotText: { ...Typography.labelMd, color: Colors.primaryContainer },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 24,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.outlineVariant },
  dividerText: { ...Typography.labelMd, color: Colors.onSurfaceVariant },
  socialRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
    borderRadius: 12,
    backgroundColor: Colors.surfaceContainerLowest,
  },
  socialBtnText: { ...Typography.buttonText, color: Colors.onSurface, fontSize: 14 },
  signupRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  signupText: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  signupLink: { ...Typography.labelMd, color: Colors.primaryContainer },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  footerText: { ...Typography.labelMd, color: Colors.onSurfaceVariant },
});
