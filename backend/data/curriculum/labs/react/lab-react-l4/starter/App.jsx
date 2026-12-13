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

  // TODO 1: Toggle isDark using functional updater prev => !prev
  const toggleTheme = () => {};

  // TODO 2: Update ONLY student.gpa to 4.0 using object spread
  const promoteGpa = () => {};

  // TODO 3: Adjust item qty by delta (+1 or -1) immutably; remove if qty <= 0
  const changeQty = (id, delta) => {};

  // TODO 4: Compute derived totalItems and totalPrice WITHOUT extra useState!
  const totalItems = 0;
  const totalPrice = 0;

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
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} — ${item.price} x {item.qty}{' '}
            <button onClick={() => changeQty(item.id, 1)}>+</button>
            <button onClick={() => changeQty(item.id, -1)}>-</button>
          </li>
        ))}
      </ul>
      <h3>Derived Total: ${totalPrice}</h3>
    </div>
  );
}
