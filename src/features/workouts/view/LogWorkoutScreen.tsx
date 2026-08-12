import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLogWorkoutViewModel } from '../viewmodel/useLogWorkoutViewModel';
import { LevelUpModal } from '../../leveling/view/LevelUpModal';
import { HoloBackground } from '../../../components/HoloBackground';

export function LogWorkoutScreen() {
  const {
    categories,
    category,
    setCategory,
    durationMinutes,
    setDurationMinutes,
    reps,
    setReps,
    sets,
    setSets,
    isLoading,
    error,
    logWorkout,
  } = useLogWorkoutViewModel();

  const [levelUpInfo, setLevelUpInfo] = useState<{ level: number; rank: string } | null>(null);
  const [lastXpGained, setLastXpGained] = useState<number | null>(null);

  const handleLog = async () => {
    const result = await logWorkout();
    if (!result) return;
    setLastXpGained(result.xpGained);
    if (result.leveledUp) {
      setLevelUpInfo({ level: result.user.level, rank: result.user.rank });
    }
  };

  return (
    <HoloBackground>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 60 }}>
          <Text className="text-white text-2xl font-bold mb-6">Log Workout</Text>

          <Text className="text-gray-500 text-xs mb-2 mt-4 uppercase">Category</Text>
          <View className="flex-row flex-wrap">
            {categories.map((c) => (
              <TouchableOpacity
                key={c}
                className={`border rounded-full px-3.5 py-2 mr-2 mb-2 ${
                  category === c ? 'bg-accent border-accent' : 'border-border'
                }`}
                onPress={() => setCategory(c)}
              >
                <Text className={`text-sm ${category === c ? 'text-white font-semibold' : 'text-gray-400'}`}>
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text className="text-gray-500 text-xs mb-2 mt-4 uppercase">Duration (minutes)</Text>
          <TextInput
            className="border border-border rounded-lg p-3 text-white bg-card/60"
            placeholder="e.g. 20"
            placeholderTextColor="#666"
            keyboardType="numeric"
            value={durationMinutes}
            onChangeText={setDurationMinutes}
          />

          <Text className="text-gray-500 text-xs mb-2 mt-4 uppercase">Reps</Text>
          <TextInput
            className="border border-border rounded-lg p-3 text-white bg-card/60"
            placeholder="e.g. 40"
            placeholderTextColor="#666"
            keyboardType="numeric"
            value={reps}
            onChangeText={setReps}
          />

          <Text className="text-gray-500 text-xs mb-2 mt-4 uppercase">Sets</Text>
          <TextInput
            className="border border-border rounded-lg p-3 text-white bg-card/60"
            placeholder="e.g. 3"
            placeholderTextColor="#666"
            keyboardType="numeric"
            value={sets}
            onChangeText={setSets}
          />

          {error && <Text className="text-danger text-center mt-4">{error}</Text>}
          {lastXpGained !== null && !error && (
            <Text className="text-success text-center mt-4 font-semibold">+{lastXpGained} XP gained!</Text>
          )}

          <TouchableOpacity
            className="bg-accent rounded-lg py-3.5 mt-6 items-center active:opacity-80"
            onPress={handleLog}
            disabled={isLoading}
          >
            <Text className="text-white font-semibold text-sm">{isLoading ? 'Logging...' : 'Log Workout'}</Text>
          </TouchableOpacity>
        </ScrollView>

        {levelUpInfo && (
          <LevelUpModal
            visible={!!levelUpInfo}
            level={levelUpInfo.level}
            rank={levelUpInfo.rank}
            onClose={() => setLevelUpInfo(null)}
          />
        )}
      </KeyboardAvoidingView>
    </HoloBackground>
  );
}