import React from 'react';
import { View } from 'react-native';

export function SurveyProgress({ step, total }: { step: number; total: number }) {
  return (
    <View className="flex-row gap-1.5 mb-8">
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} className={`flex-1 h-1 rounded-full ${i < step ? 'bg-accent' : 'bg-border'}`} />
      ))}
    </View>
  );
}