import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';

// API Key oficial de tu proyecto pedidos-artesanales-v2
const API_KEY = "AIzaSyC-UuL_49SosKlSsjI_M9SJ91qTDD1qBMA";

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Atención', 'Por favor ingresa un correo y contraseña.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isRegister
        ? `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`
        : `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
          returnSecureToken: true,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert(
          '¡Éxito!',
          isRegister ? 'Usuario creado correctamente en Firebase.' : 'Sesión iniciada correctamente.',
          [
            {
              text: 'Continuar',
              // Redirige a la pantalla existente: catalogo.tsx
              onPress: () => router.replace('/(tabs)/catalogo' as any),
            },
          ]
        );
      } else {
        let msg = data.error?.message || 'Error en la operación';
        if (msg === 'EMAIL_EXISTS') msg = 'El correo ya está registrado en Firebase.';
        if (msg === 'INVALID_PASSWORD' || msg === 'EMAIL_NOT_FOUND' || msg === 'INVALID_LOGIN_CREDENTIALS') {
          msg = 'Correo o contraseña incorrectos.';
        }
        if (msg.includes('WEAK_PASSWORD')) msg = 'La contraseña debe tener al menos 6 caracteres.';

        Alert.alert('Error de Registro', msg);
      }
    } catch (error: any) {
      Alert.alert('Error de Conexión', 'No se pudo conectar con el servicio.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pedidos Artesanales</Text>
      <Text style={styles.subtitle}>{isRegister ? 'Crear Cuenta en Firebase' : 'Iniciar Sesión'}</Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña (mínimo 6 caracteres)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleAuth} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{isRegister ? 'Registrarse' : 'Ingresar'}</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsRegister(!isRegister)} style={styles.switchBtn}>
        <Text style={styles.switchText}>
          {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#8E44AD', marginBottom: 10 },
  subtitle: { fontSize: 18, textAlign: 'center', marginBottom: 20, color: '#555' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: '#8E44AD', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  switchBtn: { marginTop: 20, alignItems: 'center' },
  switchText: { color: '#8E44AD', fontSize: 14 },
});