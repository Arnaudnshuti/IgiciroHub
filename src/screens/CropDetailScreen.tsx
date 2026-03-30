import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { GradientButton } from '../components/GradientButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, SHADOWS } from '../theme/tokens';
import { MARKETPLACE_LISTINGS } from '../constants/mockData';

export const CropDetailScreen = ({ route, navigation }: any) => {
  const { colors } = useTheme();
  const { showToast } = useAppToast();
  const item = MARKETPLACE_LISTINGS.find((l) => l.id === route.params?.cropId) || MARKETPLACE_LISTINGS[0];

  return (
    <ScreenWrapper scrollable padded tabScreen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <View style={{ alignItems: 'center', marginBottom: 20 }}><Text style={{ fontSize: 64 }}>{item.emoji}</Text></View>
      <Text style={[{ fontSize: 24, fontFamily: FONT.bold, color: colors.text, textAlign: 'center' }]}>{item.cropName}</Text>
      <Text style={[{ fontSize: 22, fontFamily: FONT.bold, color: colors.primary, textAlign: 'center', marginTop: 8 }]}>{item.price} {item.unit}</Text>
      <View style={[{ backgroundColor: colors.surface, borderRadius: 20, padding: 16, marginTop: 20, gap: 8 }, SHADOWS.sm]}>
        <Text style={[{ fontSize: 13, fontFamily: FONT.regular, color: colors.textSecondary }]}>Quantity: {item.quantity}</Text>
        <Text style={[{ fontSize: 13, fontFamily: FONT.regular, color: colors.textSecondary }]}>Seller: {item.seller}</Text>
        <Text style={[{ fontSize: 13, fontFamily: FONT.regular, color: colors.textSecondary }]}>Location: {item.location}</Text>
        <Text style={[{ fontSize: 13, fontFamily: FONT.regular, color: colors.textSecondary }]}>Posted: {item.posted}</Text>
      </View>
      <GradientButton title="Contact Seller" onPress={() => navigation.navigate('MessagePreview', { cropName: item.cropName, price: item.price, unit: item.unit })} style={{ marginTop: 20 }} />
    </ScreenWrapper>
  );
};
