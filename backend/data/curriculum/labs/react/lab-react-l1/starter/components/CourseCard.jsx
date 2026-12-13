// components/CourseCard.jsx
// TODO 1: add a NAMED export next to the default one:  export const UNIVERSITY = 'Example University';
//
// This component has 3 JSX bugs. As soon as App.jsx imports it, the Preview shows the error
// until you fix them all:
//   1. JSX uses className, not class
//   2. every tag must be closed — <hr> must be written <hr />
//   3. a component must return ONE root element (wrap the siblings in <article className="course-card">,
//      or in a Fragment <>...</> if you don't want an extra element)
// TODO 4: after fixing the bugs, show the type: "Core" when credits >= 3, otherwise "Elective"
//         (inside { } you can use a ternary  condition ? a : b  — but not an if statement)

export default function CourseCard({ code, title, credits }) {
  return (
    <h3 class="course-title">{code}: {title}</h3>
    <hr>
    <p>Credits: {credits}</p>
  );
}
