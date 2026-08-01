import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { ProductoApi } from '../../domain/Pedido';
import { obtenerProductosApi } from '../../infrastructure/api/productosApi';

export default function CatalogoScreen() {
  const [productos, setProductos] = useState<ProductoApi[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cargarCatálogo = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await obtenerProductosApi();
      setProductos(data);
    } catch (e) {
      setError('No se pudo conectar con la API de productos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCatálogo();
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btnReload} onPress={cargarCatálogo}>
        <Text style={styles.btnReloadText}>🔄 Cargar Productos (API REST)</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#2980B9" style={{ marginTop: 20 }} />}

      {error && <Text style={styles.errorText}>{error}</Text>}

      {!loading && !error && (
        <FlatList
          data={productos}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
              <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.price}>S/ {item.price.toFixed(2)}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#F8F9FA' },
  btnReload: { backgroundColor: '#2980B9', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  btnReloadText: { color: '#FFF', fontWeight: 'bold' },
  card: { flex: 1, backgroundColor: '#FFF', margin: 5, padding: 10, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0' },
  image: { width: 80, height: 80, marginBottom: 8 },
  title: { fontSize: 12, fontWeight: 'bold', textAlign: 'center', height: 32 },
  price: { fontSize: 14, color: '#27AE60', fontWeight: 'bold', marginTop: 5 },
  errorText: { color: '#E74C3C', textAlign: 'center', marginTop: 20, fontSize: 16 },
});