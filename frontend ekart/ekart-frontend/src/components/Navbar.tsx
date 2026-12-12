import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';
import {
    FiShoppingCart, FiUser, FiLogOut, FiPackage,
    FiSearch, FiHeart, FiMoon, FiSun, FiTrendingUp

} from 'react-icons/fi';

import { useState } from 'react';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const { cartCount } = useCart();
    const { isDark, toggleTheme } = useTheme();
    const { wishlistCount } = useWishlist();
    const navigate = useNavigate();
    const [showDropdown, setShowDropdown] = useState(false);
    const handleLogout = () => {
        logout();
        navigate('/login');

    };
    if (!isAuthenticated) return null;
    return (
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" style={{
            backgroundColor: isDark ? '#1e293b' : '#0d6efd',
            padding: '0.8rem 2rem',
            transition: 'all 0.3s ease-in-out'

        }}>
            <div className="container-fluid">
                <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/home" style={{
                    fontSize: '1.5rem',
                    color: '#fff',
                    letterSpacing: '1px'

                }}>
                    <span style={{ fontSize: '1.8rem' }}>🛒</span>
                    <span>EKart</span>
                </Link>
                <div className="d-flex align-items-center gap-3">
                    <Link to="/home" className="nav-link text-white d-flex align-items-center gap-1">
                        <FiSearch size={18} /> Products
                    </Link>
                    <Link to="/wishlist" className="nav-link text-white position-relative d-flex align-items-center gap-1">
                        <FiHeart size={18} />
                        Wishlist
                        {wishlistCount > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                                style={{ fontSize: '0.65rem', background: '#ef4444' }}>
                                {wishlistCount}
                            </span>

                        )}
                    </Link>
                    <Link to="/cart" className="nav-link text-white position-relative d-flex align-items-center gap-1">
                        <FiShoppingCart size={20} />
                        Cart
                        {cartCount > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                style={{ fontSize: '0.7rem' }}>
                                {cartCount}
                            </span>

                        )}
                    </Link>
                    {/* Dark Mode Toggle */}
                    <button
                        className="btn btn-sm d-flex align-items-center justify-content-center"
                        onClick={toggleTheme}
                        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        style={{
                            width: '36px', height: '36px', borderRadius: '50%',
                            background: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.2)',
                            border: 'none', color: '#fff',
                            transition: 'all 0.3s ease',

                        }}
                    >
                        {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
                    </button>
                    <div className="position-relative">
                        <button
                            className="btn btn-outline-light btn-sm d-flex align-items-center gap-2"
                            onClick={() => setShowDropdown(!showDropdown)}
                            style={{ borderRadius: '20px', padding: '5px 14px' }}
                        >
                            <FiUser size={16} />
                            {user?.name?.split(' ')[0] || 'Profile'}
                        </button>
                        {showDropdown && (
                            <div className="dropdown-menu show position-absolute end-0 mt-2" style={{
                                background: 'var(--card-bg, #fff)',
                                border: '1px solid var(--border-color, #ddd)',
                                borderRadius: '8px',
                                minWidth: '180px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'

                            }}>
                                <Link className="dropdown-item d-flex align-items-center gap-2 py-2"
                                    to="/dashboard" onClick={() => setShowDropdown(false)}>
                                    <FiTrendingUp /> Dashboard
                                </Link>
                                <Link className="dropdown-item d-flex align-items-center gap-2 py-2"
                                    to="/profile" onClick={() => setShowDropdown(false)}>
                                    <FiUser /> My Details
                                </Link>
                                <Link className="dropdown-item d-flex align-items-center gap-2 py-2"
                                    to="/orders" onClick={() => setShowDropdown(false)}>
                                    <FiPackage /> My Orders
                                </Link>
                                <hr className="dropdown-divider" />
                                <button className="dropdown-item text-danger d-flex align-items-center gap-2 py-2"
                                    onClick={handleLogout}>
                                    <FiLogOut /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;

