import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginCustomer } from '../../services/authService';
import { useAppContext } from '../../context/AppContext';
import { validateEmail, validatePassword } from '../../validators/customerValidator';
import './Login.css';

 
const Login: React.FC = () => {
      const navigate = useNavigate();
      const { setCurrentUser, refreshCartCount } = useAppContext();
 
 
 const [formData, setFormData] = useState({ email: '', password: '' });
     const [errors, setErrors] = useState({ email: '', password: '' });
     const [touched, setTouched] = useState({ email: false, password: false });
     const [serverMessage, setServerMessage] = useState('');
     const [serverSuccess, setServerSuccess] = useState(false);
   
 
   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
       setFormData((prev) => ({ ...prev, [name]: value }));
       if (touched[name as keyof typeof touched]) {
          validateField(name, value);
    
       }
       setServerMessage('');
  };
   
 
   const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
       setTouched((prev) => ({ ...prev, [name]: true }));
       validateField(name, value);
  };
   
 
   const validateField = (name: string, value: string) => {
        let error = '';
        if (name === 'email') error = validateEmail(value);
        if (name === 'password') error = validatePassword(value);
        setErrors((prev) => ({ ...prev, [name]: error }));
  };
   
 
   const validateAll = (): boolean => {
        const emailErr = validateEmail(formData.email);
        const passErr = validatePassword(formData.password);
        setErrors({ email: emailErr, password: passErr });
       setTouched({ email: true, password: true });
       return !emailErr && !passErr;
  };
   
 
   const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateAll()) return;
        const result = loginCustomer(formData.email, formData.password);
        setServerMessage(result.message);
        setServerSuccess(result.success);
        if (result.success && result.customer) {
          setCurrentUser(result.customer);
          refreshCartCount();
          setTimeout(() => navigate('/home'), 600);
    
       }
  };
   
 
   const handleReset = () => {
        setFormData({ email: '', password: '' });
       setErrors({ email: '', password: '' });
       setTouched({ email: false, password: false });
       setServerMessage('');
  };
   
 
 return (
        <div className="auth-wrapper">
          <div className="auth-illustration">
            <div className="auth-store-icon">🏪</div>
           <div className="auth-shopper-icon">👩</div>
         </div>
   
 
       <div className="auth-form-card">
                <div className="auth-logo">
                  <span className="ekart-logo-e">e</span>
                 <span className="ekart-logo-kart">kart</span>
               </div>
               <h2 className="auth-form-title">LOGIN</h2>
       
 
         <form onSubmit={handleSubmit} noValidate>
                      <div className="form-group">
                        <input
                       type="email"
                       name="email"
                       className={`form-control ekart-input ${
                            touched.email && errors.email ? 'input-error' : ''
            
                       }`}
                       placeholder="Email ID"
                       value={formData.email}
                       onChange={handleChange}
                       onBlur={handleBlur}
                     />
                     {touched.email && errors.email && (
                          <div className="validation-msg">
                            {errors.email.split('\n').map((msg, i) => (
                              <div key={i}>{msg}</div>
                        ))}
                       </div>
                    )}
                   </div>
         
 
           <div className="form-group">
                        <input
                         type="password"
                         name="password"
                         className={`form-control ekart-input ${
                            touched.password && errors.password ? 'input-error' : ''
            
                         }`}
                         placeholder="Password"
                         value={formData.password}
                         onChange={handleChange}
                         onBlur={handleBlur}
                       />
                       {touched.password && errors.password && (
                          <div className="validation-msg">{errors.password}</div>
                    )}
                     </div>
           
 
           {serverMessage && (
                        <div className={`server-message ${serverSuccess ? 'success' : 'error'}`}>
                          {serverMessage}
                        </div>
                  )}
           
 
           <div className="auth-actions">
                        <button type="submit" className="btn-auth-primary">
                          Login
                        </button>
                       <button type="button" className="btn-auth-reset" onClick={handleReset}>
                          Reset
                        </button>
                     </div>
                   </form>
           
 
         <div className="auth-redirect">
                      Don't have an account?{' '}
                      <Link to="/register" className="auth-link">
                     Register here
                   </Link>
                 </div>
               </div>
             </div>
           );
         };
         
 
 export default Login;
 
 