import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useStatsViewModel } from '../../stats/viewmodel/useStatsViewModel';
import { XpBar } from '../../leveling/view/XpBar';
import { useAuthStore } from '../../../store/authStore';

export function ProfileScreen() {
  const { profile, isLoading } = useStatsViewModel();
  const logout = useAuthStore((s) => s.logout);

  if (isLoading || !profile) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <XpBar profile={profile} />
      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Total XP</Text>
        <Text style={styles.infoValue}>{profile.totalXp}</Text>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Current Streak</Text>
        <Text style={styles.infoValue}>{(profile as any).currentStreak ?? 0} days</Text>
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d12', padding: 16, paddingTop: 60 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0d0d12' },
  title: { fontSize: 24, color: '#fff', fontWeight: 'bold', marginBottom: 16 },
  infoBox: {
    backgroundColor: '#1a1a24',
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoLabel: { color: '#999', fontSize: 14 },
  infoValue: { color: '#fff', fontSize: 14, fontWeight: '600' },
  logoutButton: {
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#ff5555',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  logoutText: { color: '#ff5555', fontWeight: '600' },
});