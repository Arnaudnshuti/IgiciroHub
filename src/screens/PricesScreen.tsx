import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Dimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LineChart } from 'react-native-chart-kit';
import { Search, TrendingUp, TrendingDown, Brain } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { FONT, RADIUS, SHADOWS, SPACING } from '../theme/tokens';
import { MARKET_PRICES, REGIONS_PREDICT } from '../constants/mockData';

const { width } = Dimensions.get('window');
const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const PricesScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All');

  const districts = ['All', ...REGIONS_PREDICT.districts.slice(0, 8)];

  const filtered = MARKET_PRICES.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchDistrict = selectedDistrict === 'All' || c.district === selectedDistrict;
    return matchSearch && matchDistrict;
  });

  const chartCrop = filtered[0] || MARKET_PRICES[0];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.duration(400)} style={styles.headerSection}>
        <Text style={[styles.title, { color: colors.text }]}>Market Prices 📊</Text>
        <View style={[styles.searchWrap, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
          <Search size={18} color={colors.textMuted} />
          <TextInput style={[styles.searchInput, { color: colors.text, fontFamily: FONT.regular }]} placeholder="Search crops..." placeholderTextColor={colors.textMuted} value={search} onChangeText={setSearch} />
        </View>
      </Animated.View>

      {/* District chips */}
      <Animated.View entering={FadeInDown.delay(100).duration(400)}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll} contentContainerStyle={{ paddingHorizontal: SPACING.lg }}>
          {districts.map((d) => (
            <TouchableOpacity
              key={d}
              onPress={() => setSelectedDistrict(d)}
              style={[styles.chip, { backgroundColor: selectedDistrict === d ? colors.primary : colors.surfaceVariant, borderColor: selectedDistrict === d ? colors.primary : colors.border }]}
            >
              <Text style={[styles.chipText, { color: selectedDistrict === d ? '#FFFFFF' : colors.textSecondary }]}>{d}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* 6-month Chart */}
      <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.chartSection}>
        <Text style={[styles.chartTitle, { color: colors.text }]}>{chartCrop.name} - 6 Month Trend</Text>
        <LineChart
          data={{ labels: MONTHS, datasets: [{ data: chartCrop.chartData }] }}
          width={width - 32}
          height={200}
          chartConfig={{
            backgroundColor: colors.surface,
            backgroundGradientFrom: colors.surface,
            backgroundGradientTo: colors.surface,
            color: () => colors.primary,
            labelColor: () => colors.textSecondary,
            propsForDots: { r: '5', strokeWidth: '2', stroke: colors.primary },
            propsForBackgroundLines: { stroke: colors.borderLight },
          }}
          bezier
          style={{ borderRadius: RADIUS.lg }}
        />
      </Animated.View>

      {/* AI Prediction Card */}
      <Animated.View entering={FadeInDown.delay(300).duration(400)} style={[styles.aiCard, { backgroundColor: colors.surface }, SHADOWS.md]}>
        <View style={styles.aiHeader}>
          <Brain size={18} color={colors.primary} />
          <Text style={[styles.aiTitle, { color: colors.text }]}>AI Price Prediction</Text>
        </View>
        <View style={styles.aiRow}>
          <View>
            <Text style={[styles.aiLabel, { color: colors.textSecondary }]}>Current Price</Text>
            <Text style={[styles.aiValue, { color: colors.text }]}>{chartCrop.price} RWF</Text>
          </View>
          <View>
            <Text style={[styles.aiLabel, { color: colors.textSecondary }]}>7-Day Prediction</Text>
            <Text style={[styles.aiValue, { color: colors.success }]}>+{chartCrop.change}%</Text>
          </View>
        </View>
        <Text style={[styles.aiDesc, { color: colors.textSecondary }]}>
          Based on historical data and market trends, {chartCrop.name.split(' (')[0]} prices are expected to {chartCrop.trend === 'up' ? 'rise' : 'drop'} in the coming week. Consider {chartCrop.trend === 'up' ? 'holding your stock' : 'selling early'} for optimal returns.
        </Text>
      </Animated.View>

      {/* Crop List */}
      <Animated.View entering={FadeInDown.delay(400).duration(400)} style={styles.listSection}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>All Crops</Text>
        {filtered.map((crop) => (
          <TouchableOpacity
            key={crop.id}
            onPress={() => navigation.navigate('PriceDetail', { cropId: crop.id })}
            style={[styles.cropCard, { backgroundColor: colors.surface }, SHADOWS.sm]}
            activeOpacity={0.8}
          >
            <View style={[styles.cropEmoji, { backgroundColor: colors.surfaceVariant }]}>
              <Text style={{ fontSize: 22 }}>{crop.emoji}</Text>
            </View>
            <View style={styles.cropInfo}>
              <Text style={[styles.cropName, { color: colors.text }]}>{crop.name}</Text>
              <Text style={[styles.cropSub, { color: colors.textSecondary }]}>{crop.location} · {crop.price} {crop.unit}</Text>
            </View>
            <View style={styles.cropTrend}>
              {crop.trend === 'up' ? <TrendingUp size={14} color={colors.success} /> : <TrendingDown size={14} color={colors.error} />}
              <Text style={[styles.cropChange, { color: crop.trend === 'up' ? colors.success : colors.error }]}>
                {crop.change > 0 ? '+' : ''}{crop.change}%
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerSection: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg },
  title: { fontSize: 22, fontFamily: FONT.bold, marginBottom: 12 },
  searchWrap: { flexDirection: 'row', alignItems: 'center', borderRadius: RADIUS.lg, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, gap: 10, marginBottom: 12 },
  searchInput: { flex: 1, fontSize: 14 },
  chipScroll: { marginBottom: 16 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: RADIUS.full, borderWidth: 1, marginRight: 8 },
  chipText: { fontSize: 12, fontFamily: FONT.medium },
  chartSection: { paddingHorizontal: SPACING.lg, marginBottom: 16 },
  chartTitle: { fontSize: 14, fontFamily: FONT.semibold, marginBottom: 8 },
  aiCard: { marginHorizontal: SPACING.lg, borderRadius: RADIUS.xl, padding: 16, marginBottom: 20 },
  aiHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  aiTitle: { fontSize: 15, fontFamily: FONT.semibold },
  aiRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  aiLabel: { fontSize: 11, fontFamily: FONT.regular },
  aiValue: { fontSize: 18, fontFamily: FONT.bold, marginTop: 2 },
  aiDesc: { fontSize: 12, fontFamily: FONT.regular, lineHeight: 18 },
  listSection: { paddingHorizontal: SPACING.lg },
  sectionTitle: { fontSize: 16, fontFamily: FONT.semibold, marginBottom: 12 },
  cropCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: RADIUS.lg, marginBottom: 10 },
  cropEmoji: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cropInfo: { flex: 1 },
  cropName: { fontSize: 14, fontFamily: FONT.medium },
  cropSub: { fontSize: 11, fontFamily: FONT.regular, marginTop: 2 },
  cropTrend: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cropChange: { fontSize: 13, fontFamily: FONT.semibold },
});
