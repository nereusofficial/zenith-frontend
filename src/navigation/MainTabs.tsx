import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { QuestBoardScreen } from '../features/quests/view/QuestBoardScreen';
import { LogWorkoutScreen } from '../features/workouts/view/LogWorkoutScreen';
import { StatsScreen } from '../features/stats/view/StatsScreen';
import { ProfileScreen } from '../features/profile/view/ProfileScreen';

const Tab = createBottomTabNavigator();

const ICONS: Record<string, string> = {
  Quests: '⚔️',
  Workouts: '💪',
  Stats: '📊',
  Profile: '👤',
};

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: '#0d0d12', borderTopColor: '#1a1a24' },
        tabBarActiveTintColor: '#4da6ff',
        tabBarInactiveTintColor: '#666',
        tabBarIcon: () => <Text style={{ fontSize: 18 }}>{ICONS[route.name]}</Text>,
      })}
    >
      <Tab.Screen name="Quests" component={QuestBoardScreen} />
      <Tab.Screen name="Workouts" component={LogWorkoutScreen} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}