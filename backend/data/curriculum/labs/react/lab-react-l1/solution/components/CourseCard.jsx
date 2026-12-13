// components/CourseCard.jsx
// A file can have ONE default export and any number of NAMED exports.
export const UNIVERSITY = 'Example University';

// Props arrive as one object; destructuring { code, title, credits } unpacks it.
export default function CourseCard({ code, title, credits }) {
  return (
    <article className="course-card">
      <h3 className="course-title">
        {code}: {title}
      </h3>
      <hr />
      <p>Credits: {credits}</p>
      <p>Type: {credits >= 3 ? 'Core' : 'Elective'}</p>
    </article>
  );
}
