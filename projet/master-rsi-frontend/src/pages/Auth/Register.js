import { Formik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Form, Input, Button, ErrorMessage } from '../../components/ui/FormComponents';
import { useState } from 'react';
import api from '../../api/axiosConfig';

const registerSchema = Yup.object().shape({
  nom: Yup.string()
    .required('Full name is required')
    .max(20, 'Name must be 20 characters or less'),
  login: Yup.string()
    .required('Username is required')
    .min(4, 'Username must be at least 4 characters')
    .max(20, 'Username must be 20 characters or less'),
  pass: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .max(256, 'Password must be 256 characters or less'),
  pass_confirmation: Yup.string()
    .oneOf([Yup.ref('pass'), null], 'Passwords must match')
    .required('Password confirmation is required'),
});

export default function Register() {
  const { login, setError } = useAuth();
  const navigate = useNavigate();
  const [formError, setFormError] = useState('');

  const handleSubmit = async (values, { setSubmitting, setErrors }) => {
    console.log('Form Values:', values); // <-- Ajoute cette ligne pour vérifier les valeurs

    setFormError('');
    setError('');

    try {
      // Envoie les valeurs directement
      const registerResponse = await api.post('/register', values);

      // Essaye de se connecter après l'inscription
      try {
        await login({
          login: values.login,
          pass: values.pass
        });
        navigate('/');
      } catch (loginError) {
        console.error('Auto-login failed:', loginError);
        navigate('/login');
      }
    } catch (error) {
      console.error('Registration failed:', error);

      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.data?.message) {
        setFormError(error.response.data.message);
      } else {
        setFormError('Registration failed. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      {formError && <div className="form-error">{formError}</div>}

      <Formik
        initialValues={{
          nom: '',
          login: '',
          pass: '',
          pass_confirmation: '',
        }}
        validationSchema={registerSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, handleSubmit, handleChange, values, errors, touched }) => (
          <Form onSubmit={handleSubmit}>
            <Input
              name="nom"
              type="text"
              placeholder="Full Name"
              value={values.nom}
              onChange={handleChange}
              hasError={errors.nom && touched.nom}
            />
            <ErrorMessage name="nom" $as="div" />

            <Input
              name="login"
              type="text"
              placeholder="Username"
              value={values.login}
              onChange={handleChange}
              hasError={errors.login && touched.login}
            />
            <ErrorMessage name="login" $as="div" />

            <Input
              name="pass"
              type="password"
              placeholder="Password"
              value={values.pass}
              onChange={handleChange}
              hasError={errors.pass && touched.pass}
            />
            <ErrorMessage name="pass" $as="div" />

            <Input
              name="pass_confirmation"
              type="password"
              placeholder="Confirm Password"
              value={values.pass_confirmation}
              onChange={handleChange}
              hasError={errors.pass_confirmation && touched.pass_confirmation}
            />
            <ErrorMessage name="pass_confirmation" $as="div" />

            <Button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? 'Registering...' : 'Register'}
            </Button>
          </Form>
        )}
      </Formik>

    </div>
  );
}