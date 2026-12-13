// App.jsx — the root component. Vite's main.jsx renders <App /> into <div id="root">.
import Header from './components/Header';
import Footer from './components/Footer';
import CourseCard, { UNIVERSITY } from './components/CourseCard'; // default + named in one line
import './App.css';

const student = { name: 'Ahmed Al-Farsi', id: '443100123' };

const courses = [
  { code: 'WEB101', title: 'Web Application Development', credits: 3 },
  { code: 'SWE321', title: 'Software Design and Architecture', credits: 3 },
  { code: 'SWE499', title: 'Capstone Project Preparation', credits: 2 },
];

export default function App() {
  const year = new Date().getFullYear(); // any JavaScript expression can go inside { }

  // A Fragment <>...</> returns several siblings without adding an extra element to the page
  return (
    <>
      <Header />
      <main className="spa-main">
        <section className="profile-banner">
          <h2>Welcome, {student.name}</h2>
          <p>Student ID: {student.id}</p>
          <p>
            {UNIVERSITY} · {year}
          </p>
        </section>
        <div className="course-grid">
          {courses.map((c) => (
            <CourseCard key={c.code} code={c.code} title={c.title} credits={c.credits} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
