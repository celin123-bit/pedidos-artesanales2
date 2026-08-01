import axios from 'axios';
import { ProductoApi } from '../../domain/Pedido';

export const obtenerProductosApi = async (): Promise<ProductoApi[]> => {
  const response = await axios.get<ProductoApi[]>('https://fakestoreapi.com/products?limit=8');
  return response.data;
};