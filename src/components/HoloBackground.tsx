import React, { useEffect, useMemo } from 'react';
import { View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

interface ParticleConfig {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

function Particle({ config }: { config: ParticleConfig }) {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withDelay(
      config.delay,
      withRepeat(withTiming(1, { duration: config.duration, easing: Easing.linear }), -1, false)
    );
  }, []);

  const style = useAnimatedStyle(() => {
    const translateY = height + 40 - t.value * (height + 80);
    const opacity = t.value < 0.1 ? t.value * 10 * config.opacity
      : t.value > 0.85 ? (1 - t.value) * 6.6 * config.opacity
      : config.opacity;
    return {
      transform: [{ translateY }, { translateX: config.x }],
      opacity,
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: config.size,
          height: config.size,
          borderRadius: config.size / 2,
          backgroundColor: '#4da6ff',
        },
        style,
      ]}
      pointerEvents="none"
    />
  );
}

export function HoloBackground({ children }: { children: React.ReactNode }) {
  const particles = useMemo<ParticleConfig[]>(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        id: i,
        x: Math.random() * width,
        size: 1.5 + Math.random() * 2.5,
        duration: 6000 + Math.random() * 6000,
        delay: Math.random() * 8000,
        opacity: 0.25 + Math.random() * 0.4,
      })),
    []
  );

  return (
    <View className="flex-1" style={{ backgroundColor: '#04060c' }}>
      <LinearGradient
        colors={['#0a1220', '#050810', '#02030a']}
        locations={[0, 0.5, 1]}
        style={{ position: 'absolute', width: '100%', height: '100%' }}
      />
      <View className="absolute inset-0 overflow-hidden" pointerEvents="none">
        {particles.map((p) => (
          <Particle key={p.id} config={p} />
        ))}
      </View>
      {children}
    </View>
  );
}