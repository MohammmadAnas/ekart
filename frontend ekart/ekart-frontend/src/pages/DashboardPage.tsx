import { useState, useEffect } from 'react';

import { getOrders } from '../services/orderService';

import { useAuth } from '../context/AuthContext';

import { useWishlist } from '../context/WishlistContext';

import { useCart } from '../context/CartContext';

import { toast } from 'react-toastify';

import {

  FiShoppingBag, FiDollarSign, FiPackage, FiTrendingUp,

  FiHeart, FiShoppingCart, FiCalendar, FiAward


 

} from 'react-icons/fi';


 

const DashboardPage = () => {

  const [orders, setOrders] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  const { user } = useAuth() as any;

  const { wishlistCount } = useWishlist() as any;

  const { cartCount } = useCart() as any;

  useEffect(() => {

    fetchOrders();


 

  }, []);


 

  const fetchOrders = async () => {

    try {

      const data = await getOrders(user.emailId);

      setOrders(data);


 

    } catch { setOrders([]); }

    finally { setLoading(false); }

  };


 

  // Analytics calculations

  const totalOrders = orders.length;

  const totalSpent = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);

  const totalSaved = orders.reduce((sum, o) => sum + (o.discount || 0), 0);

  const confirmedOrders = orders.filter(o => o.orderStatus === 'CONFIRMED').length;

  const cancelledOrders = orders.filter(o => o.orderStatus === 'CANCELLED').length;

  const placedOrders = orders.filter(o => o.orderStatus === 'PLACED').length;

  const avgOrderValue = totalOrders > 0 ? totalSpent / totalOrders : 0;


 

  // Monthly spending data (last 6 months)

  const getMonthlyData = () => {

    const months: Record<string, number> = {};

    const now = new Date();

    for (let i = 5; i >= 0; i--) {

      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);

      const key = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });

      months[key] = 0;

    }

    orders.forEach(order => {

      const d = new Date(order.dateOfOrder);

      const key = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });

      if (months[key] !== undefined) months[key] += order.totalPrice || 0;

    });

    return months;

  };


 

  const monthlyData = getMonthlyData();


 

  const maxMonthly = Math.max(...Object.values(monthlyData), 1);


 

  if (loading) return (

    <div className="page-container text-center">

      <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />

    </div>

  );


 

  const statCards = [

    { icon: FiShoppingBag, label: 'Total Orders', value: totalOrders, color: '#0d6efd', bg: '#e8f0fe' },

    { icon: FiDollarSign, label: 'Total Spent', value: `₹${totalSpent.toLocaleString()}`, color: '#198754', bg: '#e8f5e9' },

    { icon: FiTrendingUp, label: 'Avg Order Value', value: `₹${Math.round(avgOrderValue).toLocaleString()}`, color: '#f59e0b', bg: '#fef3c7' },

    { icon: FiAward, label: 'Total Saved', value: `${(totalSaved.toLocaleString() / totalOrders).toPrecision(2)}%`, color: '#8b5cf6', bg: '#ede9fe' },

    { icon: FiHeart, label: 'Wishlist Items', value: wishlistCount, color: '#ef4444', bg: '#fee2e2' },

    { icon: FiShoppingCart, label: 'Cart Items', value: cartCount, color: '#06b6d4', bg: '#cffafe' },

  ];


 

  return (

    <div className="page-container">

      <div className="container">

        <div className="d-flex align-items-center gap-3 mb-4">

          <FiTrendingUp size={28} style={{ color: '#0d6efd' }} />

          <div>

            <h2 className="fw-bold mb-0">Dashboard</h2>

            <p className="text-muted mb-0">Welcome back, {user?.name}!</p>

          </div>

        </div>


 

        {/* Stat Cards */}


 

        <div className="row g-3 mb-4">

          {statCards.map((stat, i) => (

            <div key={i} className="col-sm-6 col-md-4 col-lg-2">

              <div className="dashboard-stat-card">

                <div className="stat-icon" style={{ background: stat.bg }}>

                  <stat.icon size={20} style={{ color: stat.color }} />

                </div>

                <div className="stat-value">{stat.value}</div>

                <div className="stat-label">{stat.label}</div>

              </div>

            </div>

          ))}

        </div>


 

        <div className="row g-4">

          {/* Spending Chart */}

          <div className="col-lg-8">

            <div className="dashboard-card">

              <h5 className="mb-4 d-flex align-items-center gap-2">

                <FiCalendar style={{ color: '#0d6efd' }} /> Monthly Spending

              </h5>

              <div className="spending-chart">

                {Object.entries(monthlyData).map(([month, amount]) => (

                  <div key={month} className="chart-bar-group">

                    <div className="chart-bar-container">

                      <div

                        className="chart-bar"

                        style={{

                          height: `${Math.max((amount / maxMonthly) * 100, 4)}%`,

                          background: amount > 0

                            ? 'linear-gradient(180deg, #0d6efd, #6366f1)'

                            : '#e5e7eb',

                        }}

                      >

                        {amount > 0 && (

                          <span className="chart-bar-value">₹{(amount / 1000).toFixed(0)}k</span>

                        )}

                      </div>

                    </div>

                    <span className="chart-label">{month}</span>

                  </div>

                ))}

              </div>

            </div>

          </div>


 

          {/* Order Status Breakdown */}


 

          <div className="col-lg-4">

            <div className="dashboard-card">

              <h5 className="mb-4 d-flex align-items-center gap-2">

                <FiPackage style={{ color: '#198754' }} /> Order Status

              </h5>

              {totalOrders === 0 ? (

                <p className="text-muted text-center py-3">No orders yet</p>

              ) : (

                <div className="order-status-list">

                  {[

                    { label: 'Confirmed', count: confirmedOrders, color: '#198754', bg: '#e8f5e9' },

                    { label: 'Placed', count: placedOrders, color: '#0d6efd', bg: '#e8f0fe' },

                    { label: 'Cancelled', count: cancelledOrders, color: '#dc3545', bg: '#fee2e2' },

                  ].map((status, i) => (

                    <div key={i} className="status-row">

                      <div className="d-flex align-items-center gap-2">

                        <div className="status-dot" style={{ background: status.color }} />

                        <span>{status.label}</span>

                      </div>

                      <div className="d-flex align-items-center gap-2">

                        <span className="fw-bold">{status.count}</span>

                        <div className="status-bar-bg">

                          <div

                            className="status-bar-fill"

                            style={{

                              width: `${(status.count / totalOrders) * 100}%`,

                              background: status.color

                            }}

                          />

                        </div>

                      </div>

                    </div>

                  ))}

                </div>


 

              )}


 

              {/* Quick Stats */}

              <div className="mt-4 pt-3" style={{ borderTop: '1px solid var(--border-color, #e0e0e0)' }}>

                <div className="d-flex justify-content-between mb-2">

                  <span className="text-muted">Success Rate</span>

                  <span className="fw-bold" style={{ color: '#198754' }}>

                    {totalOrders > 0 ? Math.round((confirmedOrders / totalOrders) * 100) : 0}%

                  </span>

                </div>

                {/* <div className="d-flex justify-content-between">

                  <span className="text-muted">Member Since</span>

                  <span className="fw-bold">2024</span>

                </div> */}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};


 

export default DashboardPage;