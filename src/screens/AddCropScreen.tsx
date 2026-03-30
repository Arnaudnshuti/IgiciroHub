import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ArrowLeft } from 'lucide-react-native';
import { GradientButton } from '../components/GradientButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, RADIUS } from '../theme/tokens';

export const AddCropScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const { showToast } = useAppToast();
  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePost = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); showToast('Crop posted successfully! 🌾', 'success'); navigation.goBack(); }, 1200);
  };

  const Field = ({ placeholder, value, onChangeText, ...props }: any) => (
    <TextInput style={[s.input, { backgroundColor: colors.surfaceVariant, borderColor: colors.border, color: colors.text, fontFamily: FONT.regular }]} placeholder={placeholder} placeholderTextColor={colors.textMuted} value={value} onChangeText={onChangeText} {...props} />
  );

  return (
    <ScreenWrapper scrollable padded>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <Animated.View entering={FadeInDown.duration(500)}>
        <Text style={[s.title, { color: colors.text }]}>Add New Crop 🌱</Text>
        <View style={{ gap: 12, marginTop: 20 }}>
          <Field placeholder="Crop Name" value={name} onChangeText={setName} />
          <Field placeholder="Quantity (e.g. 500 kg)" value={qty} onChangeText={setQty} />
          <Field placeholder="Price per kg (RWF)" value={price} onChangeText={setPrice} keyboardType="numeric" />
        </View>
        <GradientButton title="Post Crop" onPress={handlePost} loading={loading} style={{ marginTop: 24 }} />
      </Animated.View>
    </ScreenWrapper>
  );
};

const s = StyleSheet.create({
  title: { fontSize: 22, fontFamily: FONT.bold },
  input: { borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, borderWidth: 1, fontSize: 14 },
});
