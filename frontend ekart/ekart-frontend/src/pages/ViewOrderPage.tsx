import { useState, useEffect } from 'react';

import { getOrders } from '../services/orderService';

import { useAuth } from '../context/AuthContext';

import { toast } from 'react-toastify';

import { FiPackage, FiCalendar, FiMapPin, FiCreditCard } from 'react-icons/fi';


 

const ViewOrderPage = () => {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    const { user } = useAuth();

  useEffect(() => {

      fetchOrders();


 

  }, []);


 

  const fetchOrders = async () => {

      try {

        const data = await getOrders(user.emailId);

        setOrders(data);


 

    } catch (err) {

        setOrders([]);


 

    } finally {

        setLoading(false);


 

    }

  };


 

  const getStatusColor = (status) => {

      switch (status) {

        case 'PLACED': return '#0d6efd';

        case 'CONFIRMED': return '#198754';

        case 'SHIPPED': return '#fd7e14';

        case 'DELIVERED': return '#20c997';

        case 'CANCELLED': return '#dc3545';

        default: return '#6c757d';


 

    }

  };


 

  if (loading) return (

      <div className="page-container text-center">

        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />

    </div>


 

  );


 

  return (

      <div className="page-container">

        <div className="container">

          <h2 className="fw-bold mb-4">My Orders</h2>

        {orders.length === 0 ? (

            <div className="text-center py-5">

              <FiPackage size={80} className="text-muted" />

            <h4 className="mt-4 text-secondary">No orders yet</h4>

            <p className="text-muted">Start shopping to see your orders here</p>

          </div>


 

        ) : (

            orders.map(order => (

              <div key={order.orderId} className="cart-item-card mb-4">

                <div className="d-flex justify-content-between align-items-start mb-3">

                  <div>

                    <h5 className="mb-1">Order #{order.orderId}</h5>

                  <div className="d-flex gap-3 flex-wrap">

                      <small className="d-flex align-items-center gap-1 text-muted">

                        <FiCalendar /> {new Date(order.dateOfOrder).toLocaleDateString('en-IN', {

                          year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'


 

                      })}

                    </small>

                    <small className="d-flex align-items-center gap-1 text-muted">

                        <FiMapPin /> {order.deliveryAddress}

                    </small>

                    <small className="d-flex align-items-center gap-1 text-muted">

                        <FiCreditCard /> {order.paymentThrough}

                    </small>

                  </div>

                </div>

                <div className="text-end">

                    <span className="badge px-3 py-2" style={{ background: getStatusColor(order.orderStatus) }}>

                      {order.orderStatus}

                  </span>

                  <p className="mt-2 mb-0" style={{ color: '#198754', fontSize: '1.2rem', fontWeight: 700 }}>

                      ₹{order.totalPrice?.toLocaleString()}

                  </p>

                  {order.discount > 0 && (

                      <small style={{ color: '#0d6efd' }}>Saved {order.discount?.toLocaleString()}%</small>

                  )}

                </div>

              </div>

              {order.orderedProducts && order.orderedProducts.length > 0 && (

                  <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '12px' }}>

                    {order.orderedProducts.map((prod, idx) => (

                      <div key={idx} className="d-flex justify-content-between py-1">

                        <span className="text-muted">

                          {prod.product.name} × {prod.quantity}

                      </span>

                    </div>


 

                  ))}

                </div>

              )}

              {order.dateOfDelivery && (

                  <p className="mt-2 mb-0 text-muted" style={{ fontSize: '0.85rem' }}>

                    Expected delivery: {new Date(order.dateOfDelivery).toLocaleDateString('en-IN', {

                      year: 'numeric', month: 'long', day: 'numeric'


 

                  })}

                </p>

              )}

            </div>

          ))

        )}

      </div>

    </div>

  );

};


 

export default ViewOrderPage;