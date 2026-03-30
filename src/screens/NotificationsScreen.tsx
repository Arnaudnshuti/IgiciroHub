import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ArrowLeft, Bell, TrendingUp, MessageCircle, User } from 'lucide-react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, RADIUS, SHADOWS } from '../theme/tokens';
import { NOTIFICATIONS_DATA } from '../constants/mockData';

const ICONS: Record<string, typeof Bell> = { price: TrendingUp, buyer: User, message: MessageCircle };

export const NotificationsScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const { showToast } = useAppToast();

  return (
    <ScreenWrapper scrollable padded tabScreen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <Text style={[s.title, { color: colors.text }]}>Notifications 🔔</Text>
      {NOTIFICATIONS_DATA.map((n, i) => {
        const Icon = ICONS[n.type] || Bell;
        return (
          <Animated.View key={n.id} entering={FadeInDown.delay(i * 80).duration(400)}>
            <TouchableOpacity onPress={() => showToast('Notification opened', 'info')} style={[s.card, { backgroundColor: n.read ? colors.surface : colors.primary + '08' }, SHADOWS.sm]} activeOpacity={0.8}>
              <View style={[s.iconWrap, { backgroundColor: colors.primary + '15' }]}><Icon size={18} color={colors.primary} /></View>
              <View style={{ flex: 1 }}>
                <Text style={[s.cardTitle, { color: colors.text }]}>{n.title}</Text>
                <Text style={[s.cardMsg, { color: colors.textSecondary }]}>{n.message}</Text>
                <Text style={[s.cardTime, { color: colors.textMuted }]}>{n.time}</Text>
              </View>
              {!n.read && <View style={[s.dot, { backgroundColor: colors.primary }]} />}
            </TouchableOpacity>
          </Animated.View>
        );
      })}
    </ScreenWrapper>
  );
};

const s = StyleSheet.create({
  title: { fontSize: 22, fontFamily: FONT.bold, marginBottom: 16 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 16, marginBottom: 10 },
  iconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cardTitle: { fontSize: 14, fontFamily: FONT.semibold },
  cardMsg: { fontSize: 12, fontFamily: FONT.regular, marginTop: 2 },
  cardTime: { fontSize: 10, fontFamily: FONT.regular, marginTop: 4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
