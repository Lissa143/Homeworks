import { useState, useMemo } from 'react';
import type { Item } from '../types';

type SortMode = 'newest' | 'oldest' | 'alpha';

interface ItemListProps {
  items: Item[];
  isLoading: boolean;
  error: string | null;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="search-highlight">{text.slice(idx, idx + query.length)}</mark>
      {highlightMatch(text.slice(idx + query.length), query)}
    </>
  );
}

export default function ItemList({ items, isLoading, error }: ItemListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('newest');

  const filteredAndSortedItems = useMemo(() => {
    let result = items;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    result = [...result].sort((a, b) => {
      switch (sortMode) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'alpha':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return result;
  }, [items, searchQuery, sortMode]);

  if (isLoading) {
    return <div className="item-list loading">Loading notes...</div>;
  }

  if (error) {
    return (
      <div className="item-list error">
        <p>Error: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  if (items.length === 0) {
    return <div className="item-list empty">No notes yet. Add your first note!</div>;
  }

  return (
    <div className="item-list">
      <div className="list-controls">
        <h2>Notes ({filteredAndSortedItems.length}{searchQuery ? ` of ${items.length}` : ''})</h2>
        <div className="list-filters">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes..."
            className="search-input"
          />
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="sort-select"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="alpha">Alphabetical</option>
          </select>
        </div>
      </div>
      {filteredAndSortedItems.length === 0 ? (
        <div className="item-list empty">No notes match your search.</div>
      ) : (
        <ul>
          {filteredAndSortedItems.map((item) => (
            <li key={item.id} className="item-card">
              <div className="item-header">
                <h3>{highlightMatch(item.title, searchQuery)}</h3>
                <span className="item-date">
                  {new Date(item.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="item-description">{highlightMatch(item.description, searchQuery)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
