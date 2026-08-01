import { SQLiteProvider } from 'expo-sqlite';
import { Stack } from 'expo-router';
import { initDatabase } from '../infrastructure/db/database';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="evaluacion_final.db" onInit={initDatabase}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="crear-pedido" options={{ title: 'Nuevo Pedido', headerShown: true }} />
        <Stack.Screen name="detalle-pedido" options={{ title: 'Detalle del Pedido', headerShown: true }} />
      </Stack>
    </SQLiteProvider>
  );
}