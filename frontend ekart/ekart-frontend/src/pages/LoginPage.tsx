import { useState } from 'react';

import { useNavigate, Link } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import { loginUser } from '../services/authService';

import { toast } from 'react-toastify';


 

const LoginPage = () => {

  const [form, setForm] = useState({ emailId: '', password: '' });

  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await loginUser(form);

      login(response.data, response.token);

      console.log(response.data);

      console.log(response.token + "token");

      toast.success('Login successful! Welcome back, ' + response.data.name);

      navigate('/home');

    } catch (err) {

      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.';

      toast.error(msg);


 

    } finally {

      setLoading(false);


 

    }

  };


 

  return (

    <div className="auth-container">

      <div className="auth-card">

        <div className="auth-header">

          <h1 className="auth-brand">EKart</h1>

          <p className="auth-subtitle">Sign in to your account</p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-floating mb-3">

            <input type="email" className="form-control auth-input" id="loginEmail"

              placeholder="Email" value={form.emailId}

              onChange={e => setForm({ ...form, emailId: e.target.value })} required />

            <label htmlFor="loginEmail">Email Address</label>

          </div>

          <div className="form-floating mb-4">

            <input type="password" className="form-control auth-input" id="loginPassword"

              placeholder="Password" value={form.password}

              onChange={e => setForm({ ...form, password: e.target.value })} required />

            <label htmlFor="loginPassword">Password</label>

          </div>

          <button type="submit" className="btn auth-btn w-100" disabled={loading}>

            {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}

            {loading ? 'Signing in...' : 'Sign In'}

          </button>

        </form>

        <p className="text-center mt-4" style={{ color: '#666' }}>

          Don&apos;t have an account?{' '}

          <Link to="/register" className="auth-link">Register here</Link>

        </p>

      </div>

    </div>


 

  );

};


 

export default LoginPage;