import React from 'react';
import { View } from 'react-native';

export function SystemPanel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <View className={`relative ${className}`}>
      <View className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-accent" />
      <View className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-accent" />
      <View className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-accent" />
      <View className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-accent" />
      <View className="bg-card/60 border border-accent/30 p-6">{children}</View>
    </View>
  );
}