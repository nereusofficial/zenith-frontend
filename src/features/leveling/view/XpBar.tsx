import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { ProfileSummary } from '../model/levelingApi';

const RANK_COLORS: Record<string, [string, string]> = {
  E: ['#8a8a8a', '#5c5c5c'],
  D: ['#4da6ff', '#2f6fb3'],
  C: ['#4dff88', '#2fb35f'],
  B: ['#ffd24d', '#cc9f2f'],
  A: ['#ff8c4d', '#cc5f2f'],
  S: ['#ff4d6a', '#cc2f47'],
};

export function XpBar({ profile }: { profile: ProfileSummary }) {
  const progress = useSharedValue(0);
  const [start, end] = RANK_COLORS[profile.rank] ?? RANK_COLORS.E;

  useEffect(() => {
    progress.value = withTiming(Math.min(profile.xpProgressPercent, 100), {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [profile.xpProgressPercent]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  return (
    <View className="bg-card rounded-2xl p-4 mb-4 border border-border/50">
      <View className="flex-row items-center mb-3">
        <LinearGradient
          colors={[start, end]}
          className="w-12 h-12 rounded-full items-center justify-center mr-3"
        >
          <Text className="text-white font-bold text-lg">{profile.rank}</Text>
        </LinearGradient>
        <View className="flex-1">
          <Text className="text-white font-semibold text-base">{profile.username}</Text>
          <Text className="text-gray-400 text-xs">Level {profile.level}</Text>
        </View>
        <View className="items-end">
          <Text className="text-gray-500 text-[11px]">
            {profile.currentXp} / {profile.xpForNextLevel}
          </Text>
          <Text className="text-gray-500 text-[11px]">XP</Text>
        </View>
      </View>

      <View className="h-2.5 bg-bg rounded-full overflow-hidden">
        <Animated.View style={animatedStyle} className="h-full rounded-full overflow-hidden">
          <LinearGradient
            colors={[start, end]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="w-full h-full"
          />
        </Animated.View>
      </View>
    </View>
  );
}