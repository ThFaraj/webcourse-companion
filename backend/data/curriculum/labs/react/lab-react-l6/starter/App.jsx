import { useState } from 'react';

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  dept: '',
  role: 'student',
  bio: '',
  agree: false,
};

export default function StudentRegistrationForm() {
  // TODO 1: Declare form (INITIAL_FORM), errors ({}), and submitted (false) states

  // TODO 2: Implement generic handleChange(e) supporting text/select/textarea/radio AND checkbox
  const handleChange = (e) => {};

  // TODO 3: Implement validate() returning an errors object for invalid fields
  const validate = () => {
    const errs = {};
    return errs;
  };

  // TODO 4: Implement handleSubmit(e) with e.preventDefault() + Object.keys(errs).length === 0 check
  const handleSubmit = (e) => {};

  // TODO 5: Implement handleReset() and render the "Registration Successful!" screen when submitted === true
  const handleReset = () => {};

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Campus Student Registration</h2>
      {/* Bind name, email, password, dept <select>, role radios, bio <textarea>, and agree checkbox */}
      <button type="submit">Register</button>
    </form>
  );
}
