import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SurveyProgress } from '../../../components/SurveyProgress';
import { SelectChip } from '../../../components/SelectChip';
import { useOnboardingStore } from '../../../store/onboardingStore';
import { HoloBackground } from '../../../components/HoloBackground';
import { FadeSlideIn } from '../../../components/FadeSlideIn';

const HABITS = ['Drink more water', 'Sleep better', 'Eat more protein', 'Stretch daily', 'Reduce junk food', 'Track calories'];

export function SurveyHabitsScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { habits, toggleArrayField } = useOnboardingStore();

  return (
    <HoloBackground>
      <View className="flex-1 px-6 pt-16">
        <TouchableOpacity onPress={onBack} className="mb-6">
          <Text className="text-accent text-sm">← Back</Text>
        </TouchableOpacity>
        <SurveyProgress step={3} total={6} />
        <FadeSlideIn delay={0}>
          <Text className="text-white text-2xl font-bold mb-2">Healthy habits you want to build?</Text>
          <Text className="text-gray-500 text-sm mb-8">Select all that apply.</Text>
          <View className="flex-row flex-wrap">
            {HABITS.map((h) => (
              <SelectChip key={h} label={h} selected={habits.includes(h)} onPress={() => toggleArrayField('habits', h)} />
            ))}
          </View>
        </FadeSlideIn>
        <TouchableOpacity className="bg-accent rounded-xl py-4 items-center mt-auto mb-10" onPress={onNext}>
          <Text className="text-white font-bold text-sm">CONTINUE</Text>
        </TouchableOpacity>
      </View>
    </HoloBackground>
  );
}