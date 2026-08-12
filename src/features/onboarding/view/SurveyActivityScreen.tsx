import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SurveyProgress } from '../../../components/SurveyProgress';
import { SelectChip } from '../../../components/SelectChip';
import { useOnboardingStore } from '../../../store/onboardingStore';
import { HoloBackground } from '../../../components/HoloBackground';
import { FadeSlideIn } from '../../../components/FadeSlideIn';

const ACTIVITIES = ['Gym workouts', 'Home workouts', 'Both', 'Just getting started'];

export function SurveyActivityScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { activityType, setField } = useOnboardingStore();

  return (
    <HoloBackground>
      <View className="flex-1 px-6 pt-16">
        <TouchableOpacity onPress={onBack} className="mb-6">
          <Text className="text-accent text-sm">← Back</Text>
        </TouchableOpacity>
        <SurveyProgress step={5} total={6} />
        <FadeSlideIn delay={0}>
          <Text className="text-white text-2xl font-bold mb-2">How do you train?</Text>
          <Text className="text-gray-500 text-sm mb-8">Pick what fits best.</Text>
          <View className="flex-row flex-wrap">
            {ACTIVITIES.map((a) => (
              <SelectChip key={a} label={a} selected={activityType === a} onPress={() => setField('activityType', a)} />
            ))}
          </View>
        </FadeSlideIn>
        <TouchableOpacity
          className={`rounded-xl py-4 items-center mt-auto mb-10 ${activityType ? 'bg-accent' : 'bg-border'}`}
          onPress={onNext}
          disabled={!activityType}
        >
          <Text className="text-white font-bold text-sm">CONTINUE</Text>
        </TouchableOpacity>
      </View>
    </HoloBackground>
  );
}