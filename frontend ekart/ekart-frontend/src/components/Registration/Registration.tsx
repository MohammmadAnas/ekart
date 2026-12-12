import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerCustomer } from '../../services/authService';
import {
    validateName,
    validateEmail,
    validatePhoneNumber,
    validateAddress,
    validatePassword,
    validateConfirmPassword,

} from '../../validators/customerValidator';

import './Registration.css';


interface FormData {
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
    password: string;
    confirmPassword: string;

}


interface FormErrors {
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
    password: string;
    confirmPassword: string;

}


const initialForm: FormData = {
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    password: '',
    confirmPassword: '',

};


const initialErrors: FormErrors = {
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    password: '',
    confirmPassword: '',

};


const Registration: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<FormData>(initialForm);
    const [errors, setErrors] = useState<FormErrors>(initialErrors);
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [serverMessage, setServerMessage] = useState('');
    const [serverSuccess, setServerSuccess] = useState(false);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (touched[name]) validateField(name, value);
        setServerMessage('');
    };


    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        validateField(name, value);
    };


    const validateField = (name: string, value: string) => {
        let error = '';
        switch (name) {
            case 'name': error = validateName(value); break;
            case 'email': error = validateEmail(value); break;
            case 'phoneNumber': error = validatePhoneNumber(value); break;
            case 'address': error = validateAddress(value); break;
            case 'password': error = validatePassword(value); break;
            case 'confirmPassword': error = validateConfirmPassword(formData.password, value); break;

        }
        setErrors((prev) => ({ ...prev, [name]: error }));
    };


    const validateAll = (): boolean => {
        const newErrors: FormErrors = {
            name: validateName(formData.name),
            email: validateEmail(formData.email),
            phoneNumber: validatePhoneNumber(formData.phoneNumber),
            address: validateAddress(formData.address),
            password: validatePassword(formData.password),
            confirmPassword: validateConfirmPassword(formData.password, formData.confirmPassword),

        };
        setErrors(newErrors);
        setTouched({ name: true, email: true, phoneNumber: true, address: true, password: true, confirmPassword: true });
        return Object.values(newErrors).every((e) => e === '');
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateAll()) return;
        const result = registerCustomer({
            name: formData.name,
            email: formData.email,
            phoneNumber: formData.phoneNumber,
            address: formData.address,
            password: formData.password,

        });
        setServerMessage(result.message);
        setServerSuccess(result.success);
        if (result.success) setTimeout(() => navigate('/login'), 2000);
    };


    const handleReset = () => {
        setFormData(initialForm);
        setErrors(initialErrors);
        setTouched({});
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
                <h2 className="auth-form-title">REGISTRATION</h2>


                <form onSubmit={handleSubmit} noValidate>
                    {/* Name */}
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">Name</label>
                        <input type="text" name="name"
                            className={`form-control ekart-input ${touched.name && errors.name ? 'input-error' : ''}`}
                            placeholder="Enter your Name"
                            value={formData.name}
                            onChange={handleChange} onBlur={handleBlur} />
                        {touched.name && errors.name && <div className="validation-msg">{errors.name}</div>}
                    </div>


                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email" className="form-label">Email ID</label>
                        <input type="email" name="email"
                            className={`form-control ekart-input ${touched.email && errors.email ? 'input-error' : ''}`}
                            placeholder="Enter your Email ID"
                            value={formData.email}
                            onChange={handleChange} onBlur={handleBlur} />
                        {touched.email && errors.email && <div className="validation-msg">{errors.email}</div>}
                    </div>


                    {/* Phone */}
                    <div className="form-group">
                        <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                        <input type="text" name="phoneNumber"
                            className={`form-control ekart-input ${touched.phoneNumber && errors.phoneNumber ? 'input-error' : ''}`}
                            placeholder="Enter your Phone Number"
                            value={formData.phoneNumber}
                            onChange={handleChange} onBlur={handleBlur} />
                        {touched.phoneNumber && errors.phoneNumber && <div className="validation-msg">{errors.phoneNumber}</div>}
                    </div>


                    {/* Address */}
                    <div className="form-group">
                        <label htmlFor="address" className="form-label">Address</label>
                        <input type="text" name="address"
                            className={`form-control ekart-input ${touched.address && errors.address ? 'input-error' : ''}`}
                            placeholder="Enter your Address"
                            value={formData.address}
                            onChange={handleChange} onBlur={handleBlur} />
                        {touched.address && errors.address && <div className="validation-msg">{errors.address}</div>}
                    </div>


                    {/* Password */}
                    <div className="form-group">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" name="password"
                            className={`form-control ekart-input ${touched.password && errors.password ? 'input-error' : ''}`}
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange} onBlur={handleBlur} />
                        {touched.password && errors.password && <div className="validation-msg">{errors.password}</div>}
                    </div>


                    {/* Confirm Password */}
                    <div className="form-group">
                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                        <input type="password" name="confirmPassword"
                            className={`form-control ekart-input ${touched.confirmPassword && errors.confirmPassword ? 'input-error' : ''}`}
                            placeholder="Enter Password again to confirm"
                            value={formData.confirmPassword}
                            onChange={handleChange} onBlur={handleBlur} />
                        {touched.confirmPassword && errors.confirmPassword && <div className="validation-msg">{errors.confirmPassword}</div>}
                    </div>


                    {serverMessage && (
                        <div className={`server-message ${serverSuccess ? 'success' : 'error'}`}>
                            {serverMessage}
                        </div>
                    )}


                    <div className="auth-actions">
                        <button type="submit" className="btn-auth-primary">Register</button>
                        <button type="button" className="btn-auth-reset" onClick={handleReset}>Reset</button>
                    </div>
                </form>


                <div className="auth-redirect">
                    Are you a registered user?{' '}
                    <Link to="/login" className="auth-link">Login here</Link>
                </div>
            </div>
        </div>
    );
};


export default Registration;
