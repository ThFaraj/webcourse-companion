// components/Header.jsx
import { UNIVERSITY } from './CourseCard'; // named import → curly braces

// A component is a function whose name starts with a CAPITAL letter and returns JSX.
export default function Header() {
  return (
    <header className="spa-header">
      <h1>{UNIVERSITY} — Student Portal</h1>
    </header>
  );
}
