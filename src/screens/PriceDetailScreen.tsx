import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react-native';
import { LineChart } from 'react-native-chart-kit';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { FONT, RADIUS, SHADOWS } from '../theme/tokens';
import { MARKET_PRICES } from '../constants/mockData';

const { width } = Dimensions.get('window');

export const PriceDetailScreen = ({ route, navigation }: any) => {
  const { colors } = useTheme();
  const crop = MARKET_PRICES.find((c) => c.id === route.params?.cropId) || MARKET_PRICES[0];

  return (
    <ScreenWrapper scrollable padded tabScreen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <Text style={{ fontSize: 48 }}>{crop.emoji}</Text>
        <Text style={[{ fontSize: 22, fontFamily: FONT.bold, color: colors.text }]}>{crop.name}</Text>
        <Text style={[{ fontSize: 28, fontFamily: FONT.bold, color: colors.primary, marginTop: 8 }]}>{crop.price} {crop.unit}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
          {crop.trend === 'up' ? <TrendingUp size={16} color={colors.success} /> : <TrendingDown size={16} color={colors.error} />}
          <Text style={[{ fontSize: 15, fontFamily: FONT.semibold, color: crop.trend === 'up' ? colors.success : colors.error }]}>{crop.change > 0 ? '+' : ''}{crop.change}%</Text>
        </View>
      </View>
      <LineChart data={{ labels: ['Jul','Aug','Sep','Oct','Nov','Dec'], datasets: [{ data: crop.chartData }] }} width={width - 32} height={220} chartConfig={{ backgroundColor: colors.surface, backgroundGradientFrom: colors.surface, backgroundGradientTo: colors.surface, color: () => colors.primary, labelColor: () => colors.textSecondary, propsForDots: { r: '5', strokeWidth: '2', stroke: colors.primary } }} bezier style={{ borderRadius: 16 }} />
      <View style={[{ backgroundColor: colors.surface, borderRadius: 20, padding: 16, marginTop: 16 }, SHADOWS.sm]}>
        <Text style={[{ fontSize: 15, fontFamily: FONT.semibold, color: colors.text, marginBottom: 8 }]}>Market Info</Text>
        <Text style={[{ fontSize: 13, fontFamily: FONT.regular, color: colors.textSecondary }]}>Location: {crop.location}</Text>
        <Text style={[{ fontSize: 13, fontFamily: FONT.regular, color: colors.textSecondary, marginTop: 4 }]}>District: {crop.district}</Text>
      </View>
    </ScreenWrapper>
  );
};
