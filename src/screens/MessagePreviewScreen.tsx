import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { GradientButton } from '../components/GradientButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, RADIUS } from '../theme/tokens';

export const MessagePreviewScreen = ({ route, navigation }: any) => {
  const { colors } = useTheme();
  const { showToast } = useAppToast();
  const { cropName, price, unit } = route.params || {};
  const [msg, setMsg] = useState(`Hello, I am interested in your ${cropName || 'crop'} listed at ${price || ''} ${unit || 'RWF/kg'}. Is it still available? I would like to discuss quantity and delivery options.`);
  const [loading, setLoading] = useState(false);

  const handleSend = () => { setLoading(true); setTimeout(() => { setLoading(false); showToast('Message sent! 📨', 'success'); navigation.goBack(); }, 1200); };

  return (
    <ScreenWrapper scrollable padded>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <Text style={[{ fontSize: 22, fontFamily: FONT.bold, color: colors.text, marginBottom: 16 }]}>Send Message 💬</Text>
      <TextInput multiline numberOfLines={6} style={[{ backgroundColor: colors.surfaceVariant, borderColor: colors.border, color: colors.text, fontFamily: FONT.regular, borderRadius: 16, padding: 16, borderWidth: 1, fontSize: 14, textAlignVertical: 'top', minHeight: 150 }]} value={msg} onChangeText={setMsg} />
      <GradientButton title="Send Message" onPress={handleSend} loading={loading} style={{ marginTop: 20 }} />
    </ScreenWrapper>
  );
};
