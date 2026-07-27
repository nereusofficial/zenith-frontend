import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, TouchableOpacity, Animated, StyleSheet } from 'react-native';

const RANK_COLORS: Record<string, string> = {
  E: '#8a8a8a',
  D: '#4da6ff',
  C: '#4dff88',
  B: '#ffd24d',
  A: '#ff8c4d',
  S: '#ff4d6a',
};

interface Props {
  visible: boolean;
  level: number;
  rank: string;
  onClose: () => void;
}

export function LevelUpModal({ visible, level, rank, onClose }: Props) {
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      scale.setValue(0.5);
      opacity.setValue(0);
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, friction: 5, tension: 60, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    }
  }, [visible]);

  const rankColor = RANK_COLORS[rank] ?? '#4da6ff';

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Animated.View style={[styles.card, { transform: [{ scale }], opacity, borderColor: rankColor }]}>
          <Text style={[styles.levelUpText, { color: rankColor }]}>LEVEL UP</Text>
          <Text style={styles.levelNumber}>{level}</Text>
          <View style={[styles.rankBadge, { borderColor: rankColor }]}>
            <Text style={[styles.rankText, { color: rankColor }]}>Rank {rank}</Text>
          </View>
          <TouchableOpacity style={[styles.button, { backgroundColor: rankColor }]} onPress={onClose}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: 280,
    backgroundColor: '#141420',
    borderRadius: 20,
    borderWidth: 2,
    padding: 32,
    alignItems: 'center',
  },
  levelUpText: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 4,
    marginBottom: 8,
  },
  levelNumber: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  rankBadge: {
    borderWidth: 2,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 24,
  },
  rankText: {
    fontSize: 16,
    fontWeight: '700',
  },
  button: {
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
  buttonText: {
    color: '#0d0d12',
    fontWeight: '700',
    fontSize: 15,
  },
});