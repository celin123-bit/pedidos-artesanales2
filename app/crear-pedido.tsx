import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CrearPedidoScreen() {
  const params = useLocalSearchParams();
  const [producto, setProducto] = useState(params.producto ? String(params.producto) : '');
  const [precio, setPrecio] = useState(params.precio ? String(params.precio) : '');
  const [cliente, setCliente] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserEmail();
  }, []);

  const loadUserEmail = async () => {
    const savedEmail = await AsyncStorage.getItem('userEmail');
    if (savedEmail) setCliente(savedEmail);
  };

  const handleGuardarPedido = async () => {
    if (!producto.trim() || !cliente.trim()) {
      Alert.alert('Atención', 'Por favor completa el nombre del producto y cliente.');
      return;
    }

    setLoading(true);
    try {
      const nuevoPedido = {
        id: Date.now().toString(),
        producto: producto.trim(),
        precio: parseFloat(precio) || 0,
        cliente: cliente.trim(),
        estado: 'Pendiente',
        fecha: new Date().toLocaleDateString(),
      };

      // Guardar en la lista local de pedidos
      const storedPedidos = await AsyncStorage.getItem('pedidos_list');
      const pedidosList = storedPedidos ? JSON.parse(storedPedidos) : [];
      pedidosList.unshift(nuevoPedido);
      await AsyncStorage.setItem('pedidos_list', JSON.stringify(pedidosList));

      Alert.alert('¡Éxito!', 'Pedido creado correctamente.', [
        {
          text: 'Ver Pedidos',
          onPress: () => router.replace('/(tabs)/pedidos' as any),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el pedido.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Nuevo Pedido</Text>

      <Text style={styles.label}>Producto / Artesanía:</Text>
      <TextInput
        style={styles.input}
        value={producto}
        onChangeText={setProducto}
        placeholder="Nombre del producto"
      />

      <Text style={styles.label}>Precio (S/):</Text>
      <TextInput
        style={styles.input}
        value={precio}
        onChangeText={setPrecio}
        placeholder="0.00"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Cliente / Correo:</Text>
      <TextInput
        style={styles.input}
        value={cliente}
        onChangeText={setCliente}
        placeholder="Correo o nombre del cliente"
      />

      <TouchableOpacity style={styles.button} onPress={handleGuardarPedido} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Guardando...' : 'Guardar Pedido'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#f8f9fa', justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#8E44AD', textAlign: 'center', marginBottom: 25 },
  label: { fontSize: 14, color: '#555', marginBottom: 5, fontWeight: '600' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ddd', marginBottom: 15 },
  button: { backgroundColor: '#8E44AD', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});