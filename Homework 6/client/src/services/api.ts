import type { Item, ItemFormData } from '../types';

const API_BASE = '/api';

export async function fetchItems(): Promise<Item[]> {
  try {
    const response = await fetch(`${API_BASE}/items`);
    if (!response.ok) {
      throw new Error(`Server error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error('Server is unavailable. Please make sure the NestJS server is running on port 3000.');
    }
    throw error;
  }
}

export async function createItem(data: ItemFormData): Promise<Item> {
  try {
    const response = await fetch(`${API_BASE}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server error: ${response.status} - ${errorText}`);
    }
    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error('Server is unavailable. Please make sure the NestJS server is running on port 3000.');
    }
    throw error;
  }
}
