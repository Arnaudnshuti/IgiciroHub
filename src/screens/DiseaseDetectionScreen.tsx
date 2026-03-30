import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Camera, Upload, AlertTriangle, CheckCircle } from 'lucide-react-native';
import { GradientButton } from '../components/GradientButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, RADIUS, SHADOWS, SPACING } from '../theme/tokens';
import { DISEASE_SCAN_HISTORY } from '../constants/mockData';

export const DiseaseDetectionScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const { showToast } = useAppToast();
  const [phase, setPhase] = useState<'choose'|'scanning'|'result'>('choose');
  const [result, setResult] = useState(DISEASE_SCAN_HISTORY[0]);

  const startScan = () => {
    setPhase('scanning');
    setTimeout(() => { setPhase('result'); showToast('Scan complete! 🔬', 'success'); }, 2500);
  };

  if (phase === 'scanning') {
    return (
      <ScreenWrapper scrollable={false} padded>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.scanText, { color: colors.text }]}>Analyzing leaf...</Text>
          <Text style={[styles.scanSub, { color: colors.textSecondary }]}>AI is processing your image</Text>
        </View>
      </ScreenWrapper>
    );
  }

  if (phase === 'result') {
    const severityColor = result.severity === 'High' ? colors.error : result.severity === 'Medium' ? colors.warning : colors.success;
    return (
      <ScreenWrapper scrollable padded tabScreen>
        <Animated.View entering={FadeInDown.duration(500)}>
          <Text style={[styles.title, { color: colors.text }]}>Scan Results 🔬</Text>
          <View style={[styles.resultCard, { backgroundColor: colors.surface }, SHADOWS.md]}>
            <Text style={[styles.diseaseName, { color: colors.text }]}>{result.disease}</Text>
            <Text style={[styles.cropLabel, { color: colors.textSecondary }]}>Crop: {result.crop}</Text>
            <View style={styles.metricsRow}>
              <View style={[styles.metricBox, { backgroundColor: colors.primary + '15' }]}>
                <Text style={[styles.metricValue, { color: colors.primary }]}>{result.confidence}%</Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Confidence</Text>
              </View>
              <View style={[styles.metricBox, { backgroundColor: severityColor + '15' }]}>
                <Text style={[styles.metricValue, { color: severityColor }]}>{result.severity}</Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Severity</Text>
              </View>
            </View>
            <Text style={[styles.treatTitle, { color: colors.text }]}>Recommended Treatment</Text>
            <Text style={[styles.treatText, { color: colors.textSecondary }]}>{result.treatment}</Text>
          </View>
          <GradientButton title="Scan Another" onPress={() => setPhase('choose')} style={{ marginTop: 20 }} />
        </Animated.View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper scrollable padded tabScreen>
      <Animated.View entering={FadeInDown.duration(500)}>
        <Text style={[styles.title, { color: colors.text }]}>Disease Detection 🌿</Text>
        <Text style={[styles.sub, { color: colors.textSecondary }]}>Scan your crop leaves using AI</Text>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.optionsRow}>
        <TouchableOpacity onPress={startScan} style={[styles.optionCard, { backgroundColor: colors.surface }, SHADOWS.md]} activeOpacity={0.8}>
          <View style={[styles.optionIcon, { backgroundColor: colors.primary + '15' }]}><Camera size={28} color={colors.primary} /></View>
          <Text style={[styles.optionTitle, { color: colors.text }]}>Scan Leaf</Text>
          <Text style={[styles.optionDesc, { color: colors.textSecondary }]}>Use camera to capture</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={startScan} style={[styles.optionCard, { backgroundColor: colors.surface }, SHADOWS.md]} activeOpacity={0.8}>
          <View style={[styles.optionIcon, { backgroundColor: colors.secondary + '15' }]}><Upload size={28} color={colors.secondary} /></View>
          <Text style={[styles.optionTitle, { color: colors.text }]}>Upload Image</Text>
          <Text style={[styles.optionDesc, { color: colors.textSecondary }]}>Choose from gallery</Text>
        </TouchableOpacity>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(400).duration(500)}>
        <Text style={[styles.histTitle, { color: colors.text }]}>Scan History</Text>
        {DISEASE_SCAN_HISTORY.map((h) => (
          <TouchableOpacity key={h.id} onPress={() => { setResult(h); setPhase('result'); }} style={[styles.histCard, { backgroundColor: colors.surface }, SHADOWS.sm]}>
            <View style={[styles.histIcon, { backgroundColor: (h.severity === 'Low' ? colors.success : colors.warning) + '15' }]}>
              {h.severity === 'Low' ? <CheckCircle size={18} color={colors.success} /> : <AlertTriangle size={18} color={colors.warning} />}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.histName, { color: colors.text }]}>{h.disease}</Text>
              <Text style={[styles.histSub, { color: colors.textSecondary }]}>{h.crop} · {h.date}</Text>
            </View>
            <Text style={[styles.histConf, { color: colors.primary }]}>{h.confidence}%</Text>
          </TouchableOpacity>
        ))}
      </Animated.View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  scanText: { fontSize: 20, fontFamily: FONT.bold },
  scanSub: { fontSize: 13, fontFamily: FONT.regular },
  title: { fontSize: 22, fontFamily: FONT.bold, marginBottom: 4 },
  sub: { fontSize: 13, fontFamily: FONT.regular, marginBottom: 24 },
  optionsRow: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  optionCard: { flex: 1, borderRadius: RADIUS.xl, padding: 20, alignItems: 'center' },
  optionIcon: { width: 56, height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  optionTitle: { fontSize: 15, fontFamily: FONT.semibold, marginBottom: 4 },
  optionDesc: { fontSize: 11, fontFamily: FONT.regular, textAlign: 'center' },
  histTitle: { fontSize: 16, fontFamily: FONT.semibold, marginBottom: 12 },
  histCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: RADIUS.lg, marginBottom: 10 },
  histIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  histName: { fontSize: 14, fontFamily: FONT.medium },
  histSub: { fontSize: 11, fontFamily: FONT.regular, marginTop: 2 },
  histConf: { fontSize: 14, fontFamily: FONT.semibold },
  resultCard: { borderRadius: RADIUS.xl, padding: 20 },
  diseaseName: { fontSize: 22, fontFamily: FONT.bold, marginBottom: 4 },
  cropLabel: { fontSize: 13, fontFamily: FONT.regular, marginBottom: 16 },
  metricsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  metricBox: { flex: 1, borderRadius: RADIUS.lg, padding: 16, alignItems: 'center' },
  metricValue: { fontSize: 22, fontFamily: FONT.bold },
  metricLabel: { fontSize: 11, fontFamily: FONT.regular, marginTop: 4 },
  treatTitle: { fontSize: 15, fontFamily: FONT.semibold, marginBottom: 8 },
  treatText: { fontSize: 13, fontFamily: FONT.regular, lineHeight: 20 },
});
