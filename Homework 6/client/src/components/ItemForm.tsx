import { useState } from 'react';
import type { ItemFormData } from '../types';

interface ItemFormProps {
  onAdd: (data: ItemFormData) => void;
  isLoading: boolean;
}

export default function ItemForm({ onAdd, isLoading }: ItemFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const titleLen = title.length;
  const descLen = description.length;
  const titleMax = 200;
  const descMax = 1000;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Title must not be empty');
      return;
    }

    try {
      await onAdd({ title: trimmedTitle, description });
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add item');
    }
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2>Add New Note</h2>
      {error && <div className="form-error">{error}</div>}
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title..."
          disabled={isLoading}
          maxLength={titleMax}
        />
        <span className={`char-count ${titleLen > titleMax * 0.9 ? 'warning' : ''}`}>
          {titleLen}/{titleMax}
        </span>
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter note description..."
          rows={3}
          disabled={isLoading}
          maxLength={descMax}
        />
        <span className={`char-count ${descLen > descMax * 0.9 ? 'warning' : ''}`}>
          {descLen}/{descMax}
        </span>
      </div>
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Adding...' : 'Add Note'}
      </button>
    </form>
  );
}
