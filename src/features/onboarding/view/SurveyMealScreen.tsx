import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SurveyProgress } from '../../../components/SurveyProgress';
import { SelectChip } from '../../../components/SelectChip';
import { useOnboardingStore } from '../../../store/onboardingStore';
import { HoloBackground } from '../../../components/HoloBackground';
import { FadeSlideIn } from '../../../components/FadeSlideIn';

const FREQUENCIES = ['Rarely', 'Once a week', 'A few times a week', 'Every day'];

export function SurveyMealScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { mealPrepFrequency, wantsMealPlan, setField } = useOnboardingStore();

  return (
    <HoloBackground>
      <View className="flex-1 px-6 pt-16">
        <TouchableOpacity onPress={onBack} className="mb-6">
          <Text className="text-accent text-sm">← Back</Text>
        </TouchableOpacity>
        <SurveyProgress step={4} total={6} />
        <FadeSlideIn delay={0}>
          <Text className="text-white text-2xl font-bold mb-2">How often do you prep meals?</Text>
          <View className="flex-row flex-wrap mb-8">
            {FREQUENCIES.map((f) => (
              <SelectChip
                key={f}
                label={f}
                selected={mealPrepFrequency === f}
                onPress={() => setField('mealPrepFrequency', f)}
              />
            ))}
          </View>

          <Text className="text-white text-lg font-semibold mb-3">Want Zenith to plan your meals?</Text>
          <View className="flex-row gap-3 mb-8">
            <TouchableOpacity
              className={`flex-1 border rounded-lg py-3 items-center ${
                wantsMealPlan === true ? 'bg-accent border-accent' : 'border-border bg-card/60'
              }`}
              onPress={() => setField('wantsMealPlan', true)}
            >
              <Text className={wantsMealPlan === true ? 'text-white font-semibold' : 'text-gray-400'}>Yes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`flex-1 border rounded-lg py-3 items-center ${
                wantsMealPlan === false ? 'bg-accent border-accent' : 'border-border bg-card/60'
              }`}
              onPress={() => setField('wantsMealPlan', false)}
            >
              <Text className={wantsMealPlan === false ? 'text-white font-semibold' : 'text-gray-400'}>No thanks</Text>
            </TouchableOpacity>
          </View>
        </FadeSlideIn>
        <TouchableOpacity
          className={`rounded-xl py-4 items-center mt-auto mb-10 ${
            mealPrepFrequency && wantsMealPlan !== null ? 'bg-accent' : 'bg-border'
          }`}
          onPress={onNext}
          disabled={!mealPrepFrequency || wantsMealPlan === null}
        >
          <Text className="text-white font-bold text-sm">CONTINUE</Text>
        </TouchableOpacity>
      </View>
    </HoloBackground>
  );
}