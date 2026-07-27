import React from 'react';
import { View, TextInput, Button, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLoginViewModel } from '../viewmodel/useLoginViewModel';

export function LoginScreen({ onSwitchToRegister }: { onSwitchToRegister: () => void }) {
  const { email, setEmail, password, setPassword, isLoading, error, login } = useLoginViewModel();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Zenith</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#666"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#666"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button title={isLoading ? 'Logging in...' : 'Login'} onPress={login} disabled={isLoading} />
      <TouchableOpacity onPress={onSwitchToRegister} style={styles.switchLink}>
        <Text style={styles.switchText}>New here? Create a Hunter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#0d0d12' },
  title: { fontSize: 32, color: '#fff', fontWeight: 'bold', marginBottom: 32, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#333', borderRadius: 8, padding: 12, marginBottom: 12, color: '#fff' },
  error: { color: '#ff5555', marginBottom: 12, textAlign: 'center' },
  switchLink: { marginTop: 20, alignItems: 'center' },
  switchText: { color: '#4da6ff', fontSize: 13 },
});