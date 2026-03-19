import { useState } from 'react';
export function AddItem({ onAddItem }) {
  const [input, setInput] = useState('');

  const handleAddItem = () => {
    onAddItem(input);
    setInput('');
  };

  return (
    <div className="add-item-container">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="add-item-input"
      />
      <button onClick={handleAddItem} className="add-item-button">
        Thêm
      </button>
    </div>
  );
}