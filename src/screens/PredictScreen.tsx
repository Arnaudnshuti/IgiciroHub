import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Modal, FlatList } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LineChart } from 'react-native-chart-kit';
import { Brain, ChevronDown, TrendingUp } from 'lucide-react-native';
import { GradientButton } from '../components/GradientButton';
import { GradientCard } from '../components/GradientCard';
import { useTheme } from '../theme/ThemeContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, RADIUS, SHADOWS, SPACING } from '../theme/tokens';
import { CROPS_PREDICT, REGIONS_PREDICT } from '../constants/mockData';

const { width } = Dimensions.get('window');
const HORIZONS = ['7 days', '14 days', '30 days'];

export const PredictScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const { showToast } = useAppToast();
  const [selectedCrop, setSelectedCrop] = useState(CROPS_PREDICT[0]);
  const [selectedDistrict, setSelectedDistrict] = useState(REGIONS_PREDICT.districts[0]);
  const [selectedProvince, setSelectedProvince] = useState(REGIONS_PREDICT.provinces[0]);
  const [horizon, setHorizon] = useState('7 days');
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pickerModal, setPickerModal] = useState<{ type: string; options: any[]; onSelect: (v: any) => void } | null>(null);

  const handlePredict = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowResult(true);
      showToast('Prediction generated! 🧠', 'success');
    }, 1500);
  };

  const getPrediction = () => {
    if (horizon === '7 days') return selectedCrop.prediction7d;
    if (horizon === '14 days') return selectedCrop.prediction14d;
    return selectedCrop.prediction30d;
  };

  const chartData = [
    selectedCrop.currentPrice * 0.92,
    selectedCrop.currentPrice * 0.95,
    selectedCrop.currentPrice * 0.97,
    selectedCrop.currentPrice,
    selectedCrop.currentPrice * (1 + getPrediction() / 200),
    selectedCrop.currentPrice * (1 + getPrediction() / 100),
  ];

  const DropdownField = ({ label, value, options, onSelect, displayKey }: any) => (
    <TouchableOpacity
      onPress={() => setPickerModal({ type: label, options, onSelect })}
      style={[styles.dropdown, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}
      activeOpacity={0.7}
    >
      <View>
        <Text style={[styles.dropdownLabel, { color: colors.textSecondary }]}>{label}</Text>
        <Text style={[styles.dropdownValue, { color: colors.text }]}>{typeof value === 'string' ? value : value[displayKey || 'label']}</Text>
      </View>
      <ChevronDown size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );

  return (
    <View style={[{ flex: 1 }, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.headerSection}>
          <View style={styles.headerRow}>
            <Brain size={22} color={colors.primary} />
            <Text style={[styles.title, { color: colors.text }]}>AI Price Prediction</Text>
          </View>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Get smart forecasts powered by machine learning</Text>
        </Animated.View>

        {/* Inputs */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.formSection}>
          <DropdownField label="Crop" value={selectedCrop} displayKey="label" options={CROPS_PREDICT} onSelect={(c: any) => setSelectedCrop(c)} />

          <View style={[styles.readonlyField, { backgroundColor: colors.surfaceVariant }]}>
            <Text style={[styles.dropdownLabel, { color: colors.textSecondary }]}>Kinyarwanda Name</Text>
            <Text style={[styles.dropdownValue, { color: colors.text }]}>{selectedCrop.kinyarwanda}</Text>
          </View>

          <DropdownField label="Province" value={selectedProvince} options={REGIONS_PREDICT.provinces} onSelect={setSelectedProvince} />
          <DropdownField label="District" value={selectedDistrict} options={REGIONS_PREDICT.districts} onSelect={setSelectedDistrict} />

          {/* Horizon */}
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Prediction Horizon</Text>
          <View style={styles.horizonRow}>
            {HORIZONS.map((h) => (
              <TouchableOpacity key={h} onPress={() => setHorizon(h)} style={[styles.horizonChip, { backgroundColor: horizon === h ? colors.primary : colors.surfaceVariant }]}>
                <Text style={[styles.horizonText, { color: horizon === h ? '#FFFFFF' : colors.textSecondary }]}>{h}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <GradientButton title="🧠 Run AI Prediction" onPress={handlePredict} loading={loading} />
        </Animated.View>

        {/* Results */}
        {showResult && (
          <Animated.View entering={FadeInDown.duration(500)} style={styles.resultSection}>
            <GradientCard>
              <Text style={styles.resultLabel}>Prediction Result</Text>
              <View style={styles.resultRow}>
                <View>
                  <Text style={styles.resultSmall}>Current Price</Text>
                  <Text style={styles.resultBig}>{selectedCrop.currentPrice} RWF</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.resultSmall}>{horizon} Prediction</Text>
                  <Text style={styles.resultBig}>+{getPrediction()}%</Text>
                </View>
              </View>
              <View style={styles.trendRow}>
                <TrendingUp size={16} color="#FFFFFF" />
                <Text style={styles.trendText}>Expected Rise</Text>
              </View>
            </GradientCard>

            <View style={{ marginTop: 16 }}>
              <Text style={[styles.chartLabel, { color: colors.text }]}>Price Forecast Chart</Text>
              <LineChart
                data={{ labels: ['W1', 'W2', 'W3', 'Now', 'W5', 'W6'], datasets: [{ data: chartData }] }}
                width={width - 32}
                height={200}
                chartConfig={{
                  backgroundColor: colors.surface,
                  backgroundGradientFrom: colors.surface,
                  backgroundGradientTo: colors.surface,
                  color: () => colors.primary,
                  labelColor: () => colors.textSecondary,
                  propsForDots: { r: '5', strokeWidth: '2', stroke: colors.primary },
                }}
                bezier
                style={{ borderRadius: RADIUS.lg }}
              />
            </View>

            <View style={[styles.recCard, { backgroundColor: colors.surface }, SHADOWS.sm]}>
              <Text style={[styles.recTitle, { color: colors.text }]}>💡 AI Recommendation</Text>
              <Text style={[styles.recText, { color: colors.textSecondary }]}>
                Based on historical trends and seasonal patterns, {selectedCrop.label} prices in {selectedDistrict} are predicted to increase by {getPrediction()}% over the next {horizon}. We recommend holding your stock for maximum returns. Market demand is expected to rise due to upcoming planting season. Consider selling in batches to capitalize on peak prices.
              </Text>
            </View>
          </Animated.View>
        )}
      </ScrollView>

      {/* Picker Modal */}
      <Modal visible={!!pickerModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setPickerModal(null)}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Select {pickerModal?.type}</Text>
            <FlatList
              data={pickerModal?.options || []}
              keyExtractor={(item, idx) => String(idx)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => { pickerModal?.onSelect(item); setPickerModal(null); }}
                  style={[styles.modalItem, { borderBottomColor: colors.borderLight }]}
                >
                  <Text style={[styles.modalItemText, { color: colors.text }]}>{typeof item === 'string' ? item : item.label}</Text>
                </TouchableOpacity>
              )}
              style={{ maxHeight: 350 }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  headerSection: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  title: { fontSize: 22, fontFamily: FONT.bold },
  subtitle: { fontSize: 13, fontFamily: FONT.regular, marginBottom: 16 },
  formSection: { paddingHorizontal: SPACING.lg, gap: 12 },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderRadius: RADIUS.lg, padding: 14, borderWidth: 1 },
  dropdownLabel: { fontSize: 11, fontFamily: FONT.regular },
  dropdownValue: { fontSize: 14, fontFamily: FONT.medium, marginTop: 2 },
  readonlyField: { borderRadius: RADIUS.lg, padding: 14 },
  fieldLabel: { fontSize: 12, fontFamily: FONT.medium },
  horizonRow: { flexDirection: 'row', gap: 10 },
  horizonChip: { flex: 1, paddingVertical: 10, borderRadius: RADIUS.md, alignItems: 'center' },
  horizonText: { fontSize: 13, fontFamily: FONT.medium },
  resultSection: { paddingHorizontal: SPACING.lg, marginTop: 24 },
  resultLabel: { fontSize: 14, fontFamily: FONT.semibold, color: 'rgba(255,255,255,0.8)', marginBottom: 12 },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between' },
  resultSmall: { fontSize: 11, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.7)' },
  resultBig: { fontSize: 24, fontFamily: FONT.bold, color: '#FFFFFF', marginTop: 2 },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12, backgroundColor: 'rgba(255,255,255,0.15)', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.full },
  trendText: { fontSize: 12, fontFamily: FONT.medium, color: '#FFFFFF' },
  chartLabel: { fontSize: 14, fontFamily: FONT.semibold, marginBottom: 8 },
  recCard: { borderRadius: RADIUS.xl, padding: 16, marginTop: 16 },
  recTitle: { fontSize: 15, fontFamily: FONT.semibold, marginBottom: 8 },
  recText: { fontSize: 13, fontFamily: FONT.regular, lineHeight: 20 },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  modalContent: { borderTopLeftRadius: RADIUS.xxl, borderTopRightRadius: RADIUS.xxl, padding: 20, paddingBottom: 40 },
  modalTitle: { fontSize: 18, fontFamily: FONT.semibold, marginBottom: 16 },
  modalItem: { paddingVertical: 14, borderBottomWidth: 1 },
  modalItemText: { fontSize: 15, fontFamily: FONT.regular },
});
