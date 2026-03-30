import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { FONT } from '../theme/tokens';

export const ChatScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  return (
    <ScreenWrapper scrollable padded>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <Text style={[{ fontSize: 22, fontFamily: FONT.bold, color: colors.text }]}>Chat 💬</Text>
      <Text style={[{ fontSize: 14, fontFamily: FONT.regular, color: colors.textSecondary, marginTop: 8 }]}>Chat feature coming soon. Use Message Preview to contact sellers.</Text>
    </ScreenWrapper>
  );
};
