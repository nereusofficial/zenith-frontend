import React from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SurveyProgress } from '../../../components/SurveyProgress';
import { useOnboardingStore } from '../../../store/onboardingStore';
import { HoloBackground } from '../../../components/HoloBackground';
import { FadeSlideIn } from '../../../components/FadeSlideIn';

export function SurveyNameScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { preferredName, setField } = useOnboardingStore();

  return (
    <HoloBackground>
      <KeyboardAvoidingView className="flex-1 px-6 pt-16" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <TouchableOpacity onPress={onBack} className="mb-6">
          <Text className="text-accent text-sm">← Back</Text>
        </TouchableOpacity>
        <SurveyProgress step={1} total={6} />
        <FadeSlideIn delay={0}>
          <Text className="text-white text-2xl font-bold mb-2">What should we call you?</Text>
          <Text className="text-gray-500 text-sm mb-8">This is how you'll appear as a Hunter.</Text>
          <TextInput
            className="border border-border rounded-lg px-4 py-3 text-white bg-card/60"
            placeholder="Your preferred name"
            placeholderTextColor="#555"
            value={preferredName}
            onChangeText={(v) => setField('preferredName', v)}
          />
        </FadeSlideIn>
        <TouchableOpacity
          className={`rounded-xl py-4 items-center mt-auto mb-10 ${preferredName ? 'bg-accent' : 'bg-border'}`}
          onPress={onNext}
          disabled={!preferredName}
        >
          <Text className="text-white font-bold text-sm">CONTINUE</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </HoloBackground>
  );
}