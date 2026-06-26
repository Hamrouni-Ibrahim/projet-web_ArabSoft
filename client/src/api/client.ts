import axios from 'axios';

export const api = axios.create({ baseURL: '/api' });

export async function fetchList<T>(endpoint: string): Promise<T[]> {
  const res = await api.get<T[]>(endpoint);
  return res.data ?? [];
}

export async function fetchOne<T>(endpoint: string, id: number | string): Promise<T> {
  const res = await api.get<T>(`${endpoint}/${id}`);
  return res.data;
}

export async function createItem(endpoint: string, data: unknown) {
  await api.post(endpoint, data);
}

export async function updateItem(endpoint: string, id: number | string, data: unknown) {
  await api.put(`${endpoint}/${id}`, data);
}

export async function deleteItem(endpoint: string, id: number | string) {
  await api.delete(`${endpoint}/${id}`);
}
