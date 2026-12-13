// App.jsx — the root component. Vite's main.jsx renders <App /> into <div id="root">.
// TODO 5: import the default exports Header and Footer, and — in ONE line — the default export
//         CourseCard together with the named export UNIVERSITY:
//         import CourseCard, { UNIVERSITY } from './components/CourseCard';
import './App.css';

const student = { name: 'Ahmed Al-Farsi', id: '443100123' };

// TODO 6: render this array with .map() — one <CourseCard /> per course, each with a unique key={c.code}
const courses = [
  { code: 'WEB101', title: 'Web Application Development', credits: 3 },
  { code: 'SWE321', title: 'Software Design and Architecture', credits: 3 },
  { code: 'SWE499', title: 'Capstone Project Preparation', credits: 2 },
];

export default function App() {
  // TODO 7: show the current year in the banner — calculate it with new Date().getFullYear()
  return (
    <>
      {/* TODO 8: put <Header /> here */}
      <main className="spa-main">
        <section className="profile-banner">
          <h2>Welcome, {student.name}</h2>
          <p>Student ID: {student.id}</p>
          {/* TODO 9: a line like "Example University · 2026" using UNIVERSITY and the year */}
        </section>
        {/* the course cards go here */}
      </main>
      {/* and <Footer /> here */}
    </>
  );
}
