import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ArrowLeft, Heart } from 'lucide-react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, SHADOWS } from '../theme/tokens';
import { BUYER_SAVED } from '../constants/mockData';

export const SavedCropsScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const { showToast } = useAppToast();
  return (
    <ScreenWrapper scrollable padded tabScreen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <Text style={[{ fontSize: 22, fontFamily: FONT.bold, color: colors.text, marginBottom: 16 }]}>Saved Crops ❤️</Text>
      {BUYER_SAVED.map((s, i) => (
        <Animated.View key={s.id} entering={FadeInDown.delay(i * 100).duration(400)}>
          <View style={[{ flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 16, backgroundColor: colors.surface, marginBottom: 10 }, SHADOWS.sm]}>
            <Text style={{ fontSize: 28, marginRight: 12 }}>{s.emoji}</Text>
            <View style={{ flex: 1 }}><Text style={[{ fontSize: 14, fontFamily: FONT.medium, color: colors.text }]}>{s.cropName}</Text><Text style={[{ fontSize: 12, fontFamily: FONT.regular, color: colors.textSecondary }]}>{s.seller} · {s.location}</Text></View>
            <View style={{ alignItems: 'flex-end' }}><Text style={[{ fontSize: 14, fontFamily: FONT.bold, color: colors.primary }]}>{s.price}</Text><Text style={[{ fontSize: 10, fontFamily: FONT.regular, color: colors.textSecondary }]}>{s.unit}</Text></View>
          </View>
        </Animated.View>
      ))}
    </ScreenWrapper>
  );
};
