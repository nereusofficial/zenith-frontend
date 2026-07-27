import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useQuestBoardViewModel } from '../viewmodel/useQuestBoardViewModel';
import { useLevelViewModel } from '../../leveling/viewmodel/useLevelViewModel';
import { XpBar } from '../../leveling/view/XpBar';
import { LevelUpModal } from '../../leveling/view/LevelUpModal';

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
      <View style={styles.center}>
        <ActivityIndicator color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Quests</Text>

      {profile && <XpBar profile={profile} />}

      <FlatList
        data={quests}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.questTitle}>{item.template.title}</Text>
            <Text style={styles.questDesc}>{item.template.description}</Text>
            <Text style={styles.xp}>+{item.template.xpReward} XP</Text>
            {item.status === 'PENDING' ? (
              <TouchableOpacity style={styles.button} onPress={() => handleComplete(item.id)}>
                <Text style={styles.buttonText}>Complete</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.completed}>✓ Completed</Text>
            )}
          </View>
        )}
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
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d12', padding: 16, paddingTop: 60 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0d0d12' },
  title: { fontSize: 24, color: '#fff', fontWeight: 'bold', marginBottom: 16 },
  card: { backgroundColor: '#1a1a24', borderRadius: 12, padding: 16, marginBottom: 12 },
  questTitle: { color: '#fff', fontSize: 18, fontWeight: '600' },
  questDesc: { color: '#999', fontSize: 14, marginTop: 4 },
  xp: { color: '#4da6ff', fontSize: 14, marginTop: 8, fontWeight: '600' },
  button: { backgroundColor: '#4da6ff', borderRadius: 8, padding: 10, marginTop: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
  completed: { color: '#4dff88', marginTop: 12, fontWeight: '600' },
});