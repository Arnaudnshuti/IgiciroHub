import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ArrowLeft } from 'lucide-react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { FONT, SHADOWS } from '../theme/tokens';
import { BUYER_ORDERS } from '../constants/mockData';

export const OrdersScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  return (
    <ScreenWrapper scrollable padded tabScreen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <Text style={[{ fontSize: 22, fontFamily: FONT.bold, color: colors.text, marginBottom: 16 }]}>My Orders 📦</Text>
      {BUYER_ORDERS.map((o, i) => (
        <Animated.View key={o.id} entering={FadeInDown.delay(i * 100).duration(400)}>
          <View style={[{ padding: 16, borderRadius: 16, backgroundColor: colors.surface, marginBottom: 10 }, SHADOWS.sm]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}><Text style={{ fontSize: 24, marginRight: 10 }}>{o.emoji}</Text><View style={{ flex: 1 }}><Text style={[{ fontSize: 15, fontFamily: FONT.semibold, color: colors.text }]}>{o.cropName}</Text><Text style={[{ fontSize: 12, fontFamily: FONT.regular, color: colors.textSecondary }]}>{o.quantity} from {o.seller}</Text></View><View style={[{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: o.status === 'Delivered' ? colors.success + '15' : colors.warning + '15' }]}><Text style={[{ fontSize: 11, fontFamily: FONT.medium, color: o.status === 'Delivered' ? colors.success : colors.warning }]}>{o.status}</Text></View></View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={[{ fontSize: 12, fontFamily: FONT.regular, color: colors.textMuted }]}>{o.date}</Text><Text style={[{ fontSize: 14, fontFamily: FONT.bold, color: colors.primary }]}>{o.price.toLocaleString()} RWF</Text></View>
          </View>
        </Animated.View>
      ))}
    </ScreenWrapper>
  );
};
