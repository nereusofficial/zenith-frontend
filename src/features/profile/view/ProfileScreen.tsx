import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useStatsViewModel } from '../../stats/viewmodel/useStatsViewModel';
import { XpBar } from '../../leveling/view/XpBar';
import { useAuthStore } from '../../../store/authStore';
import { HoloBackground } from '../../../components/HoloBackground';

export function ProfileScreen() {
  const { profile, isLoading } = useStatsViewModel();
  const logout = useAuthStore((s) => s.logout);

  if (isLoading || !profile) {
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
        <Text className="text-white text-2xl font-bold mb-4">Profile</Text>
        <XpBar profile={profile} />
        <View className="bg-card/60 rounded-lg p-3.5 flex-row justify-between mb-2.5">
          <Text className="text-gray-400 text-sm">Total XP</Text>
          <Text className="text-white text-sm font-semibold">{profile.totalXp}</Text>
        </View>
        <View className="bg-card/60 rounded-lg p-3.5 flex-row justify-between mb-2.5">
          <Text className="text-gray-400 text-sm">Current Streak</Text>
          <Text className="text-white text-sm font-semibold">{(profile as any).currentStreak ?? 0} days</Text>
        </View>
        <TouchableOpacity
          className="mt-6 border border-danger rounded-lg p-3 items-center"
          onPress={logout}
        >
          <Text className="text-danger font-semibold">Logout</Text>
        </TouchableOpacity>
      </View>
    </HoloBackground>
  );
}