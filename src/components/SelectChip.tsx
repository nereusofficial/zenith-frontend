import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export function SelectChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`border rounded-full px-4 py-2.5 mr-2 mb-2 ${
        selected ? 'bg-accent border-accent' : 'border-border bg-card/60'
      }`}
    >
      <Text className={`text-sm ${selected ? 'text-white font-semibold' : 'text-gray-400'}`}>{label}</Text>
    </TouchableOpacity>
  );
}