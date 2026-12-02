import { useState } from 'react';
import { useNavigate, Link } from 'react-router';

import { signIn } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';


const SignInForm = () => {
  const {setUser} = useAuth()
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  function handleChange(event){
    setFormData({ ...formData, [event.target.name]: event.target.value });


  }

  async function handleSubmit(event){
    event.preventDefault();
    try {
      const signedInUser = await signIn(formData);

      setUser(signedInUser);
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not sign in. Please try again.');
    }
  };

  return (
    <main>
      <section className='auth-card'>
        <h1>Sign In</h1>
        <p className='error'>{error}</p>

        <form autoComplete='off' onSubmit={handleSubmit}>
          <div>
            <label htmlFor='username'>Username</label>
            <input
              type='text'
              autoComplete='off'
              id='username'
              value={formData.username}
              name='username'
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor='password'>Password</label>
            <input
              type='password'
              autoComplete='off'
              id='password'
              value={formData.password}
              name='password'
              onChange={handleChange}
              required
            />
          </div>
          <div className='auth-buttons'>
            <button type='submit'>Sign In</button>
            <button type='button' onClick={() => navigate('/')}>Cancel</button>
          </div>
        </form>

        <p className='auth-switch'>
          Don't have an account? <Link to='/sign-up'>Sign up</Link>
        </p>
      </section>
    </main>
  );
};

export default SignInForm;

