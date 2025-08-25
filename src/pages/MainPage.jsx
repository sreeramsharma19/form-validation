import React from 'react';
import { useFormik } from 'formik';
import { signUpSchema } from '../schemas/Index'; // Make sure this path is correct

// Import the new CSS file
// import './MainPage.css';

const initialValues = {
  name: '',
  email: '',
  password: '',
  confirm_password: '',
};

function MainPage() {
  const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({
    initialValues: initialValues,
    validationSchema: signUpSchema,
    onSubmit: (values, action) => {
      console.log(values);
      // It's good practice to reset the form after submission
      action.resetForm();
    },
  });

  return (
    <div className="registration-page">
      <div className="light-container">
        <div className="form-header">
          <h2>Create Account</h2>
          <p>Join us and start your journey today</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* --- Name Input --- */}
          <div className="form-group">
            <input
              type="text"
              autoComplete="off"
              name="name"
              id="name"
              placeholder="Full Name"
              className="form-input"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.name && touched.name ? (
              <p className="form-error">{errors.name}</p>
            ) : null}
          </div>

          {/* --- Email Input --- */}
          <div className="form-group">
            <input
              type="email"
              autoComplete="off"
              name="email"
              id="email"
              placeholder="Email Address"
              className="form-input"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.email && touched.email ? (
              <p className="form-error">{errors.email}</p>
            ) : null}
          </div>

          {/* --- Password Input --- */}
          <div className="form-group">
            <input
              type="password"
              autoComplete="off"
              name="password"
              id="password"
              placeholder="Password"
              className="form-input"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.password && touched.password ? (
              <p className="form-error">{errors.password}</p>
            ) : null}
          </div>

          {/* --- Confirm Password Input --- */}
          <div className="form-group">
            <input
              type="password"
              autoComplete="off"
              name="confirm_password"
              id="confirm_password"
              placeholder="Confirm Password"
              className="form-input"
              value={values.confirm_password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.confirm_password && touched.confirm_password ? (
              <p className="form-error">{errors.confirm_password}</p>
            ) : null}
          </div>
          
          <button type="submit" className="submit-btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default MainPage;