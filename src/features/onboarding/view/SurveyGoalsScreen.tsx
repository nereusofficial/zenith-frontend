import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SurveyProgress } from '../../../components/SurveyProgress';
import { SelectChip } from '../../../components/SelectChip';
import { useOnboardingStore } from '../../../store/onboardingStore';
import { HoloBackground } from '../../../components/HoloBackground';
import { FadeSlideIn } from '../../../components/FadeSlideIn';

const GOALS = ['Lose weight', 'Build muscle', 'Improve stamina', 'Build consistency', 'Feel more energetic', 'Get stronger'];

export function SurveyGoalsScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { goals, toggleArrayField } = useOnboardingStore();

  return (
    <HoloBackground>
      <View className="flex-1 px-6 pt-16">
        <TouchableOpacity onPress={onBack} className="mb-6">
          <Text className="text-accent text-sm">← Back</Text>
        </TouchableOpacity>
        <SurveyProgress step={2} total={6} />
        <FadeSlideIn delay={0}>
          <Text className="text-white text-2xl font-bold mb-2">What are your goals?</Text>
          <Text className="text-gray-500 text-sm mb-8">Select all that apply.</Text>
          <View className="flex-row flex-wrap">
            {GOALS.map((g) => (
              <SelectChip key={g} label={g} selected={goals.includes(g)} onPress={() => toggleArrayField('goals', g)} />
            ))}
          </View>
        </FadeSlideIn>
        <TouchableOpacity
          className={`rounded-xl py-4 items-center mt-auto mb-10 ${goals.length ? 'bg-accent' : 'bg-border'}`}
          onPress={onNext}
          disabled={!goals.length}
        >
          <Text className="text-white font-bold text-sm">CONTINUE</Text>
        </TouchableOpacity>
      </View>
    </HoloBackground>
  );
}