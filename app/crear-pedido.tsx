import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useRouter } from 'expo-router';
import { pedidoRepository } from '../infrastructure/db/pedidoRepository';

export default function CrearPedidoScreen() {
  const db = useSQLiteContext();
  const router = useRouter();

  const [clienteNombre, setClienteNombre] = useState('');
  const [producto, setProducto] = useState('');
  const [cantidad, setCantidad] = useState('1');
  const [precio, setPrecio] = useState('');

  const handleGuardar = async () => {
    if (!clienteNombre || !producto || !precio) {
      Alert.alert('Error', 'Por favor complete todos los campos obligatorios');
      return;
    }

    try {
      await pedidoRepository.crear(db, {
        clienteNombre,
        producto,
        cantidad: parseInt(cantidad) || 1,
        precio: parseFloat(precio) || 0,
        estado: 'PENDIENTE',
        fechaRegistro: new Date().toLocaleDateString(),
      });

      Alert.alert('Éxito', 'Pedido guardado en SQLite correctamente', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el pedido');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nombre del Cliente *</Text>
      <TextInput style={styles.input} value={clienteNombre} onChangeText={setClienteNombre} placeholder="Ej. Ana Torres" />

      <Text style={styles.label}>Producto Artesanal *</Text>
      <TextInput style={styles.input} value={producto} onChangeText={setProducto} placeholder="Ej. Poncho de Alpaca" />

      <Text style={styles.label}>Cantidad</Text>
      <TextInput style={styles.input} value={cantidad} onChangeText={setCantidad} keyboardType="numeric" />

      <Text style={styles.label}>Precio Unitario (S/) *</Text>
      <TextInput style={styles.input} value={precio} onChangeText={setPrecio} keyboardType="decimal-pad" placeholder="0.00" />

      <TouchableOpacity style={styles.btnGuardar} onPress={handleGuardar}>
        <Text style={styles.btnText}>💾 Guardar Pedido en SQLite</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FFF' },
  label: { fontSize: 14, fontWeight: 'bold', color: '#2C3E50', marginBottom: 5 },
  input: { height: 45, borderWidth: 1, borderColor: '#DDD', borderRadius: 8, paddingHorizontal: 10, marginBottom: 15, backgroundColor: '#F9F9F9' },
  btnGuardar: { backgroundColor: '#27AE60', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});