import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCard } from '../services/paymentService';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FiCreditCard, FiArrowLeft } from 'react-icons/fi';

 
const AddCardPage = () => {
      const [form, setForm] = useState({
        cardType: 'CREDIT_CARD', cardNumber: '', nameOnCard: '', cvv: '', expiryDate: ''
    
 
});
   
 
   const [errors, setErrors] = useState({});
     const [loading, setLoading] = useState(false);
     const { user } = useAuth() as any;
   
 
   const navigate = useNavigate();
   
 
   const validate = () => {
        const errs: Record<string, string> = {};
       if (!['CREDIT_CARD', 'DEBIT_CARD'].includes(form.cardType)) errs.cardType = 'Must be CREDIT or DEBIT';
   
 
   if (!/^\d{16}$/.test(form.cardNumber)) errs.cardNumber = 'Must be exactly 16 digits';
     
 
     if (!/^\d{3}$/.test(form.cvv)) errs.cvv = 'Must be exactly 3 digits';
     
 
     if (!/^[A-Za-z]+(\s[A-Za-z]+)*$/.test(form.nameOnCard) || form.nameOnCard.length > 50)
              errs.nameOnCard = 'Alphabets and spaces only, max 50 chars';
     
 
     if (!form.expiryDate || new Date(form.expiryDate) <= new Date())
              errs.expiryDate = 'Must be a future date';
     
 
     setErrors(errs);
     
 
     return Object.keys(errs).length === 0;
      };
     
 
     const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
    
 
    try {
              await addCard(user.emailId, { ...form, cvv: Number(form.cvv), customerEmailId: user.emailId });
           toast.success('Card added successfully!');
           navigate(-1);
     
 
    } catch (err) {
              toast.error(err.response?.data?.message || 'Failed to add card');
        
 
    } finally {
              setLoading(false);
        
 
    }
     
 
    };
     return (
        <div className="page-container">
          <div className="container">
            <button className="btn btn-outline-secondary mb-4 d-flex align-items-center gap-2"
              onClick={() => navigate(-1)} style={{ borderRadius: '20px' }}>
              <FiArrowLeft /> Back
           </button>
           <div className="row justify-content-center">
              <div className="col-md-6">
                <div className="cart-summary-card">
                  <div className="text-center mb-4">
                    <FiCreditCard size={36} style={{ color: '#0d6efd' }} />
                   <h3 className="mt-2">Add New Card</h3>
                 </div>
                 <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Card Type</label>
                     <select className="form-select auth-input" value={form.cardType}
                       onChange={e => setForm({ ...form, cardType: e.target.value })}>
                        <option value="CREDIT_CARD">Credit Card (10% discount)</option>
                       <option value="DEBIT_CARD">Debit Card (5% discount)</option>
                     </select>
                     {errors.cardType && <small className="text-danger">{errors.cardType}</small>}
                   </div>
                   <div className="form-floating mb-3">
                      <input type="text" className={`form-control auth-input ${errors.cardNumber ? 'is-invalid' : ''}`}
                       maxLength={16} placeholder="Card Number" value={form.cardNumber}
                       onChange={e => setForm({ ...form, cardNumber: e.target.value.replace(/\D/g, '') })} />
                     <label>Card Number (16 digits)</label>
                     {errors.cardNumber && <small className="text-danger">{errors.cardNumber}</small>}
                   </div>
                   <div className="form-floating mb-3">
                      <input type="text" className={`form-control auth-input ${errors.nameOnCard ? 'is-invalid' : ''}`}
                       maxLength={50} placeholder="Name on Card" value={form.nameOnCard}
                       onChange={e => setForm({ ...form, nameOnCard: e.target.value })} />
                     <label>Name on Card</label>
                     {errors.nameOnCard && <small className="text-danger">{errors.nameOnCard}</small>}
                   </div>
                   <div className="row g-3 mb-3">
                      <div className="col-6">
                        <div className="form-floating">
                          <input type="password" className={`form-control auth-input ${errors.cvv ? 'is-invalid' : ''}`}
                           maxLength={3} placeholder="CVV" value={form.cvv}
                           onChange={e => setForm({ ...form, cvv: e.target.value.replace(/\D/g, '') })} />
                         <label>CVV</label>
                       </div>
                       {errors.cvv && <small className="text-danger">{errors.cvv}</small>}
                     </div>
                     <div className="col-6">
                        <div className="form-floating">
                          <input type="date" className={`form-control auth-input ${errors.expiryDate ? 'is-invalid' : ''}`}
                           value={form.expiryDate} onChange={e => setForm({ ...form, expiryDate: e.target.value })} />
                         <label>Expiry Date</label>
                       </div>
                       {errors.expiryDate && <small className="text-danger">{errors.expiryDate}</small>}
                     </div>
                   </div>
                   <button type="submit" className="btn auth-btn w-100 mt-3" disabled={loading}>
                      {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                     {loading ? 'Adding Card...' : 'Add Card'}
                   </button>
                 </form>
               </div>
             </div>
           </div>
         </div>
       </div>
  );
};
   
 
   export default AddCardPage;