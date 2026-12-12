import React, { useState, useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import { getOrders } from '../../services/orderService';
import { useAppContext } from '../../context/AppContext';
import { Order } from '../../models/Order';
import './ViewOrder.css';


const ORDERS_PER_PAGE = 5;


const ViewOrder: React.FC = () => {
    const { currentUser } = useAppContext();
    const [orders, setOrders] = useState<Order[]>([]);
    const [currentPage, setCurrentPage] = useState(1);


    useEffect(() => {
        if (currentUser) {
            const userOrders = getOrders(currentUser.email);
            setOrders([...userOrders].reverse());

        }
    }, [currentUser]);


    const totalPages = Math.max(1, Math.ceil(orders.length / ORDERS_PER_PAGE));
    const paginatedOrders = orders.slice(
        (currentPage - 1) * ORDERS_PER_PAGE,
        currentPage * ORDERS_PER_PAGE
    );


    const formatDateTime = (iso: string): string => {
        try {
            return new Date(iso).toLocaleString('en-IN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',

            });
        } catch {
            return iso;

        }
    };


    return (
        <div className="orders-wrapper">
            <Navbar />
            <div className="orders-content">
                <h2 className="orders-title">My Orders</h2>


                {orders.length === 0 ? (
                    <div className="no-orders">No orders placed yet.</div>
                ) : (
                    <>
                        <div className="orders-list">
                            {paginatedOrders.map((order) => (
                                <div key={order.orderId} className="order-card">
                                    <div className="order-field order-number">
                                        Order Number: {order.orderId}
                                    </div>
                                    <div className="order-field">
                                        <span className="order-field-label">Date and Time of Order:</span>{' '}
                                        {formatDateTime(order.dateTime)}
                                    </div>
                                    <div className="order-field">
                                        <span className="order-field-label">Shipping Address:</span>{' '}
                                        {order.shippingAddress}
                                    </div>
                                    <div className="order-field">
                                        <span className="order-field-label">Payment Method:</span>{' '}
                                        {order.paymentMethod}
                                    </div>
                                    <div className="order-field">
                                        <span className="order-field-label">Price:</span>{' '}
                                        {order.price.toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>


                        {totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    className="page-btn"
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((p) => p - 1)}
                                >
                                    &laquo; Previous
                                </button>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                                    (page) => (
                                        <button
                                            key={page}
                                            className={`page-btn page-num ${page === currentPage ? 'active' : ''

                                                }`}
                                            onClick={() => setCurrentPage(page)}
                                        >
                                            {page}
                                        </button>
                                    )
                                )}
                                <button
                                    className="page-btn"
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage((p) => p + 1)}
                                >
                                    Next &raquo;
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};


export default ViewOrder;

