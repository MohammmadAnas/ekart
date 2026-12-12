import { useState, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';

import { getCartProducts, updateCartQuantity, removeCartProduct } from '../services/cartService';

import { useAuth } from '../context/AuthContext';

import { useCart } from '../context/CartContext';

import { toast } from 'react-toastify';

import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';

import { ProductIconSmall, getSimpleName } from '../utils/productIcons';


 

const CartPage = () => {

  const [cartItems, setCartItems] = useState([]);

  const [loading, setLoading] = useState(true);

  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { user } = useAuth();

  const { updateCartCount, decrementCart } = useCart();

  const navigate = useNavigate();

  useEffect(() => {

    fetchCart();


 

  }, []);


 

  const fetchCart = async () => {

    try {

      const data = await getCartProducts(user.emailId);

      setCartItems(data || []);

      updateCartCount(data?.length || 0);

      console.log(data)


 

    } catch (err) {

      setCartItems([]);

      updateCartCount(0);


 

    } finally {

      setLoading(false);


 

    }

  };


 

  const handleUpdateQty = async (productId, newQty) => {

    if (newQty < 1) return;

    try {

      await updateCartQuantity(user.emailId, productId, newQty);

      setCartItems(prev => prev.map(item =>

        item.product.productId === productId ? { ...item, quantity: newQty } : item


 

      ));

      toast.success('Quantity updated');

    } catch (err) {

      toast.error('Failed to update quantity');


 

    }

  };


 

  const handleDelete = async (productId) => {

    try {

      await removeCartProduct(user.emailId, productId);

      setCartItems(prev => prev.filter(item => item.product.productId !== productId));

      decrementCart();

      setDeleteConfirm(null);

      toast.success('Product removed from cart');


 

    } catch (err) {

      toast.error('Failed to remove product');


 

    }

  };


 

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  if (loading) return (

    <div className="page-container text-center">

      <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />

    </div>


 

  );


 

  return (

    <div className="page-container">

      <div className="container">

        <h2 className="fw-bold mb-4">Shopping Cart</h2>

        {cartItems.length === 0 ? (

          <div className="text-center py-5">

            <FiShoppingBag size={80} className="text-muted" />

            <h4 className="mt-4 text-secondary">Your cart is empty</h4>

            <p className="text-muted">Add some products to get started</p>

            <button className="btn auth-btn mt-3" onClick={() => navigate('/home')}>Browse Products</button>

          </div>

        ) : (

          <div className="row g-4">

            <div className="col-lg-8">

              {cartItems.map(item => (

                <div key={item.cartProductId} className="cart-item-card mb-3">

                  <div className="d-flex gap-4 align-items-center">

                    <ProductIconSmall product={{ name: item.product.name, description: item.description || '' }} size={28} />

                    <div className="flex-grow-1">

                      <h5 className="mb-1">{getSimpleName({ name: item.product.name, description: item.description || '' })}</h5>

                      <p className="text-muted mb-2">{item.product.brand}</p>

                      <span style={{ color: '#198754', fontWeight: 700 }}>₹{item.product.price?.toLocaleString()}</span>

                    </div>

                    <div className="d-flex align-items-center gap-2">

                      <button className="btn btn-sm qty-btn" onClick={() => handleUpdateQty(item.product.productId, item.quantity - 1)}>−</button>

                      <span className="fw-bold px-2">{item.quantity}</span>

                      <button className="btn btn-sm qty-btn" onClick={() => handleUpdateQty(item.product.productId, item.quantity + 1)}>+</button>

                    </div>

                    <div className="text-end" style={{ minWidth: '100px' }}>

                      <p className="fw-bold mb-1">₹{(item.product.price * item.quantity).toLocaleString()}</p>

                    </div>

                    <button className="btn btn-sm btn-outline-danger" style={{ borderRadius: '50%', width: '36px', height: '36px' }}

                      onClick={() => setDeleteConfirm(item.productId)}>

                      <FiTrash2 size={14} />

                    </button>

                  </div>

                  {deleteConfirm === item.productId && (

                    <div className="mt-3 p-3" style={{ background: '#fff3f3', borderRadius: '6px' }}>

                      <p className="mb-2">Remove <strong>{item.product.name}</strong> from cart?</p>

                      <button className="btn btn-sm btn-danger me-2" onClick={() => handleDelete(item.product.productId)}>Yes, Remove</button>

                      <button className="btn btn-sm btn-outline-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>

                    </div>

                  )}

                </div>

              ))}

            </div>

            <div className="col-lg-4">

              <div className="cart-summary-card">

                <h4 className="mb-4">Order Summary</h4>

                <div className="d-flex justify-content-between mb-2">

                  <span className="text-muted">Items ({cartItems.length})</span>

                  <span>₹{totalPrice.toLocaleString()}</span>

                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">

                  <span className="fw-bold">Total</span>

                  <span style={{ color: '#198754', fontSize: '1.3rem', fontWeight: 700 }}>₹{totalPrice.toLocaleString()}</span>

                </div>

                <button className="btn auth-btn w-100 d-flex align-items-center justify-content-center gap-2"

                  onClick={() => navigate('/place-order')}>

                  Place Order <FiArrowRight />

                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

};


 

export default CartPage;