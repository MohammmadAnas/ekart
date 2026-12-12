import { useState } from 'react';

import { useNavigate, Link } from 'react-router-dom';

import { registerUser } from '../services/authService';

import { toast } from 'react-toastify';

const RegisterPage = () => {

  const [form, setForm] = useState<any>({

    emailId: "",

    name: "", password: "",

    newPassword: "", phoneNumber: "", address: ""


 

  });

  const [errors, setErrors] = useState<any>({});

  const [loading, setLoading] = useState(false);

  const PASS_RULE_MSG = 'Min 8 chars: 1 uppercase, 1 lowercase, 1 digit, 1 special char';

  const PASS_RULE_MSG1 = 'Passwords do not match';

  const navigate = useNavigate();

  const validate = () => {

    const errs: Record<string, string> = {};

    if (form.emailId.length<254 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailId)) errs.emailId = 'Please provide a valid email';

   

    if (!/^[A-Za-z]+(\s[A-Za-z]+)*$/.test(form.name)) errs.name = 'Alphabets only, single space between words';

    if (!/^\d{10}$/.test(form.phoneNumber)) errs.phoneNumber = 'Exactly 10 digits required';

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(form.password))

      errs.password = PASS_RULE_MSG;

    if (form.password !== form.newPassword) errs.newPassword = PASS_RULE_MSG1;

    if (!form.address.trim()) errs.address = 'Address is required';

    setErrors(errs);

    return Object.keys(errs).length === 0;

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {

      await registerUser(form);

      toast.success('Registration successful! Please login.');

      navigate('/login');


 

    } catch (err) {

      const msg = err.response?.data?.message || 'Registration failed.';

      toast.error(msg);


 

    } finally {

      setLoading(false);


 

    }

  };

  const fields = [

    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },

    { key: 'emailId', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },

    { key: 'phoneNumber', label: 'Phone Number', type: 'tel', placeholder: '9876543210' },

    { key: 'address', label: 'Address', type: 'text', placeholder: '123 Main Street, City' },

    { key: 'password', label: 'Password', type: 'password', placeholder: 'Min 8 chars with special character' },

    { key: 'newPassword', label: 'Confirm Password', type: 'password', placeholder: 'Re-enter password' },


 

  ];

  return (

    <div className="auth-container">

      <div className="auth-card" style={{ maxWidth: '500px' }}>

        <div className="auth-header">

          <h1 className="auth-brand">EKart</h1>

          <p className="auth-subtitle">Create your account</p>

        </div>

        <form onSubmit={handleSubmit}>

          {fields.map(f => (

            <div key={f.key} className="mb-3">

              <div className="form-floating">

                <input type={f.type} className={`form-control auth-input ${errors[f.key] ? 'is-invalid' : ''}`}

                  id={`reg-${f.key}`} placeholder={f.placeholder} value={form[f.key]}

                  onChange={e => setForm({ ...form, [f.key]: e.target.value })} required />

                <label htmlFor={`reg-${f.key}`}>{f.label}</label>

              </div>

              {errors[f.key] && <small className="text-danger ms-1">{errors[f.key]}</small>}

            </div>

          ))}

          <button type="submit" className="btn auth-btn w-100 mt-2" disabled={loading}>

            {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}

            {loading ? 'Creating Account...' : 'Create Account'}

          </button>

        </form>

        <p className="text-center mt-4" style={{ color: '#666' }}>

          Already have an account?{' '}

          <Link to="/login" className="auth-link">Login here</Link>

        </p>

      </div>

    </div>

  );

};


 

export default RegisterPage;