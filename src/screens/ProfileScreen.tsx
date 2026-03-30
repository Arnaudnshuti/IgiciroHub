import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Bell, Settings, Mic, ChevronRight, LogOut, Moon, Sun, Leaf,
  Package, Heart, ShoppingBag, Sprout
} from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../auth/AuthContext';
import { useAppToast } from '../hooks/useAppToast';
import { profileShowsListings, profileShowsOrders, profileShowsSaved } from '../auth/rbac';
import { FONT, RADIUS, SHADOWS, SPACING } from '../theme/tokens';
import type { ThemeMode } from '../theme/tokens';

export const ProfileScreen = ({ navigation }: any) => {
  const { colors, mode, setMode } = useTheme();
  const { session, logout } = useAuth();
  const { showToast } = useAppToast();
  const role = session?.role ?? 'guest';
  const name = session?.displayName ?? 'Guest';

  const themes: { key: ThemeMode; icon: typeof Sun; label: string }[] = [
    { key: 'light', icon: Sun, label: 'Light' },
    { key: 'dark', icon: Moon, label: 'Dark' },
    { key: 'nature', icon: Leaf, label: 'Nature' },
  ];

  const menuItems = [
    ...(profileShowsListings(role) ? [{ icon: Sprout, label: 'My Crops', route: 'MyCrops' }] : []),
    ...(profileShowsOrders(role) ? [{ icon: ShoppingBag, label: 'My Orders', route: 'Orders' }] : []),
    ...(profileShowsSaved(role) ? [{ icon: Heart, label: 'Saved Crops', route: 'SavedCrops' }] : []),
    { icon: Bell, label: 'Notifications', route: 'Notifications' },
    { icon: Mic, label: 'Voice Assistant', route: 'VoiceAssistant' },
    { icon: Settings, label: 'Settings', route: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'info');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
      {/* Banner */}
      <LinearGradient colors={[colors.gradientStart, colors.gradientEnd]} style={styles.banner}>
        <Animated.View entering={FadeInDown.duration(500)} style={styles.avatarSection}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={styles.nameText}>{name}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{role.charAt(0).toUpperCase() + role.slice(1)}</Text>
          </View>
        </Animated.View>
      </LinearGradient>

      {/* Theme toggle */}
      <Animated.View entering={FadeInDown.delay(100).duration(400)} style={[styles.themeCard, { backgroundColor: colors.surface }, SHADOWS.sm]}>
        <Text style={[styles.themeLabel, { color: colors.text }]}>Theme</Text>
        <View style={styles.themeRow}>
          {themes.map((t) => (
            <TouchableOpacity
              key={t.key}
              onPress={() => { setMode(t.key); showToast(`${t.label} mode enabled`, 'info'); }}
              style={[styles.themeBtn, { backgroundColor: mode === t.key ? colors.primary : colors.surfaceVariant }]}
            >
              <t.icon size={16} color={mode === t.key ? '#FFFFFF' : colors.textSecondary} />
              <Text style={[styles.themeBtnText, { color: mode === t.key ? '#FFFFFF' : colors.textSecondary }]}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      {/* Menu */}
      <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.menuSection}>
        {menuItems.map((item, i) => (
          <TouchableOpacity
            key={item.label}
            onPress={() => navigation.navigate(item.route)}
            style={[styles.menuItem, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight }, i === menuItems.length - 1 && { borderBottomWidth: 0 }]}
            activeOpacity={0.7}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: colors.primary + '12' }]}>
              <item.icon size={18} color={colors.primary} />
            </View>
            <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
            <ChevronRight size={18} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </Animated.View>

      {/* Logout */}
      <Animated.View entering={FadeInDown.delay(300).duration(400)} style={styles.logoutSection}>
        <TouchableOpacity onPress={handleLogout} style={[styles.logoutBtn, { backgroundColor: colors.error + '10' }]}>
          <LogOut size={18} color={colors.error} />
          <Text style={[styles.logoutText, { color: colors.error }]}>Log Out</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  banner: { paddingTop: 60, paddingBottom: 32, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  avatarSection: { alignItems: 'center' },
  avatarCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 32, fontFamily: FONT.bold, color: '#FFFFFF' },
  nameText: { fontSize: 22, fontFamily: FONT.bold, color: '#FFFFFF' },
  roleBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 16, paddingVertical: 4, borderRadius: RADIUS.full, marginTop: 6 },
  roleText: { fontSize: 12, fontFamily: FONT.medium, color: '#FFFFFF' },
  themeCard: { marginHorizontal: SPACING.lg, marginTop: -16, borderRadius: RADIUS.xl, padding: 16 },
  themeLabel: { fontSize: 14, fontFamily: FONT.semibold, marginBottom: 10 },
  themeRow: { flexDirection: 'row', gap: 8 },
  themeBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10, borderRadius: RADIUS.md },
  themeBtnText: { fontSize: 12, fontFamily: FONT.medium },
  menuSection: { marginHorizontal: SPACING.lg, marginTop: 16, borderRadius: RADIUS.xl, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1 },
  menuIconWrap: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  menuLabel: { flex: 1, fontSize: 15, fontFamily: FONT.medium },
  logoutSection: { paddingHorizontal: SPACING.lg, marginTop: 20, marginBottom: 20 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: RADIUS.lg },
  logoutText: { fontSize: 15, fontFamily: FONT.semibold },
});
