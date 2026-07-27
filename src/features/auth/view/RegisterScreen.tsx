import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useRegisterViewModel } from '../viewmodel/useRegisterViewModel';

export function RegisterScreen({ onSwitchToLogin }: { onSwitchToLogin: () => void }) {
  const { email, setEmail, username, setUsername, password, setPassword, isLoading, error, register } =
    useRegisterViewModel();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Hunter</Text>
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
        placeholder="Username"
        placeholderTextColor="#666"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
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
      <TouchableOpacity style={styles.button} onPress={register} disabled={isLoading}>
        <Text style={styles.buttonText}>{isLoading ? 'Creating...' : 'Register'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onSwitchToLogin} style={styles.switchLink}>
        <Text style={styles.switchText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#0d0d12' },
  title: { fontSize: 32, color: '#fff', fontWeight: 'bold', marginBottom: 32, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#333', borderRadius: 8, padding: 12, marginBottom: 12, color: '#fff' },
  error: { color: '#ff5555', marginBottom: 12, textAlign: 'center' },
  button: { backgroundColor: '#4da6ff', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  switchLink: { marginTop: 20, alignItems: 'center' },
  switchText: { color: '#4da6ff', fontSize: 13 },
});