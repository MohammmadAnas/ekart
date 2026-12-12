import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCartProducts } from '../services/cartService';
import { getCardsByType } from '../services/paymentService';
import { placeOrder } from '../services/orderService';
import { makePayment } from '../services/paymentService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import { FiCreditCard, FiPlus, FiCheck } from 'react-icons/fi';

 
const PlaceOrderPage = () => {
      const [cartItems, setCartItems] = useState([]);
      const [creditCards, setCreditCards] = useState([]);
      const [debitCards, setDebitCards] = useState([]);
      const [selectedCard, setSelectedCard] = useState(null);
      const [cardType, setCardType] = useState('CREDIT_CARD');
      const [orderId, setOrderId] = useState(null);
      const [cvv, setCvv] = useState('');
      const [totalPrice, setTotalPrice] = useState(0);
      const [discount, setDiscount] = useState(0);
      const [step, setStep] = useState(1);
      const [loading, setLoading] = useState(false);
      const [showSuccess, setShowSuccess] = useState(false);
      const { user } = useAuth();
   const { resetCart } = useCart();
   const navigate = useNavigate();
   useEffect(() => {
        fetchData();

 
}, []);

 
   const fetchData = async () => {
        try {
          const cart = await getCartProducts(user.emailId);
          setCartItems(cart || []);
          console.log(cartItems);
          const total = (cart || []).reduce((sum, item) =>
            sum + (item.product?.price || 0) * item.quantity, 0);
          console.log("cart " + cart);
          console.log("products " + Array.isArray(cart));
          console.log("total " + total);
          setTotalPrice(total);

       } catch { toast.error('Failed to load cart'); }
       try { setCreditCards(await getCardsByType(user.emailId, 'CREDIT_CARD')); } catch { /* no credit cards */ }
       try { setDebitCards(await getCardsByType(user.emailId, 'DEBIT_CARD')); } catch { /* no debit cards */ }
  };
     const handleSelectCard = (card, type) => {
        setSelectedCard(card);
        setCardType(type);
        const disc = type === 'CREDIT_CARD' ? totalPrice * 0.10 : totalPrice * 0.05;
        setDiscount(disc);

 
};

 
   const deliveryDate = new Date();
     deliveryDate.setDate(deliveryDate.getDate() + 10);
     const handleConfirmOrder = async () => {
        setLoading(true);
        try {
          console.log(cardType);
          const result = await placeOrder({
            customerEmailId: user.emailId,
            paymentThrough: cardType,
            dateOfDelivery: deliveryDate.toISOString(),
            deliveryAddress: user.address || '123 Default Address',

 
});
             const id = result.match(/\d+/)?.[0];
             setOrderId(parseInt(id));
             setStep(3);
             toast.success('Order confirmed! Order ID: ' + id);
        } catch (err) {
              toast.error(err.response?.data?.message || 'Failed to place order');

 
    } finally {
              setLoading(false);

 
    }
      };

 
     const handlePay = async () => {
        if (cvv.length !== 3) { toast.error('CVV must be exactly 3 digits'); return; }
       setLoading(true);
       try {
          console.log(selectedCard);
          const result = await makePayment(user.emailId, orderId, {
            card: {
              cardId: selectedCard.cardId,
              cardNumber: selectedCard.cardNumber,
              cvv: parseInt(cvv)

           }
      });
         if (result.includes('temporarily unavailable')) {
            toast.error(result);

 
} else {
                setShowSuccess(true);
                resetCart();
                toast.success('Payment successful!');

 
    }
        } catch (err) {
              toast.error(err.response?.data?.message || 'Payment failed');

 
    } finally {
              setLoading(false);

 
    }
      };

 
     const cards = cardType === 'CREDIT_CARD' ? creditCards : debitCards;
     if (showSuccess) return (
        <div className="page-container">
          <div className="container text-center py-5">
            <div style={{ fontSize: '4rem' }}>✅</div>
           <h2 className="fw-bold mt-3">Payment Successful!</h2>
           <p>Order ID: <strong style={{ color: '#198754' }}>#{orderId}</strong></p>
           <p className="text-muted">
              Discount applied: ₹{discount.toLocaleString()} ({cardType === 'CREDIT' ? '10%' : '5%'} {cardType.toLowerCase()} card discount)
           </p>
           <p style={{ color: '#198754', fontSize: '1.5rem', fontWeight: 700 }}>
              Amount Paid: ₹{(totalPrice - discount).toLocaleString()}
           </p>
           <div className="d-flex justify-content-center gap-3 mt-4">
              <button className="btn auth-btn" onClick={() => navigate('/orders')}>View Orders</button>
             <button className="btn btn-outline-secondary" onClick={() => navigate('/home')}>Continue Shopping</button>
           </div>
         </div>
       </div>
  );

 
   return (
        <div className="page-container">
          <div className="container">
            <h2 className="fw-bold mb-4">Checkout</h2>
           {/* Step indicators */}
           <div className="d-flex justify-content-center gap-3 mb-5">
              {['Select Card', 'Confirm Order', 'Make Payment'].map((s, i) => (
                <div key={i} className={`step-indicator ${step >= i + 1 ? 'active' : ''}`}>
                  <span className="step-num">{i + 1}</span> {s}
               </div>

 
 ))}
                   </div>

 
         {step === 1 && (
                      <div className="row g-4">
                        <div className="col-lg-8">
                          <div className="d-flex gap-3 mb-4">
                            <button className={`btn ${cardType === 'CREDIT' ? 'btn-primary' : 'btn-outline-secondary'}`}
                           onClick={() => setCardType('CREDIT_CARD')}>Credit Cards (10% off)</button>
                         <button className={`btn ${cardType === 'DEBIT' ? 'btn-primary' : 'btn-outline-secondary'}`}
                           onClick={() => setCardType('DEBIT_CARD')}>Debit Cards (5% off)</button>
                       </div>
                       {cards.length === 0 ? (
                            <div className="text-center py-4">
                              <p className="text-muted">No {cardType.toLowerCase()} cards found</p>
                           <button className="btn btn-outline-secondary" onClick={() => navigate('/add-card')}>
                                <FiPlus /> Add New Card
                           </button>
                         </div>
                      ) : (
                            cards.map(card => (
                              <div key={card.cardId}
                             className={`cart-item-card mb-3 ${selectedCard?.cardId === card.cardId ? 'selected-card' : ''}`}
                             onClick={() => handleSelectCard(card, cardType)} style={{ cursor: 'pointer' }}>
                                <div className="d-flex align-items-center gap-3">
                                  <FiCreditCard size={28} style={{ color: '#0d6efd' }} />
                               <div>
                                    <p className="mb-0 fw-bold">
                                      **** **** **** {card.cardNumber?.slice(-4)}
                                    </p>
                                 <small className="text-muted">{card.nameOnCard} • Expires {card.expiryDate}</small>
                               </div>
                               <div className="ms-auto">
                                    <span className={`badge ${cardType === 'CREDIT' ? 'bg-primary' : 'bg-success'}`}>
                                      {card.cardType}
                                    </span>
                               </div>
                             </div>
                           </div>
                        ))
                      )}
                       <button className="btn btn-outline-secondary mt-3" onClick={() => navigate('/add-card')}>
                            <FiPlus /> Add New Card
                       </button>
                     </div>
                     <div className="col-lg-4">
                          <div className="cart-summary-card">
                            <h5 className="mb-3">Order Summary</h5>
                         <div className="d-flex justify-content-between mb-2">
                              <span className="text-muted">Subtotal</span>
                           <span>₹{totalPrice.toLocaleString()}</span>
                         </div>
                         {selectedCard && (
                              <div className="d-flex justify-content-between mb-2">
                                <span style={{ color: '#198754' }}>Discount ({cardType === 'CREDIT' ? '10%' : '5%'})</span>
                             <span style={{ color: '#198754' }}>-₹{discount.toLocaleString()}</span>
                           </div>
                        )}
                         <hr />
                         <div className="d-flex justify-content-between">
                              <span className="fw-bold">Total</span>
                           <span style={{ color: '#198754', fontWeight: 700, fontSize: '1.3rem' }}>
                                ₹{(totalPrice - discount).toLocaleString()}
                              </span>
                         </div>
                         {selectedCard && (
                              <button className="btn auth-btn w-100 mt-4" onClick={() => setStep(2)}>
                                Confirm Order
                              </button>
                        )}
                       </div>
                     </div>
                   </div>
                )}

 
         {step === 2 && (
                      <div className="text-center">
                        <div className="cart-summary-card mx-auto" style={{ maxWidth: '500px' }}>
                          <h4 className="mb-3">Confirm Your Order</h4>
                       <p className="text-muted">Card: **** {selectedCard?.cardNumber?.slice(-4)}</p>
                       <p className="text-muted">Type: {cardType} ({cardType === 'CREDIT' ? '10%' : '5%'} discount)</p>
                       <p style={{ color: '#198754', fontSize: '1.5rem', fontWeight: 700 }}>
                            Total: ₹{(totalPrice - discount).toLocaleString()}
                          </p>
                       <button className="btn auth-btn w-100 mt-3" onClick={handleConfirmOrder} disabled={loading}>
                            {loading ? <span className="spinner-border spinner-border-sm me-2" /> : <FiCheck className="me-2" />}
                         {loading ? 'Processing...' : 'Confirm Order'}
                       </button>
                     </div>
                   </div>
                )}

 
         {step === 3 && (
                      <div className="text-center">
                        <div className="cart-summary-card mx-auto" style={{ maxWidth: '400px' }}>
                          <h4 className="mb-3">Enter CVV to Pay</h4>
                       <p className="text-muted">Order ID: <strong>#{orderId}</strong></p>
                       <div className="form-floating mb-4">
                            <input type="password" className="form-control auth-input" maxLength={3}
                           placeholder="CVV" value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, ''))} />
                         <label>CVV (3 digits)</label>
                       </div>
                       <button className="btn auth-btn w-100" onClick={handlePay} disabled={loading}>
                            {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                         {loading ? 'Processing Payment...' : `Pay ₹${(totalPrice - discount).toLocaleString()}`}
                       </button>
                     </div>
                   </div>
                 )}
               </div>
             </div>
           );
         };

 
 export default PlaceOrderPage;