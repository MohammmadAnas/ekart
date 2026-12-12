import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import './Navbar.css';

 
const Navbar: React.FC = () => {
      const { currentUser, cartCount, logout } = useAppContext();
   const navigate = useNavigate();
   const [dropdownOpen, setDropdownOpen] = useState(false);
 
 
 const handleLogout = () => {
        logout();
        setDropdownOpen(false);
        navigate('/login');
    
     };
   
 
 return (
        <nav className="ekart-navbar">
          <div className="ekart-navbar-brand">
            <Link to="/home">
              <span className="ekart-logo">
                <span className="ekart-logo-e">e</span>
               <span className="ekart-logo-kart">kart</span>
             </span>
           </Link>
         </div>
   
 
       <div className="ekart-navbar-links">
                <Link to="/home" className="nav-link">
                 Products
               </Link>
               <Link to="/cart" className="nav-link">
                 Cart{' '}
                 <span className="cart-badge">{cartCount}</span>
               </Link>
             </div>
       
 
       {currentUser && (
                <div className="ekart-navbar-user">
                  <button
                   className="user-dropdown-btn"
                   onClick={() => setDropdownOpen(!dropdownOpen)}
                 >
                    {currentUser.name.split(' ')[0]}{' '}
                    <span className="dropdown-arrow">▾</span>
                 </button>
                 {dropdownOpen && (
                    <div className="user-dropdown-menu">
                      <Link
                       to="/profile"
                       className="dropdown-item"
                       onClick={() => setDropdownOpen(false)}
                     >
                       My Details
                     </Link>
                     <Link
                       to="/orders"
                       className="dropdown-item"
                       onClick={() => setDropdownOpen(false)}
                     >
                       My Orders
                     </Link>
                     <button className="dropdown-item logout-btn" onClick={handleLogout}>
                        Logout
                      </button>
                   </div>
                 )}
               </div>
             )}
           </nav>
         );
       };
       
 
 export default Navbar;
 
 