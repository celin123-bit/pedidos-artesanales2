import { SQLiteDatabase } from 'expo-sqlite';
import { Pedido, EstadoPedido } from '../../domain/Pedido';

export const pedidoRepository = {
  async listar(db: SQLiteDatabase): Promise<Pedido[]> {
    return await db.getAllAsync<Pedido>('SELECT * FROM pedidos ORDER BY id DESC;');
  },

  async crear(db: SQLiteDatabase, pedido: Omit<Pedido, 'id'>): Promise<void> {
    await db.runAsync(
      `INSERT INTO pedidos (clienteNombre, producto, cantidad, precio, estado, fechaRegistro) 
       VALUES (?, ?, ?, ?, ?, ?);`,
      [pedido.clienteNombre, pedido.producto, pedido.cantidad, pedido.precio, pedido.estado, pedido.fechaRegistro]
    );
  },

  async actualizarEstado(db: SQLiteDatabase, id: number, estado: EstadoPedido): Promise<void> {
    await db.runAsync('UPDATE pedidos SET estado = ? WHERE id = ?;', [estado, id]);
  },

  async eliminar(db: SQLiteDatabase, id: number): Promise<void> {
    await db.runAsync('DELETE FROM pedidos WHERE id = ?;', [id]);
  }
};