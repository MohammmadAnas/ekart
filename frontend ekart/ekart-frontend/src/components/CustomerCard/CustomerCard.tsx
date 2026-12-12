import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import { addCard } from '../../services/cardService';
import { useAppContext } from '../../context/AppContext';
import {
    validateCardType,
    validateCardNumber,
    validateCVV,
    validateNameOnCard,
    validateExpiryDate,

} from '../../validators/cardValidator';
import './CustomerCard.css';


interface CardForm {
    cardType: string;
    cardNumber: string;
    cvv: string;
    nameOnCard: string;
    expiryDate: string;

}


interface CardErrors {
    cardType: string;
    cardNumber: string;
    cvv: string;
    nameOnCard: string;
    expiryDate: string;

}


const initialForm: CardForm = {
    cardType: '',
    cardNumber: '',
    cvv: '',
    nameOnCard: '',
    expiryDate: '',

};


const initialErrors: CardErrors = {
    cardType: '',
    cardNumber: '',
    cvv: '',
    nameOnCard: '',
    expiryDate: '',

};


const CustomerCard: React.FC = () => {
    const navigate = useNavigate();
    const { currentUser } = useAppContext();
    const [formData, setFormData] = useState<CardForm>(initialForm);
    const [errors, setErrors] = useState<CardErrors>(initialErrors);
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [serverMessage, setServerMessage] = useState('');
    const [serverSuccess, setServerSuccess] = useState(false);


    const validateField = (name: string, value: string) => {
        let error = '';
        switch (name) {
            case 'cardType': error = validateCardType(value); break;
            case 'cardNumber': error = validateCardNumber(value); break;
            case 'cvv': error = validateCVV(value); break;
            case 'nameOnCard': error = validateNameOnCard(value); break;
            case 'expiryDate': error = validateExpiryDate(value); break;

        }
        setErrors((prev) => ({ ...prev, [name]: error }));
    };


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>

    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (touched[name]) validateField(name, value);
        setServerMessage('');
    };


    const handleBlur = (
        e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>

    ) => {
        const { name, value } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        validateField(name, value);
    };


    const validateAll = (): boolean => {
        const newErrors: CardErrors = {
            cardType: validateCardType(formData.cardType),
            cardNumber: validateCardNumber(formData.cardNumber),
            cvv: validateCVV(formData.cvv),
            nameOnCard: validateNameOnCard(formData.nameOnCard),
            expiryDate: validateExpiryDate(formData.expiryDate),

        };
        setErrors(newErrors);
        setTouched({
            cardType: true, cardNumber: true, cvv: true,
            nameOnCard: true, expiryDate: true,

        });
        return Object.values(newErrors).every((e) => e === '');
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateAll() || !currentUser) return;
        const result = addCard(currentUser.email, formData);
        setServerMessage(result.message);
        setServerSuccess(result.success);
        if (result.success) {
            setFormData(initialForm);
            setTouched({});
            setErrors(initialErrors);
        }
    };


    const handleReset = () => {
        setFormData(initialForm);
        setErrors(initialErrors);
        setTouched({});
        setServerMessage('');
    };


    return (
        <div className="card-page-wrapper">
            <Navbar />
            <div className="card-page-content">
                <div className="card-form-card">
                    <div className="auth-logo">
                        <span className="ekart-logo-e">e</span>
                        <span className="ekart-logo-kart">kart</span>
                    </div>
                    <h3 className="card-form-title">Save your Card</h3>


                    <form onSubmit={handleSubmit} noValidate>
                        <div className="form-group">
                            <label className="form-label" htmlFor='cardType'>Card Type</label>
                            <select
                                name="cardType"
                                className={`form-control ekart-select ${touched.cardType && errors.cardType ? 'input-error' : ''

                                    }`}
                                value={formData.cardType}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            >
                                <option value="">-- Choose Card Type --</option>
                                <option value="Credit Card">Credit Card</option>
                                <option value="Debit Card">Debit Card</option>
                            </select>
                            {touched.cardType && errors.cardType && (
                                <div className="validation-msg">{errors.cardType}</div>
                            )}
                        </div>


                        <div className="form-group">
                            <label htmlFor='cardNumber' className="form-label">Card Number</label>
                            <input
                                type="text"
                                name="cardNumber"
                                maxLength={16}
                                className={`form-control ekart-input ${touched.cardNumber && errors.cardNumber ? 'input-error' : ''

                                    }`}
                                placeholder="Enter your Card Number"
                                value={formData.cardNumber}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {touched.cardNumber && errors.cardNumber && (
                                <div className="validation-msg">{errors.cardNumber}</div>
                            )}
                        </div>


                        <div className="form-group">
                            <label htmlFor='cvv' className="form-label">CVV</label>
                            <input
                                type="password"
                                name="cvv"
                                maxLength={3}
                                className={`form-control ekart-input ${touched.cvv && errors.cvv ? 'input-error' : ''

                                    }`}
                                placeholder="Enter your CVV"
                                value={formData.cvv}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {touched.cvv && errors.cvv && (
                                <div className="validation-msg">{errors.cvv}</div>
                            )}
                        </div>


                        <div className="form-group">
                            <label htmlFor='nameOnCard' className="form-label">Name on Card</label>
                            <input
                                type="text"
                                name="nameOnCard"
                                className={`form-control ekart-input ${touched.nameOnCard && errors.nameOnCard ? 'input-error' : ''

                                    }`}
                                placeholder="Enter your Name on Card"
                                value={formData.nameOnCard}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {touched.nameOnCard && errors.nameOnCard && (
                                <div className="validation-msg">{errors.nameOnCard}</div>
                            )}
                        </div>


                        <div className="form-group">
                            <label htmlFor='expiryDate' className="form-label">Expiry Date</label>
                            <input
                                type="date"
                                name="expiryDate"
                                className={`form-control ekart-input ${touched.expiryDate && errors.expiryDate ? 'input-error' : ''

                                    }`}
                                value={formData.expiryDate}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {touched.expiryDate && errors.expiryDate && (
                                <div className="validation-msg">{errors.expiryDate}</div>
                            )}
                        </div>


                        {serverMessage && (
                            <div className={`server-message ${serverSuccess ? 'success' : 'error'}`}>
                                {serverMessage}
                            </div>
                        )}


                        <div className="auth-actions">
                            <button type="submit" className="btn-auth-primary">Save</button>
                            <button type="button" className="btn-auth-reset" onClick={handleReset}>
                                Reset
                            </button>
                        </div>
                    </form>


                    <div className="auth-redirect">
                        Want to Place Order?{' '}
                        <button
                            className="auth-link" style={{ cursor: 'pointer' }}
                            onClick={() => navigate('/place-order')}
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default CustomerCard;

