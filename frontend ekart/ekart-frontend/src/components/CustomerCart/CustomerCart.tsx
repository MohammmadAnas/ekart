import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import { getCart, removeFromCart, updateQuantity, getCartTotal } from '../../services/cartService';
import { useAppContext } from '../../context/AppContext';
import { CartItem } from '../../models/CartItem';
import { getProductImage } from '../../utils/imageHelper';
import './CustomerCart.css';

 
const CustomerCart: React.FC = () => {
     const navigate = useNavigate();
     const { currentUser, refreshCartCount } = useAppContext();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [message, setMessage] = useState('');
  const [msgSuccess, setMsgSuccess] = useState(true);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
 
 
 const refresh = () => {
       if (currentUser) setCartItems(getCart(currentUser.email));
    
   };
  
 
  useEffect(() => { refresh(); }, [currentUser]);
  
 
  const handleRemove = (productId: number) => {
       if (!currentUser) return;
       const result = removeFromCart(currentUser.email, productId);
       setMessage(result.message);
       setMsgSuccess(result.success);
       refresh();
       refreshCartCount();
    
   };
  
 
  const handleQuantityChange = (productId: number, newQty: number) => {
       if (!currentUser || newQty < 1) return;
       const result = updateQuantity(currentUser.email, productId, newQty);
       setMessage(result.message);
       setMsgSuccess(result.success);
       refresh();
    
   };
  
 
  const total = currentUser ? getCartTotal(currentUser.email) : 0;
  
 
  if (cartItems.length === 0) {
       return (
         <div className="cart-wrapper">
           <Navbar />
         <div className="cart-empty">
             <div className="cart-empty-icon">⚠️</div>
           <h2 className="cart-empty-title">Your Cart is Empty!</h2>
           <button className="btn-add-products" onClick={() => navigate('/home')}>
               Click here to add products
           </button>
         </div>
       </div>
   );
 }
  
 
 return (
       <div className="cart-wrapper">
         <Navbar />
       <div className="cart-content">
           {message && (
             <div className={`cart-message ${msgSuccess ? 'success' : 'error'}`}>{message}</div>
    
         )}
  
 
        <div className="cart-items-list">
                     {cartItems.map((item) => {
                       const imgSrc = getProductImage(item.product.imageId);
                       return (
                         <div key={item.product.id} className="cart-item-card">
                           <div className="cart-item-img-wrap">
                             {!imgErrors[item.product.id] && imgSrc ? (
                               <img
                             src={imgSrc}
                             alt={item.product.name}
                             className="cart-item-img"
                             onError={() => setImgErrors((prev) => ({ ...prev, [item.product.id]: true }))}
                           />
                     ) : (
                               <div className="cart-img-placeholder">📦</div>
                     )}
                       </div>
        
 
                <div className="cart-item-info">
                                     <div className="cart-info-row"><span className="cart-info-label">NAME:</span><span>{item.product.name}</span></div>
                                 <div className="cart-info-row"><span className="cart-info-label">BRAND:</span><span>{item.product.brand}</span></div>
                                 <div className="cart-info-row"><span className="cart-info-label">PRICE:</span><span>{item.product.price.toLocaleString()}</span></div>
                                 <div className="cart-info-row">
                                       <span className="cart-info-label">QUANTITY:</span>
                                   <div className="qty-controls">
                                         <button className="qty-btn" onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}>-</button>
                                     <span className="qty-value">{item.quantity}</span>
                                     <button className="qty-btn" onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}>+</button>
                                   </div>
                                 </div>
                               </div>
                
 
                <button className="cart-delete-btn" onClick={() => handleRemove(item.product.id)}>🗑️</button>
                             </div>
                       );
                     })}
                       </div>
                
 
        <div className="cart-footer">
                     <div className="cart-total">Total: <strong>Rs.{total.toLocaleString()}</strong></div>
                 <button className="btn-place-order" onClick={() => navigate('/place-order')}>Place Order</button>
               </div>
             </div>
           </div>
         );
        };
        
 
 export default CustomerCart;