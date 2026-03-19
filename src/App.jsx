import './App.css';
import { useState } from 'react';
import { AddItem } from './AddItem';
import { TodoItem } from './TodoItem';

function App() {
  const [items, setItems] = useState([
    { id: 1, text: "Test 1", completed: false },
    { id: 2, text: "Test 2", completed: false },
    { id: 3, text: "Test 3", completed: true }
  ]);

  const handleAddItem = (text) => {
    const newItem = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setItems([...items, newItem]);
  };

  const handleToggleComplete = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const itemsLeft = items.filter((item) => !item.completed).length;

  return (
    <div className="app">
      <AddItem onAddItem={handleAddItem} />
      
      {items.length === 0 ? (
        <div className="empty-message">
          <p>sô item đang roonxxg hãy thêm vô</p>
        </div>
      ) : (
        <>
          <TodoItem
            items={items}
            onToggleComplete={handleToggleComplete}
            onDeleteItem={handleDeleteItem}
          />
          <div className="items-left">
            <p>📋 Items left: <strong>{itemsLeft}</strong></p>
          </div>
        </>
      )}
    </div>
  );
}

export default App;