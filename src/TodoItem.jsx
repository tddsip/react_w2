export function TodoItem({ items, onToggleComplete, onDeleteItem }) {
  return (
    <ul className="todo-list">
      {items.map((item) => (
        <li key={item.id} className={`todo-item ${item.completed ? 'completed' : ''}`}>
          <input
            type="checkbox"
            checked={item.completed || false}
            onChange={() => onToggleComplete(item.id)}
            className="todo-checkbox"
          />
          <span className="todo-text">{item.text}</span>
          <button
            onClick={() => onDeleteItem(item.id)}
            className="delete-button"
          >
            Xóa
          </button>
        </li>
      ))}
    </ul>
  );
}