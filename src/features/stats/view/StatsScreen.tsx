import React from 'react';
import { View, Text, ActivityIndicator, ScrollView } from 'react-native';
import { useStatsViewModel } from '../viewmodel/useStatsViewModel';
import { XpBar } from '../../leveling/view/XpBar';
import { HoloBackground } from '../../../components/HoloBackground';

const STAT_LABELS: Record<string, string> = {
  strength: 'Strength',
  stamina: 'Stamina',
  endurance: 'Endurance',
  vitality: 'Vitality',
  agility: 'Agility',
};

export function StatsScreen() {
  const { profile, isLoading } = useStatsViewModel();

  if (isLoading || !profile) {
    return (
      <HoloBackground>
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator color="#4da6ff" />
        </View>
      </HoloBackground>
    );
  }

  const maxStat = Math.max(...Object.values(profile.stats), 1);

  return (
    <HoloBackground>
      <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 60 }}>
        <Text className="text-white text-2xl font-bold mb-4">Stats</Text>
        <XpBar profile={profile} />

        <Text className="text-gray-500 text-xs uppercase mb-3 mt-2">Attributes</Text>
        {Object.entries(profile.stats).map(([key, value]) => {
          if (key === 'id' || key === 'userId' || key === 'updatedAt') return null;
          const numValue = value as number;
          return (
            <View key={key} className="flex-row items-center mb-3.5">
              <Text className="text-white text-sm w-24">{STAT_LABELS[key] ?? key}</Text>
              <View className="flex-1 h-2 bg-card/60 rounded-full overflow-hidden mx-2.5">
                <View
                  className="h-full bg-accent rounded-full"
                  style={{ width: `${(numValue / maxStat) * 100 || 4}%` }}
                />
              </View>
              <Text className="text-gray-500 text-xs w-6 text-right">{numValue}</Text>
            </View>
          );
        })}
      </ScrollView>
    </HoloBackground>
  );
}