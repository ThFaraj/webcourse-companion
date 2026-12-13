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
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required.';
    if (!form.email.includes('@') || !form.email.includes('.')) {
      errs.email = 'Enter a valid university email.';
    }
    if (form.password.length < 8) {
      errs.password = 'Password must be at least 8 characters.';
    }
    if (!form.dept) errs.dept = 'Please select a department.';
    if (!form.agree) errs.agree = 'You must accept the terms.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section style={{ padding: '16px', border: '1px solid #16a34a', borderRadius: '8px' }}>
        <h2>Registration Successful!</h2>
        <p>
          Thank you, <strong>{form.name}</strong> ({form.role.toUpperCase()} — {form.dept}).
        </p>
        <p>Confirmation sent to: {form.email}</p>
        <button type="button" onClick={handleReset}>
          Register Another
        </button>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Campus Student Registration</h2>

      <div>
        <label htmlFor="reg-name">Full Name</label>
        <input
          id="reg-name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p style={{ color: 'crimson' }}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="reg-email">Email</label>
        <input
          id="reg-email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p style={{ color: 'crimson' }}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="reg-password">Password</label>
        <input
          id="reg-password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && <p style={{ color: 'crimson' }}>{errors.password}</p>}
      </div>

      <div>
        <label htmlFor="reg-dept">Department</label>
        <select id="reg-dept" name="dept" value={form.dept} onChange={handleChange}>
          <option value="">-- Choose Department --</option>
          <option value="SWE">Software Engineering (SWE)</option>
          <option value="CS">Computer Science (CS)</option>
          <option value="IS">Information Systems (IS)</option>
        </select>
        {errors.dept && <p style={{ color: 'crimson' }}>{errors.dept}</p>}
      </div>

      <fieldset>
        <legend>Academic Role</legend>
        {['student', 'staff', 'faculty'].map((r) => (
          <label key={r} style={{ marginRight: '12px' }}>
            <input
              type="radio"
              name="role"
              value={r}
              checked={form.role === r}
              onChange={handleChange}
            />{' '}
            {r}
          </label>
        ))}
      </fieldset>

      <div>
        <label htmlFor="reg-bio">Short Bio</label>
        <textarea
          id="reg-bio"
          name="bio"
          rows={3}
          value={form.bio}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
          />{' '}
          I agree to the Honor Code & Terms
        </label>
        {errors.agree && <p style={{ color: 'crimson' }}>{errors.agree}</p>}
      </div>

      <button type="submit">Register</button>
    </form>
  );
}
