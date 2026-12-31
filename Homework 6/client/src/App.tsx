import { useState, useEffect, useCallback } from 'react';
import type { Item, ItemFormData } from './types';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import { fetchItems, createItem } from './services/api';

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchItems();
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load items');
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const handleAddItem = async (data: ItemFormData) => {
    setIsSubmitting(true);
    try {
      const newItem = await createItem(data);
      setItems((prev) => [...prev, newItem]);
    } catch (err) {
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>📝 Notes App</h1>
        <p>Manage your notes — add, view, and keep track of everything</p>
      </header>
      <main>
        <ItemForm onAdd={handleAddItem} isLoading={isSubmitting} />
        <ItemList items={items} isLoading={isLoading} error={error} />
      </main>
    </div>
  );
}
