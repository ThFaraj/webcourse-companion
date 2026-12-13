import { useState } from 'react';

export default function BookstoreCart() {
  const [isDark, setIsDark] = useState(false);
  const [student, setStudent] = useState({
    name: 'Ahmed',
    gpa: 3.6,
    dept: 'SWE',
  });
  const [items, setItems] = useState([
    { id: 1, name: 'React 19 Handbook', price: 45, qty: 2 },
    { id: 2, name: 'Mechanical Keyboard', price: 80, qty: 1 },
    { id: 3, name: 'USB-C Hub', price: 25, qty: 1 },
  ]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const promoteGpa = () => {
    setStudent((prev) => ({
      ...prev,
      gpa: 4.0,
    }));
  };

  const changeQty = (id, delta) => {
    setItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // Derived values — computed fresh on every render from items state!
  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div
      style={{
        backgroundColor: isDark ? '#1a1a2e' : '#ffffff',
        color: isDark ? '#f8fafc' : '#0f172a',
        padding: '16px',
      }}
    >
      <button onClick={toggleTheme}>
        Switch to {isDark ? 'Light' : 'Dark'} Mode
      </button>

      <p>
        {student.name} ({student.dept}) — GPA: {student.gpa}{' '}
        <button onClick={promoteGpa}>Update GPA to 4.0</button>
      </p>

      <h2>Shopping Cart ({totalItems} items)</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.name} — ${item.price} x {item.qty}{' '}
              <button onClick={() => changeQty(item.id, 1)}>+</button>
              <button onClick={() => changeQty(item.id, -1)}>-</button>
            </li>
          ))}
        </ul>
      )}
      <h3>Derived Total: ${totalPrice}</h3>
    </div>
  );
}
