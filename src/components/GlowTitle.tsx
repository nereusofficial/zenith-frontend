import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

export function GlowTitle({ children }: { children: string }) {
  const glow = useSharedValue(0.5);

  useEffect(() => {
    glow.value = withRepeat(
      withSequence(withTiming(1, { duration: 1500 }), withTiming(0.5, { duration: 1500 })),
      -1,
      true
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: glow.value,
    textShadowColor: '#4da6ff',
    textShadowRadius: 12 * glow.value,
    textShadowOffset: { width: 0, height: 0 },
  }));

  return (
    <Animated.Text style={style} className="text-accent text-4xl font-bold text-center tracking-widest">
      {children}
    </Animated.Text>
  );
}