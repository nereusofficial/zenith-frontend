import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { useStatsViewModel } from '../viewmodel/useStatsViewModel';
import { XpBar } from '../../leveling/view/XpBar';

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
      <View style={styles.center}>
        <ActivityIndicator color="#fff" />
      </View>
    );
  }

  const maxStat = Math.max(...Object.values(profile.stats), 1);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, paddingTop: 60 }}>
      <Text style={styles.title}>Stats</Text>
      <XpBar profile={profile} />

      <Text style={styles.sectionLabel}>Attributes</Text>
      {Object.entries(profile.stats).map(([key, value]) => {
        if (key === 'id' || key === 'userId' || key === 'updatedAt') return null;
        const numValue = value as number;
        return (
          <View key={key} style={styles.statRow}>
            <Text style={styles.statLabel}>{STAT_LABELS[key] ?? key}</Text>
            <View style={styles.statBarBackground}>
              <View
                style={[styles.statBarFill, { width: `${(numValue / maxStat) * 100 || 4}%` }]}
              />
            </View>
            <Text style={styles.statValue}>{numValue}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d12' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0d0d12' },
  title: { fontSize: 24, color: '#fff', fontWeight: 'bold', marginBottom: 16 },
  sectionLabel: { color: '#999', fontSize: 13, textTransform: 'uppercase', marginBottom: 12, marginTop: 8 },
  statRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  statLabel: { color: '#fff', fontSize: 14, width: 90 },
  statBarBackground: { flex: 1, height: 8, backgroundColor: '#1a1a24', borderRadius: 4, overflow: 'hidden', marginHorizontal: 10 },
  statBarFill: { height: '100%', backgroundColor: '#4da6ff', borderRadius: 4 },
  statValue: { color: '#999', fontSize: 13, width: 24, textAlign: 'right' },
});