import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!usuario || !password) {
      Alert.alert('Atención', 'Por favor ingrese usuario y contraseña');
      return;
    }
    router.replace('/(tabs)/pedidos');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📌 Gestión de Pedidos</Text>
      <Text style={styles.subtitle}>Evaluación Final - Ventas Artesanales</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuario o Correo"
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Iniciar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#F5F5F5' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#2C3E50', marginBottom: 5 },
  subtitle: { fontSize: 14, color: '#7F8C8D', marginBottom: 30 },
  input: { width: '100%', height: 50, backgroundColor: '#FFF', borderRadius: 8, paddingHorizontal: 15, marginBottom: 15, borderWidth: 1, borderColor: '#DDD' },
  button: { width: '100%', height: 50, backgroundColor: '#2980B9', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});