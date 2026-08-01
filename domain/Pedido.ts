export type EstadoPedido = 'PENDIENTE' | 'EN_PROCESO' | 'ENTREGADO' | 'CANCELADO';

export interface Pedido {
  id?: number;
  clienteNombre: string;
  producto: string;
  cantidad: number;
  precio: number;
  estado: EstadoPedido;
  fechaRegistro: string;
}

export interface ProductoApi {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
}