import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import { ArrowLeft, Mic, Volume2 } from 'lucide-react-native';
import * as Speech from 'expo-speech';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../theme/ThemeContext';
import { useAppToast } from '../hooks/useAppToast';
import { FONT, RADIUS, SHADOWS } from '../theme/tokens';

const LANGUAGES = ['Kinyarwanda', 'English', 'French', 'Swahili'];

export const VoiceAssistantScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const { showToast } = useAppToast();
  const [lang, setLang] = useState('English');
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [listening, setListening] = useState(false);
  const scale = useSharedValue(1);
  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handleMic = () => {
    setListening(true);
    scale.value = withRepeat(withTiming(1.3, { duration: 600 }), -1, true);
    setTimeout(() => {
      scale.value = withTiming(1, { duration: 300 });
      setListening(false);
      setQuery('What is the current price of potatoes?');
      setResponse('The current price of potatoes in Musanze market is 350 RWF per kilogram. Prices have increased by 5.2% this week.');
      showToast('Query processed! 🎤', 'success');
    }, 2500);
  };

  const handlePlay = () => { Speech.speak(response, { language: lang === 'Kinyarwanda' ? 'rw' : lang === 'French' ? 'fr' : 'en' }); showToast('Playing audio...', 'info'); };

  return (
    <ScreenWrapper scrollable padded tabScreen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8, marginBottom: 16 }}><ArrowLeft size={22} color={colors.text} /></TouchableOpacity>
      <Text style={[{ fontSize: 22, fontFamily: FONT.bold, color: colors.text, marginBottom: 4 }]}>Voice Assistant 🎤</Text>
      <Text style={[{ fontSize: 13, fontFamily: FONT.regular, color: colors.textSecondary, marginBottom: 20 }]}>Ask about crop prices in your language</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {LANGUAGES.map((l) => (
          <TouchableOpacity key={l} onPress={() => setLang(l)} style={[{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, backgroundColor: lang === l ? colors.primary : colors.surfaceVariant }]}>
            <Text style={[{ fontSize: 13, fontFamily: FONT.medium, color: lang === l ? '#FFFFFF' : colors.textSecondary }]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ alignItems: 'center', marginVertical: 32 }}>
        <Animated.View style={pulseStyle}>
          <TouchableOpacity onPress={handleMic} style={[{ width: 80, height: 80, borderRadius: 40, backgroundColor: listening ? colors.error : colors.primary, alignItems: 'center', justifyContent: 'center' }, SHADOWS.lg]}>
            <Mic size={32} color="#FFFFFF" />
          </TouchableOpacity>
        </Animated.View>
        <Text style={[{ fontSize: 13, fontFamily: FONT.regular, color: colors.textSecondary, marginTop: 12 }]}>{listening ? 'Listening...' : 'Tap to speak'}</Text>
      </View>
      {query ? (
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={[{ backgroundColor: colors.surfaceVariant, borderRadius: 16, padding: 16, marginBottom: 12 }]}><Text style={[{ fontSize: 14, fontFamily: FONT.medium, color: colors.text }]}>You: {query}</Text></View>
          <View style={[{ backgroundColor: colors.primary + '10', borderRadius: 16, padding: 16 }]}>
            <Text style={[{ fontSize: 14, fontFamily: FONT.medium, color: colors.text }]}>AI: {response}</Text>
            <TouchableOpacity onPress={handlePlay} style={[{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10, backgroundColor: colors.primary, alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 }]}>
              <Volume2 size={16} color="#FFFFFF" /><Text style={[{ fontSize: 13, fontFamily: FONT.medium, color: '#FFFFFF' }]}>Play audio</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      ) : null}
    </ScreenWrapper>
  );
};
