import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function PerfilScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.avatar}>👤</Text>
      <Text style={styles.nombre}>Vendedor Artesanal</Text>
      <Text style={styles.rol}>Gestor de Pedidos Local (SQLite)</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>📍 Modo Offline: Activado</Text>
        <Text style={styles.infoText}>💾 Base de datos: evaluacion_final.db</Text>
        <Text style={styles.infoText}>🏫 Institución: IDAT</Text>
      </View>

      <TouchableOpacity style={styles.btnLogout} onPress={() => router.replace('/')}>
        <Text style={styles.btnLogoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#F8F9FA' },
  avatar: { fontSize: 60, marginBottom: 10 },
  nombre: { fontSize: 20, fontWeight: 'bold', color: '#2C3E50' },
  rol: { fontSize: 14, color: '#7F8C8D', marginBottom: 30 },
  infoBox: { backgroundColor: '#FFF', padding: 15, borderRadius: 8, width: '100%', marginBottom: 30, borderWidth: 1, borderColor: '#E0E0E0' },
  infoText: { fontSize: 14, color: '#34495E', marginBottom: 8 },
  btnLogout: { backgroundColor: '#E74C3C', width: '100%', padding: 15, borderRadius: 8, alignItems: 'center' },
  btnLogoutText: { color: '#FFF', fontWeight: 'bold' },
});