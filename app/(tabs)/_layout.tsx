import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#8E44AD', // Color morado/artesanal
        headerTitleAlign: 'center',
      }}
    >
      {/* 1. Pestaña de Pedidos en SQLite */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Pedidos Local',
          tabBarIcon: ({ color }) => (
            <Ionicons name="list-sharp" size={22} color={color} />
          ),
        }}
      />

      {/* 2. Pestaña de Catálogo API REST */}
      <Tabs.Screen
        name="catalogo"
        options={{
          title: 'Catálogo REST',
          tabBarIcon: ({ color }) => (
            <Ionicons name="grid" size={22} color={color} />
          ),
        }}
      />

      {/* 3. Pestaña de Perfil / Sesión */}
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}