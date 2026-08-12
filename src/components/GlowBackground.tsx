import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';

function GlowOrb({ size, color, style, duration }: { size: number; color: string; style: any; duration: number }) {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withRepeat(
      withSequence(
        withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 0.12 + t.value * 0.1,
    transform: [{ translateY: t.value * -20 }, { translateX: t.value * 15 }],
  }));

  return (
    <Animated.View
      style={[
        { position: 'absolute', width: size, height: size, borderRadius: size / 2 },
        style,
        animatedStyle,
      ]}
    >
      <LinearGradient
        colors={[color, 'transparent']}
        style={{ width: '100%', height: '100%', borderRadius: size / 2 }}
      />
    </Animated.View>
  );
}

export function GlowBackground({ children }: { children: React.ReactNode }) {
  return (
    <View className="flex-1 bg-bg">
      <View className="absolute inset-0 overflow-hidden">
        <GlowOrb size={300} color="#4da6ff" style={{ top: -80, left: -60 }} duration={4000} />
        <GlowOrb size={260} color="#7c4dff" style={{ bottom: 40, right: -80 }} duration={5000} />
      </View>
      {children}
    </View>
  );
}