import { Formik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const loginSchema = Yup.object().shape({
  login: Yup.string().required('Username is required'),
  pass: Yup.string().required('Password is required'),
});

export default function Login() {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitError('');
    try {
      const response = await axios.post('http://localhost:8000/api/login', values); // adapte l’URL si nécessaire
      localStorage.setItem('token', response.data.access_token);
      navigate('/');
    } catch (error) {
      console.error('Login failed:', error);
      setSubmitError(error.response?.data?.message || 'Login failed. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <div className="login-container">
      <h2 className="title">Login</h2>
      {submitError && <div className="error-message">{submitError}</div>}

      <Formik
        initialValues={{ login: '', pass: '' }}
        validationSchema={loginSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, handleChange, handleSubmit, isSubmitting }) => (
          <form onSubmit={handleSubmit} className="form">
            <input
              name="login"
              type="text"
              placeholder="Username or Email"
              value={values.login}
              onChange={handleChange}
              className={errors.login && touched.login ? 'input error' : 'input'}
            />
            {errors.login && touched.login && <div className="error-text">{errors.login}</div>}

            <input
              name="pass"
              type="password"
              placeholder="Password"
              value={values.pass}
              onChange={handleChange}
              className={errors.pass && touched.pass ? 'input error' : 'input'}
            />
            {errors.pass && touched.pass && <div className="error-text">{errors.pass}</div>}

            <button type="submit" disabled={isSubmitting} className="button">
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
        )}
      </Formik>

      <style jsx="true">{`
        .login-container {
          max-width: 400px;
          margin: 40px auto;
          padding: 20px;
          background: #f9f9f9;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          text-align: center;
        }
        .title {
          margin-bottom: 20px;
        }
        .form {
          display: flex;
          flex-direction: column;
        }
        .input {
          padding: 10px;
          margin-bottom: 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        .input.error {
          border-color: red;
        }
        .error-text {
          color: red;
          font-size: 0.9em;
          margin-bottom: 10px;
        }
        .error-message {
          background: #ffe6e6;
          color: #cc0000;
          padding: 10px;
          margin-bottom: 15px;
          border-radius: 5px;
        }
        .button {
          padding: 10px;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        .button:disabled {
          background: #aaa;
        }
      `}</style>
    </div>
  );
}
