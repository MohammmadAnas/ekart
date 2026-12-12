import React, { useState, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';

import Navbar from '../Navbar/Navbar';

import { getCards, formatCardNumber, formatExpiryDate } from '../../services/cardService';

import { getCartTotal, getCart, clearCart } from '../../services/cartService';

import { placeOrder, applyDiscount } from '../../services/orderService';

import { useAppContext } from '../../context/AppContext';

import { Card } from '../../models/Card';

import './PlaceOrder.css';


 

const PlaceOrder: React.FC = () => {

  const navigate = useNavigate();

  const { currentUser, refreshCartCount } = useAppContext();


 

  const [cards, setCards] = useState<Card[]>([]);

  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  const [cvvInput, setCvvInput] = useState('');

  const [cvvError, setCvvError] = useState('');

  const [orderId, setOrderId] = useState<number | null>(null);

  const [orderMessage, setOrderMessage] = useState('');

  const [showPayStep, setShowPayStep] = useState(false);

  const [total, setTotal] = useState(0);


 

  useEffect(() => {

    if (currentUser) {

      setCards(getCards(currentUser.email));

      setTotal(getCartTotal(currentUser.email));

    }

  }, [currentUser]);


 

  const debitCards = cards.filter((c) => c.cardType === 'Debit Card');

  const creditCards = cards.filter((c) => c.cardType === 'Credit Card');


 

  const discountedTotal = selectedCard

    ? applyDiscount(total, selectedCard.cardType)

    : total;


 

  const handleCardSelect = (card: Card) => {

    if (selectedCard?.id === card.id) {

      setSelectedCard(null);

      setShowPayStep(false);

      setCvvInput('');

      setCvvError('');

      setOrderId(null);

      setOrderMessage('');

    } else {

      setSelectedCard(card);

      setShowPayStep(false);

      setCvvInput('');

      setCvvError('');

      setOrderId(null);

      setOrderMessage('');

    }

  };


 

  const handleConfirmOrder = () => {

    if (!selectedCard) return;

    setShowPayStep(true);

    // generate orderId placeholder

    const orders = JSON.parse(

      localStorage.getItem(`ekart_orders_${currentUser?.email}`) || '[]'

    );

    const newId = 90001 + orders.length;

    setOrderId(newId);

  };


 

  const handlePay = () => {

    if (!currentUser) return;

    if (!cvvInput || !/^\d{3}$/.test(cvvInput)) {

      setCvvError('CVV should be of 3 digits');

      return;

    }

    if (cvvInput !== selectedCard?.cvv) {

      setCvvError('CVV should be of 3 digits');

      return;

    }

    setCvvError('');


 

    const cartItems = getCart(currentUser.email);

    const finalTotal = applyDiscount(total, selectedCard.cardType);

    const result = placeOrder(

      currentUser.email,

      cartItems,

      currentUser.address,

      selectedCard.cardType.toUpperCase().replace(' ', '_'),

      finalTotal

    );


 

    clearCart(currentUser.email);

    refreshCartCount();

    setOrderMessage(result.message);

    setOrderId(result.orderId || null);


 

    setTimeout(() => navigate('/orders'), 2500);

  };


 

  const CardWidget: React.FC<{ card: Card }> = ({ card }) => {

    const isSelected = selectedCard?.id === card.id;

    return (

      <button type='button'

        className={`payment-card ${isSelected ? 'selected' : ''}`}

        onClick={() => handleCardSelect(card)}

      >

        <div className="payment-card-chip">💳</div>

        <div className="payment-card-number">

          {formatCardNumber(card.cardNumber)}

        </div>

        <div className="payment-card-footer">

          <span className="payment-card-name">{card.nameOnCard}</span>

          <span className="payment-card-expiry">

            EXPIRY DATE: {formatExpiryDate(card.expiryDate)}

          </span>

        </div>

        {isSelected && (

          <button

            className="btn-confirm-order"

            onClick={(e) => {

              e.stopPropagation();

              handleConfirmOrder();

            }}

          >

            Confirm Order

          </button>

        )}

      </button>

    );

  };


 

  return (

    <div className="place-order-wrapper">

      <Navbar />

      <div className="place-order-content">

        <div className="order-top-bar">

          {orderMessage && (

            <div className="order-success-banner">{orderMessage}</div>

          )}

          <div className="amount-display">

            <span className="amount-label">Amount to be paid</span>

            <span className="amount-value">{discountedTotal.toLocaleString()}</span>

          </div>

        </div>


 

        <button

          className="btn-add-new-card"

          onClick={() => navigate('/card')}

        >

          Add New Card

        </button>


 

        {cards.length === 0 ? (

          <div className="no-cards-msg">

            No cards saved. Please add a card to proceed.

          </div>

        ) : (

          <>

            {debitCards.length > 0 && (

              <div className="card-section">

                <h3 className="card-section-title">Your saved Debit Cards</h3>

                <div className="cards-row">

                  {debitCards.map((c) => (

                    <CardWidget key={c.id} card={c} />

                  ))}

                </div>

              </div>

            )}


 

            {creditCards.length > 0 && (

              <div className="card-section">

                <h3 className="card-section-title">Your saved Credit Cards</h3>

                <div className="cards-row">

                  {creditCards.map((c) => (

                    <CardWidget key={c.id} card={c} />

                  ))}

                </div>

              </div>

            )}

          </>

        )}


 

        {showPayStep && selectedCard && (

          <div className="pay-step-panel">

            <div className="pay-field">

              <label htmlFor='orderId' className="pay-label">Enter Order ID:</label>

              <input

                id='orderId'

                type="text"

                className="pay-input"

                value={orderId ?? ''}

                readOnly

                placeholder="Enter the Order ID generated above"

              />

            </div>

            <div className="pay-field">

              <label htmlFor='cvv' className="pay-label">Enter CVV:</label>

              <input

                id='cvv'

                type="password"

                className={`pay-input ${cvvError ? 'input-error' : ''}`}

                maxLength={3}

                placeholder="Enter your Debit Card CVV"

                value={cvvInput}

                onChange={(e) => {

                  setCvvInput(e.target.value);

                  setCvvError('');

                }}

              />

              {cvvError && <div className="validation-msg">{cvvError}</div>}

            </div>

            <button className="btn-pay" onClick={handlePay}>

              Pay

            </button>

            <div className="discount-note">

              {selectedCard.cardType === 'Credit Card'

                ? '10% discount applied for Credit Card'

                : '5% discount applied for Debit Card'}

            </div>

          </div>

        )}

      </div>

    </div>

  );

};


 

export default PlaceOrder;


 