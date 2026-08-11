import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function CatalogoScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://fakestoreapi.com/products?limit=8');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar el catálogo REST.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProduct = (product: Product) => {
    Alert.alert(
      'Agregar a Pedido',
      `¿Deseas crear un pedido para "${product.title}" por S/ ${product.price.toFixed(2)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Crear Pedido',
          onPress: () => {
            router.push({
              pathname: '/crear-pedido',
              params: {
                producto: product.title,
                precio: product.price.toString(),
              },
            } as any);
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#8E44AD" />
        <Text style={{ marginTop: 10 }}>Cargando catálogo REST...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Catálogo REST</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => handleSelectProduct(item)} activeOpacity={0.7}>
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.price}>S/ {item.price.toFixed(2)}</Text>
            <View style={styles.addButton}>
              <Text style={styles.addButtonText}>+ Pedir</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 40 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, color: '#2C3E50' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { paddingHorizontal: 10, paddingBottom: 20 },
  card: { flex: 1, backgroundColor: '#fff', margin: 8, padding: 12, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#e0e0e0', elevation: 2 },
  image: { width: 90, height: 90, marginBottom: 10 },
  productTitle: { fontSize: 13, fontWeight: 'bold', textAlign: 'center', color: '#333', marginBottom: 5, height: 36 },
  price: { fontSize: 15, fontWeight: 'bold', color: '#27AE60', marginBottom: 8 },
  addButton: { backgroundColor: '#8E44AD', paddingVertical: 6, paddingHorizontal: 15, borderRadius: 15 },
  addButtonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});