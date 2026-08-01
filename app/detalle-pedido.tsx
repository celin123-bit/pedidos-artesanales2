import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { pedidoRepository } from '../infrastructure/db/pedidoRepository';

export default function DetallePedidoScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const pedidoId = Number(id);

  const handleCambiarEstado = async (nuevoEstado: 'EN_PROCESO' | 'ENTREGADO' | 'CANCELADO') => {
    try {
      await pedidoRepository.actualizarEstado(db, pedidoId, nuevoEstado);
      Alert.alert('Actualizado', `Estado cambiado a ${nuevoEstado}`);
      router.back();
    } catch (e) {
      Alert.alert('Error', 'No se pudo actualizar el estado');
    }
  };

  const handleEliminar = async () => {
    Alert.alert('Confirmar', '¿Deseas eliminar este pedido de SQLite?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          await pedidoRepository.eliminar(db, pedidoId);
          router.back();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pedido ID: #{pedidoId}</Text>
      
      <Text style={styles.subtitle}>Cambiar Estado del Pedido:</Text>
      <TouchableOpacity style={[styles.btn, { backgroundColor: '#F39C12' }]} onPress={() => handleCambiarEstado('EN_PROCESO')}>
        <Text style={styles.btnText}>Marcar como EN PROCESO</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: '#27AE60' }]} onPress={() => handleCambiarEstado('ENTREGADO')}>
        <Text style={styles.btnText}>Marcar como ENTREGADO</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: '#95A5A6' }]} onPress={() => handleCambiarEstado('CANCELADO')}>
        <Text style={styles.btnText}>Marcar como CANCELADO</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />

      <TouchableOpacity style={[styles.btn, { backgroundColor: '#E74C3C' }]} onPress={handleEliminar}>
        <Text style={styles.btnText}>🗑️ Eliminar Pedido de SQLite</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FFF' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2C3E50', marginBottom: 20, textAlign: 'center' },
  subtitle: { fontSize: 16, fontWeight: 'bold', color: '#7F8C8D', marginBottom: 15 },
  btn: { padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  btnText: { color: '#FFF', fontWeight: 'bold' },
});