import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useFocusEffect, useRouter } from 'expo-router';
import { Pedido } from '../../domain/Pedido';
import { pedidoRepository } from '../../infrastructure/db/pedidoRepository';

export default function PedidosScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  const cargarPedidos = async () => {
    try {
      const data = await pedidoRepository.listar(db);
      setPedidos(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los pedidos locales');
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarPedidos();
    }, [])
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btnCrear} onPress={() => router.push('/crear-pedido')}>
        <Text style={styles.btnText}>+ Registrar Nuevo Pedido</Text>
      </TouchableOpacity>

      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: '/detalle-pedido', params: { id: item.id } })}
          >
            <View>
              <Text style={styles.cliente}>{item.clienteNombre}</Text>
              <Text style={styles.producto}>{item.producto} x{item.cantidad}</Text>
              <Text style={styles.fecha}>{item.fechaRegistro}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.precio}>S/ {(item.precio * item.cantidad).toFixed(2)}</Text>
              <Text style={[styles.estado, { color: item.estado === 'ENTREGADO' ? '#27AE60' : '#E67E22' }]}>
                {item.estado}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No hay pedidos registrados en SQLite.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#F8F9FA' },
  btnCrear: { backgroundColor: '#27AE60', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 15 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#FFF', padding: 15, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, borderWidth: 1, borderColor: '#E0E0E0' },
  cliente: { fontSize: 16, fontWeight: 'bold', color: '#2C3E50' },
  producto: { fontSize: 14, color: '#7F8C8D' },
  fecha: { fontSize: 12, color: '#BDC3C7', marginTop: 4 },
  precio: { fontSize: 16, fontWeight: 'bold', color: '#2980B9' },
  estado: { fontSize: 12, fontWeight: 'bold', marginTop: 4 },
  empty: { textAlign: 'center', marginTop: 40, color: '#95A5A6', fontSize: 16 },
});