import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useQuestBoardViewModel } from '../viewmodel/useQuestBoardViewModel';
import { useLevelViewModel } from '../../leveling/viewmodel/useLevelViewModel';
import { XpBar } from '../../leveling/view/XpBar';
import { LevelUpModal } from '../../leveling/view/LevelUpModal';
import { HoloBackground } from '../../../components/HoloBackground';

export function QuestBoardScreen() {
  const { quests, isLoading, completeQuest } = useQuestBoardViewModel();
  const { profile, isLoading: profileLoading, reload: reloadProfile } = useLevelViewModel();

  const [levelUpInfo, setLevelUpInfo] = useState<{ level: number; rank: string } | null>(null);

  const handleComplete = async (id: string) => {
    const result = await completeQuest(id);
    await reloadProfile();
    if (result.leveledUp) {
      setLevelUpInfo({ level: result.user.level, rank: result.user.rank });
    }
  };

  if (isLoading || profileLoading) {
    return (
      <HoloBackground>
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator color="#4da6ff" />
        </View>
      </HoloBackground>
    );
  }

  return (
    <HoloBackground>
      <View className="flex-1 px-4 pt-16">
        <Text className="text-white text-2xl font-bold mb-1">Today's Quests</Text>
        <Text className="text-gray-500 text-sm mb-5">
          {quests.filter((q) => q.status === 'COMPLETED').length}/{quests.length} completed
        </Text>

        {profile && <XpBar profile={profile} />}

        <FlatList
          data={quests}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const isDone = item.status === 'COMPLETED';
            return (
              <View
                className={`bg-card/60 rounded-2xl p-4 mb-3 border-l-4 ${
                  isDone ? 'border-l-success/60' : 'border-l-accent'
                }`}
              >
                <View className="flex-row justify-between items-start">
                  <View className="flex-1 pr-3">
                    <Text className="text-white text-lg font-semibold">{item.template.title}</Text>
                    <Text className="text-gray-400 text-sm mt-1">{item.template.description}</Text>
                  </View>
                  <View className="bg-accent/10 rounded-full px-3 py-1">
                    <Text className="text-accent text-xs font-bold">+{item.template.xpReward} XP</Text>
                  </View>
                </View>

                {isDone ? (
                  <View className="flex-row items-center mt-3">
                    <Text className="text-success font-semibold text-sm">✓ Completed</Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    className="bg-accent rounded-xl py-3 mt-3 items-center active:opacity-80"
                    onPress={() => handleComplete(item.id)}
                  >
                    <Text className="text-white font-bold text-sm">Complete Quest</Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          }}
        />

        {levelUpInfo && (
          <LevelUpModal
            visible={!!levelUpInfo}
            level={levelUpInfo.level}
            rank={levelUpInfo.rank}
            onClose={() => setLevelUpInfo(null)}
          />
        )}
      </View>
    </HoloBackground>
  );
}