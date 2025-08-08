import { useState, useCallback } from 'react';
import Timeline from './components/Timeline';
import ItemModal from './components/ItemModal';
import type { TimelineItem } from './types/timeline';
import { sampleTimelineItems } from './data/timelineItems';
import './App.css';

function App() {
  const [items, setItems] = useState<TimelineItem[]>(sampleTimelineItems);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TimelineItem | null>(null);

  const handleItemChange = useCallback((updatedItem: TimelineItem) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === updatedItem.id ? updatedItem : item
      )
    );
  }, []);

  const handleItemDelete = useCallback((itemId: string) => {
    setItems(prevItems =>
      prevItems.filter(item => item.id !== itemId)
    );
  }, []);

  const handleAddItem = useCallback(() => {
    setEditingItem(null);
    setIsModalOpen(true);
  }, []);

  const handleEditItem = useCallback((item: TimelineItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  }, []);

  const handleModalSave = useCallback((itemData: Omit<TimelineItem, 'id'>) => {
    if (editingItem) {
      // Update existing item
      const updatedItem: TimelineItem = {
        ...editingItem,
        ...itemData
      };
      handleItemChange(updatedItem);
    } else {
      // Create new item
      const newItem: TimelineItem = {
        id: `item-${Date.now()}`,
        ...itemData
      };
      setItems(prevItems => [...prevItems, newItem]);
    }
  }, [editingItem, handleItemChange]);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    setEditingItem(null);
  }, []);

  const handleReset = useCallback(() => {
    setItems(sampleTimelineItems);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Airtable Timeline Component</h1>
        <p className="app-description">
          A React timeline component with drag-and-drop functionality, zoom controls, and compact lane assignment.
        </p>
        
        <div className="app-controls">
          <button 
            className="control-button control-button--primary"
            onClick={handleAddItem}
          >
            Add New Task
          </button>
          <button 
            className="control-button control-button--secondary"
            onClick={handleReset}
          >
            Reset to Sample Data
          </button>
        </div>
        
        <div className="app-stats">
          <span className="stat">
            <strong>{items.length}</strong> items
          </span>
          <span className="stat">
            <strong>Double-click</strong> to edit tasks
          </span>
          <span className="stat">
            <strong>Drag</strong> to move items
          </span>
          <span className="stat">
            <strong>Click edit button</strong> to modify dates
          </span>
        </div>
      </header>

      <main className="app-main">
        <Timeline
          items={items}
          onItemChange={handleItemChange}
          onItemDelete={handleItemDelete}
          onEditItem={handleEditItem}
          className="app-timeline"
        />
      </main>

      <footer className="app-footer">
        <p>
          Built with React, TypeScript, and Vite. Features compact lane assignment, 
          drag-and-drop editing, zoom controls, responsive design, and modal forms for task management.
        </p>
      </footer>

      <ItemModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={handleModalSave}
        item={editingItem}
      />
    </div>
  );
}

export default App;
