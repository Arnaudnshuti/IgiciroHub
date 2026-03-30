import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { User, Phone, Mail, Lock, ArrowLeft, MapPin } from 'lucide-react-native';
import { GradientButton } from '../components/GradientButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../auth/AuthContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, RADIUS } from '../theme/tokens';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'RegisterFarmer'>;

export const RegisterFarmerScreen = ({ navigation }: Props) => {
  const { colors } = useTheme();
  const { register } = useAuth();
  const { showToast } = useAppToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    const effectiveEmail = email.trim() || `farmer${Date.now()}@test.com`;
    const res = await register(effectiveEmail, password || '1234', name || 'Farmer', 'farmer');
    setLoading(false);
    if (res.success) {
      showToast('Account created successfully! 🎉', 'success');
      navigation.navigate('Login');
    } else {
      showToast(res.error || 'Registration failed', 'error');
    }
  };

  const InputRow = ({ icon: Icon, placeholder, value, onChangeText, ...props }: any) => (
    <View style={[styles.inputWrap, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
      <Icon size={18} color={colors.textMuted} />
      <TextInput
        style={[styles.input, { color: colors.text, fontFamily: FONT.regular }]}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        {...props}
      />
    </View>
  );

  return (
    <ScreenWrapper scrollable padded>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <ArrowLeft size={22} color={colors.text} />
        </TouchableOpacity>

        <Animated.View entering={FadeInDown.duration(500)}>
          <Text style={[styles.title, { color: colors.text }]}>Farmer Registration 🌾</Text>
          <Text style={[styles.sub, { color: colors.textSecondary }]}>Create your farming account</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.form}>
          <InputRow icon={User} placeholder="Full Name" value={name} onChangeText={setName} />
          <InputRow icon={Phone} placeholder="+250 7XX XXX XXX" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <InputRow icon={Mail} placeholder="Email (optional)" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <InputRow icon={MapPin} placeholder="Location / District" value={location} onChangeText={setLocation} />
          <InputRow icon={Lock} placeholder="Create Password" value={password} onChangeText={setPassword} secureTextEntry />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <GradientButton title="Create Account" onPress={handleRegister} loading={loading} />

          {/* Google */}
          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            <Text style={[styles.dividerText, { color: colors.textMuted }]}>or</Text>
            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          </View>

          <TouchableOpacity
            style={[styles.googleBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={handleRegister}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 18 }}>🔵</Text>
            <Text style={[styles.googleText, { color: colors.text }]}>Continue with Google</Text>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={[styles.footerLink, { color: colors.primary }]}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  back: { marginTop: 8, marginBottom: 16 },
  title: { fontSize: 26, fontFamily: FONT.bold, marginBottom: 4 },
  sub: { fontSize: 14, fontFamily: FONT.regular, marginBottom: 24 },
  form: { gap: 12, marginBottom: 24 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderRadius: RADIUS.lg, paddingHorizontal: 16, paddingVertical: 14, borderWidth: 1, gap: 12 },
  input: { flex: 1, fontSize: 14 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 16, gap: 12 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 12, fontFamily: FONT.regular },
  googleBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: RADIUS.lg, borderWidth: 1, gap: 10 },
  googleText: { fontSize: 14, fontFamily: FONT.medium },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24, marginBottom: 32 },
  footerText: { fontSize: 13, fontFamily: FONT.regular },
  footerLink: { fontSize: 13, fontFamily: FONT.semibold },
});
