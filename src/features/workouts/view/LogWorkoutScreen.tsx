import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLogWorkoutViewModel } from '../viewmodel/useLogWorkoutViewModel';
import { LevelUpModal } from '../../leveling/view/LevelUpModal';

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
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>Log Workout</Text>
        </View>

        <Text style={styles.label}>Category</Text>
        <View style={styles.categoryRow}>
          {categories.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.categoryChip, category === c && styles.categoryChipActive]}
              onPress={() => setCategory(c)}
            >
              <Text style={[styles.categoryText, category === c && styles.categoryTextActive]}>
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Duration (minutes)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 20"
          placeholderTextColor="#666"
          keyboardType="numeric"
          value={durationMinutes}
          onChangeText={setDurationMinutes}
        />

        <Text style={styles.label}>Reps</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 40"
          placeholderTextColor="#666"
          keyboardType="numeric"
          value={reps}
          onChangeText={setReps}
        />

        <Text style={styles.label}>Sets</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 3"
          placeholderTextColor="#666"
          keyboardType="numeric"
          value={sets}
          onChangeText={setSets}
        />

        {error && <Text style={styles.error}>{error}</Text>}
        {lastXpGained !== null && !error && (
          <Text style={styles.success}>+{lastXpGained} XP gained!</Text>
        )}

        <TouchableOpacity style={styles.button} onPress={handleLog} disabled={isLoading}>
          <Text style={styles.buttonText}>{isLoading ? 'Logging...' : 'Log Workout'}</Text>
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
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#0d0d12' },
  container: { padding: 16, paddingTop: 60 },
  header: { marginBottom: 24 },
  back: { color: '#4da6ff', fontSize: 14, marginBottom: 12 },
  title: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
  label: { color: '#999', fontSize: 13, marginBottom: 8, marginTop: 16, textTransform: 'uppercase' },
  categoryRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  categoryChip: {
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  categoryChipActive: { backgroundColor: '#4da6ff', borderColor: '#4da6ff' },
  categoryText: { color: '#999', fontSize: 13 },
  categoryTextActive: { color: '#fff', fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
  },
  error: { color: '#ff5555', marginTop: 16, textAlign: 'center' },
  success: { color: '#4dff88', marginTop: 16, textAlign: 'center', fontWeight: '600' },
  button: {
    backgroundColor: '#4da6ff',
    borderRadius: 8,
    padding: 14,
    marginTop: 24,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 15 },
});