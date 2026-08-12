import React from 'react';
import { View, TextInput, TouchableOpacity, Text, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useLoginViewModel } from '../viewmodel/useLoginViewModel';
import { SystemPanel } from '../../../components/SystemPanel';
import { GlowTitle } from '../../../components/GlowTitle';
import { HoloBackground } from '../../../components/HoloBackground';
import { FadeSlideIn } from '../../../components/FadeSlideIn';

export function LoginScreen({ onBack }: { onBack: () => void }) {
  const { email, setEmail, password, setPassword, isLoading, error, login } = useLoginViewModel();
  const notImplemented = () => Alert.alert('Coming soon', "Social login isn't set up yet.");

  return (
    <HoloBackground>
      <KeyboardAvoidingView
        className="flex-1 justify-center px-6"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity onPress={onBack} className="absolute top-14 left-6">
          <Text className="text-accent text-sm">← Back</Text>
        </TouchableOpacity>

        <FadeSlideIn delay={0}>
          <GlowTitle>ZENITH</GlowTitle>
          <Text className="text-gray-500 text-xs text-center tracking-widest mt-1 mb-8">
            HUNTER AUTHENTICATION
          </Text>
        </FadeSlideIn>

        <FadeSlideIn delay={150}>
          <SystemPanel>
            <Text className="text-accent text-xs tracking-widest mb-2">EMAIL</Text>
            <TextInput
              className="border border-border rounded-lg px-4 py-3 text-white mb-4 bg-bg/50"
              placeholder="hunter@zenith.com"
              placeholderTextColor="#555"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <Text className="text-accent text-xs tracking-widest mb-2">PASSWORD</Text>
            <TextInput
              className="border border-border rounded-lg px-4 py-3 text-white mb-2 bg-bg/50"
              placeholder="••••••••"
              placeholderTextColor="#555"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            {error && <Text className="text-danger text-xs text-center mt-2">{error}</Text>}
            <TouchableOpacity
              className="bg-accent rounded-lg py-3.5 mt-4 items-center active:opacity-80"
              onPress={login}
              disabled={isLoading}
            >
              <Text className="text-white font-bold tracking-wider text-sm">
                {isLoading ? 'AUTHENTICATING...' : 'ENTER'}
              </Text>
            </TouchableOpacity>
          </SystemPanel>
        </FadeSlideIn>

        <FadeSlideIn delay={300}>
          <View className="flex-row items-center my-6">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-gray-600 text-xs mx-3">OR CONTINUE WITH</Text>
            <View className="flex-1 h-px bg-border" />
          </View>
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={notImplemented}
              className="flex-1 border border-border rounded-lg py-3 items-center bg-card/60"
            >
              <Text className="text-white text-sm font-semibold">Google</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={notImplemented}
              className="flex-1 border border-border rounded-lg py-3 items-center bg-card/60"
            >
              <Text className="text-white text-sm font-semibold">Facebook</Text>
            </TouchableOpacity>
          </View>
        </FadeSlideIn>
      </KeyboardAvoidingView>
    </HoloBackground>
  );
}