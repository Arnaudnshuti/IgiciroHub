import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ArrowLeft } from 'lucide-react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { FONT, RADIUS, SHADOWS } from '../theme/tokens';
import { FARMER_CROPS } from '../constants/mockData';
import { LinearGradient } from 'expo-linear-gradient';

export const MyCropsScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  return (
    <ScreenWrapper scrollable padded tabScreen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <Text style={[{ fontSize: 22, fontFamily: FONT.bold, color: colors.text, marginBottom: 16 }]}>My Crops 🌾</Text>
      {FARMER_CROPS.map((c, i) => (
        <Animated.View key={c.id} entering={FadeInDown.delay(i * 100).duration(400)}>
          <View style={[{ flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 16, backgroundColor: colors.surface, marginBottom: 10 }, SHADOWS.sm]}>
            <LinearGradient colors={[colors.primary + '20', colors.primaryLight + '20']} style={{ width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Text style={{ fontSize: 24 }}>{c.emoji}</Text>
            </LinearGradient>
            <View style={{ flex: 1 }}><Text style={[{ fontSize: 14, fontFamily: FONT.medium, color: colors.text }]}>{c.name}</Text><Text style={[{ fontSize: 12, fontFamily: FONT.regular, color: colors.textSecondary }]}>{c.quantity} · {c.price} RWF/kg</Text></View>
            <View style={[{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: c.status === 'listed' ? colors.success + '15' : colors.warning + '15' }]}><Text style={[{ fontSize: 11, fontFamily: FONT.medium, color: c.status === 'listed' ? colors.success : colors.warning }]}>{c.status}</Text></View>
          </View>
        </Animated.View>
      ))}
    </ScreenWrapper>
  );
};
