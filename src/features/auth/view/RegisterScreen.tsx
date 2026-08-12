import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { useRegisterViewModel } from '../viewmodel/useRegisterViewModel';
import { SurveyProgress } from '../../../components/SurveyProgress';
import { useOnboardingStore } from '../../../store/onboardingStore';
import { HoloBackground } from '../../../components/HoloBackground';
import { FadeSlideIn } from '../../../components/FadeSlideIn';

export function RegisterScreen({ onBack }: { onBack: () => void }) {
  const { email, setEmail, username, setUsername, password, setPassword, isLoading, error, register } =
    useRegisterViewModel();
  const { preferredName, reset } = useOnboardingStore();
  const [agreed, setAgreed] = useState(false);

  const handleRegister = async () => {
    await register();
    reset();
  };

  return (
    <HoloBackground>
      <KeyboardAvoidingView
        className="flex-1 px-6 pt-16"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity onPress={onBack} className="mb-6">
          <Text className="text-accent text-sm">← Back</Text>
        </TouchableOpacity>
        <SurveyProgress step={6} total={6} />

        <FadeSlideIn delay={0}>
          <Text className="text-white text-2xl font-bold mb-2">
            Almost there, {preferredName || 'Hunter'}
          </Text>
          <Text className="text-gray-500 text-sm mb-8">Create your account to begin.</Text>
        </FadeSlideIn>

        <FadeSlideIn delay={150}>
          <Text className="text-accent text-xs tracking-widest mb-2">EMAIL</Text>
          <TextInput
            className="border border-border rounded-lg px-4 py-3 text-white mb-4 bg-card/60"
            placeholder="hunter@zenith.com"
            placeholderTextColor="#555"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <Text className="text-accent text-xs tracking-widest mb-2">USERNAME</Text>
          <TextInput
            className="border border-border rounded-lg px-4 py-3 text-white mb-4 bg-card/60"
            placeholder="ShadowMonarch"
            placeholderTextColor="#555"
            autoCapitalize="none"
            value={username}
            onChangeText={setUsername}
          />
          <Text className="text-accent text-xs tracking-widest mb-2">PASSWORD</Text>
          <TextInput
            className="border border-border rounded-lg px-4 py-3 text-white mb-4 bg-card/60"
            placeholder="••••••••"
            placeholderTextColor="#555"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity className="flex-row items-center mb-4" onPress={() => setAgreed(!agreed)}>
            <View
              className={`w-5 h-5 rounded border mr-2 items-center justify-center ${
                agreed ? 'bg-accent border-accent' : 'border-border'
              }`}
            >
              {agreed && <Text className="text-white text-xs">✓</Text>}
            </View>
            <Text className="text-gray-400 text-xs flex-1">
              I agree to the <Text className="text-accent">Terms & Conditions</Text> and{' '}
              <Text className="text-accent">Privacy Policy</Text>
            </Text>
          </TouchableOpacity>

          {error && <Text className="text-danger text-xs text-center mb-3">{error}</Text>}

          <TouchableOpacity
            className={`rounded-xl py-4 items-center mb-10 ${agreed && !isLoading ? 'bg-accent' : 'bg-border'}`}
            onPress={handleRegister}
            disabled={!agreed || isLoading}
          >
            <Text className="text-white font-bold text-sm">
              {isLoading ? 'CREATING...' : 'BEGIN YOUR JOURNEY'}
            </Text>
          </TouchableOpacity>
        </FadeSlideIn>
      </KeyboardAvoidingView>
    </HoloBackground>
  );
}