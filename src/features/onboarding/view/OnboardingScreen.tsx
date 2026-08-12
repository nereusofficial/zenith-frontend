import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { HoloBackground } from '../../../components/HoloBackground';

const { width } = Dimensions.get('window');

const SLIDES = [
  { emoji: '⚔️', title: 'Turn Fitness Into a Quest', desc: 'Complete daily quests, earn XP, and level up your real-life stats.' },
  { emoji: '📈', title: 'Track Everything', desc: 'Log workouts, watch your strength, stamina, and endurance grow over time.' },
  { emoji: '🏆', title: 'Rank Up', desc: 'Climb from E-Rank to S-Rank as you build real, lasting habits.' },
];

export function OnboardingScreen({ onLogin, onSignup }: { onLogin: () => void; onSignup: () => void }) {
  const [index, setIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  return (
    <HoloBackground>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        className="flex-1"
      >
        {SLIDES.map((slide, i) => (
          <View key={i} style={{ width }} className="flex-1 justify-center items-center px-10">
            <Text className="text-7xl mb-8">{slide.emoji}</Text>
            <Text className="text-white text-2xl font-bold text-center mb-3">{slide.title}</Text>
            <Text className="text-gray-400 text-sm text-center leading-5">{slide.desc}</Text>
          </View>
        ))}
      </ScrollView>

      <View className="flex-row justify-center mb-6">
        {SLIDES.map((_, i) => (
          <View
            key={i}
            className={`h-1.5 rounded-full mx-1 ${i === index ? 'bg-accent w-6' : 'bg-border w-1.5'}`}
          />
        ))}
      </View>

      <View className="px-6 pb-10">
        <TouchableOpacity className="bg-accent rounded-xl py-4 items-center mb-3" onPress={onSignup}>
          <Text className="text-white font-bold text-sm tracking-wide">GET STARTED</Text>
        </TouchableOpacity>
        <TouchableOpacity className="items-center py-2" onPress={onLogin}>
          <Text className="text-gray-400 text-sm">
            Already a Hunter? <Text className="text-accent font-semibold">Sign In</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </HoloBackground>
  );
}