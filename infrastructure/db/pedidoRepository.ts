import { SQLiteDatabase } from 'expo-sqlite';
import { Pedido, EstadoPedido } from '../../domain/Pedido';
import { collection, addDoc } from 'firebase/firestore';
import { dbFirestore, auth } from '../firebase/firebaseConfig';

export const pedidoRepository = {
  // 1. Listar pedidos desde SQLite local
  async listar(db: SQLiteDatabase): Promise<Pedido[]> {
    return await db.getAllAsync<Pedido>('SELECT * FROM pedidos ORDER BY id DESC;');
  },

  // 2. Crear pedido en SQLite local + sincronización automática en Firestore
  async crear(db: SQLiteDatabase, pedido: Omit<Pedido, 'id'>): Promise<void> {
    // Guardado local en SQLite (evaluacion_final.db)
    await db.runAsync(
      `INSERT INTO pedidos (clienteNombre, producto, cantidad, precio, estado, fechaRegistro) 
       VALUES (?, ?, ?, ?, ?, ?);`,
      [pedido.clienteNombre, pedido.producto, pedido.cantidad, pedido.precio, pedido.estado, pedido.fechaRegistro]
    );

    // Sincronización remota con Firebase Firestore
    try {
      const user = auth.currentUser;
      await addDoc(collection(dbFirestore, 'pedidos'), {
        clienteNombre: pedido.clienteNombre,
        producto: pedido.producto,
        cantidad: pedido.cantidad,
        precio: pedido.precio,
        estado: pedido.estado,
        fechaRegistro: pedido.fechaRegistro,
        usuarioEmail: user?.email || 'anonimo',
        usuarioUid: user?.uid || null
      });
      console.log('Pedido guardado localmente y sincronizado en Firestore');
    } catch (error) {
      console.error('Error al sincronizar con Firestore:', error);
    }
  },

  // 3. Actualizar estado en SQLite local
  async actualizarEstado(db: SQLiteDatabase, id: number, estado: EstadoPedido): Promise<void> {
    await db.runAsync('UPDATE pedidos SET estado = ? WHERE id = ?;', [estado, id]);
  },

  // 4. Eliminar pedido en SQLite local
  async eliminar(db: SQLiteDatabase, id: number): Promise<void> {
    await db.runAsync('DELETE FROM pedidos WHERE id = ?;', [id]);
  }
};