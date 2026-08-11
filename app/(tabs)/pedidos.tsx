import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Pedido {
  id: string;
  producto: string;
  precio: number;
  cliente: string;
  estado: string;
  fecha: string;
}

export default function PedidosScreen() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  useFocusEffect(
    useCallback(() => {
      cargarPedidos();
    }, [])
  );

  const cargarPedidos = async () => {
    try {
      const stored = await AsyncStorage.getItem('pedidos_list');
      if (stored) {
        setPedidos(JSON.parse(stored));
      } else {
        setPedidos([]);
      }
    } catch (error) {
      console.log('Error cargando pedidos');
    }
  };

  const cambiarEstado = async (id: string, estadoActual: string) => {
    let nuevoEstado = 'Pendiente';
    if (estadoActual === 'Pendiente') nuevoEstado = 'En Proceso';
    else if (estadoActual === 'En Proceso') nuevoEstado = 'Entregado';
    else nuevoEstado = 'Pendiente';

    const actualizados = pedidos.map((p) => (p.id === id ? { ...p, estado: nuevoEstado } : p));
    setPedidos(actualizados);
    await AsyncStorage.setItem('pedidos_list', JSON.stringify(actualizados));
  };

  const eliminarPedido = async (id: string) => {
    Alert.alert('Eliminar Pedido', '¿Estás seguro de eliminar este registro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          const filtrados = pedidos.filter((p) => p.id !== id);
          setPedidos(filtrados);
          await AsyncStorage.setItem('pedidos_list', JSON.stringify(filtrados));
        },
      },
    ]);
  };

  const getBadgeStyle = (estado: string) => {
    if (estado === 'Entregado') return { backgroundColor: '#2ECC71' };
    if (estado === 'En Proceso') return { backgroundColor: '#F39C12' };
    return { backgroundColor: '#E74C3C' };
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gestión de Pedidos</Text>
        <TouchableOpacity style={styles.newButton} onPress={() => router.push('/crear-pedido' as any)}>
          <Text style={styles.newButtonText}>+ Nuevo</Text>
        </TouchableOpacity>
      </View>

      {pedidos.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay pedidos registrados.</Text>
          <Text style={styles.emptySubtext}>Selecciona un producto del catálogo o presiona "+ Nuevo".</Text>
        </View>
      ) : (
        <FlatList
          data={pedidos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.productName}>{item.producto}</Text>
                <TouchableOpacity
                  style={[styles.badge, getBadgeStyle(item.estado)]}
                  onPress={() => cambiarEstado(item.id, item.estado)}
                >
                  <Text style={styles.badgeText}>{item.estado}</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.detail}>Cliente: {item.cliente}</Text>
              <Text style={styles.detail}>Precio: S/ {item.precio.toFixed(2)}</Text>
              <Text style={styles.date}>Fecha: {item.fecha}</Text>

              <View style={styles.actions}>
                <TouchableOpacity style={styles.statusBtn} onPress={() => cambiarEstado(item.id, item.estado)}>
                  <Text style={styles.actionText}>Cambiar Estado</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => eliminarPedido(item.id)}>
                  <Text style={styles.deleteText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 15, paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2C3E50' },
  newButton: { backgroundColor: '#8E44AD', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20 },
  newButtonText: { color: '#fff', fontWeight: 'bold' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#e0e0e0', elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#2C3E50', flex: 1 },
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  detail: { fontSize: 14, color: '#555', marginBottom: 2 },
  date: { fontSize: 12, color: '#999', marginTop: 4 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10, gap: 10 },
  statusBtn: { backgroundColor: '#ebf5fb', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  actionText: { color: '#2980b9', fontWeight: '600', fontSize: 12 },
  deleteBtn: { backgroundColor: '#fadbd8', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  deleteText: { color: '#c0392b', fontWeight: '600', fontSize: 12 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
  emptyText: { fontSize: 16, color: '#777', fontWeight: 'bold' },
  emptySubtext: { fontSize: 13, color: '#aaa', marginTop: 5, textAlign: 'center' },
});