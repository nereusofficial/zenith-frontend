import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProfileSummary } from '../model/levelingApi';

const RANK_COLORS: Record<string, string> = {
  E: '#8a8a8a',
  D: '#4da6ff',
  C: '#4dff88',
  B: '#ffd24d',
  A: '#ff8c4d',
  S: '#ff4d6a',
};

export function XpBar({ profile }: { profile: ProfileSummary }) {
  const rankColor = RANK_COLORS[profile.rank] ?? '#4da6ff';

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={[styles.rankBadge, { borderColor: rankColor }]}>
          <Text style={[styles.rankText, { color: rankColor }]}>{profile.rank}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.username}>{profile.username}</Text>
          <Text style={styles.levelText}>Level {profile.level}</Text>
        </View>
      </View>

      <View style={styles.barBackground}>
        <View
          style={[
            styles.barFill,
            { width: `${Math.min(profile.xpProgressPercent, 100)}%`, backgroundColor: rankColor },
          ]}
        />
      </View>
      <Text style={styles.xpText}>
        {profile.currentXp} / {profile.xpForNextLevel} XP
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#1a1a24', borderRadius: 12, padding: 16, marginBottom: 16 },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  rankBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: { fontSize: 18, fontWeight: 'bold' },
  info: { flex: 1 },
  username: { color: '#fff', fontSize: 16, fontWeight: '600' },
  levelText: { color: '#999', fontSize: 13 },
  barBackground: { height: 10, backgroundColor: '#0d0d12', borderRadius: 5, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 5 },
  xpText: { color: '#999', fontSize: 12, marginTop: 6, textAlign: 'right' },
});