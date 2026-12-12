import { useNavigate } from 'react-router-dom';

import { useWishlist } from '../context/WishlistContext';

import { ProductIconSmall, getSimpleName } from '../utils/productIcons';

import { getProductRating } from '../utils/ratings';

import StarRating from '../components/StarRating';

import { FiHeart, FiTrash2, FiShoppingBag } from 'react-icons/fi';


 

const WishlistPage = () => {

    const { wishlist, removeFromWishlist } = useWishlist();

  const navigate = useNavigate();


 

  return (

      <div className="page-container">

        <div className="container">

          <div className="d-flex align-items-center gap-3 mb-4">

            <FiHeart size={28} style={{ color: '#ef4444' }} />

          <h2 className="fw-bold mb-0">My Wishlist</h2>

          <span className="badge bg-danger">{wishlist.length} items</span>

        </div>

       

        {wishlist.length === 0 ? (

            <div className="text-center py-5">

              <FiHeart size={80} className="text-muted" />

            <h4 className="mt-4 text-secondary">Your wishlist is empty</h4>

            <p className="text-muted">Browse products and click the heart icon to save them here</p>

            <button className="btn auth-btn mt-3" onClick={() => navigate('/home')}>

                <FiShoppingBag className="me-2" />Browse Products

            </button>

          </div>

        ) : (

            <div className="row g-4">

              {wishlist.map(product => {

                const { rating, count } = getProductRating(product.productId);

              return (

                  <div key={product.productId} className="col-sm-6 col-lg-4">

                    <div className="wishlist-card">

                      <button

                        className="wishlist-remove-btn"

                        onClick={(e) => { e.stopPropagation(); removeFromWishlist(product.productId); }}

                      title="Remove from wishlist"

                    >

                        <FiTrash2 size={14} />

                    </button>

                    <div className="d-flex gap-3 align-items-center"

                      onClick={() => navigate(`/product/${product.productId}`)}

                      style={{ cursor: 'pointer' }}>

                        <ProductIconSmall product={product} size={28} />

                      <div className="flex-grow-1">

                          <h6 className="mb-1 fw-bold">{getSimpleName(product)}</h6>

                        <p className="text-muted mb-1" style={{ fontSize: '0.85rem' }}>{product.brand}</p>

                        <StarRating rating={rating} count={count} size={12} />

                        <div className="d-flex align-items-center gap-2 mt-1">

                            <span style={{ color: '#198754', fontWeight: 700 }}>

                              ₹{product.price?.toLocaleString()}

                          </span>

                          <span className={`badge ${product.availableQuantity > 0 ? 'bg-success' : 'bg-danger'}`}

                            style={{ fontSize: '0.65rem' }}>

                              {product.availableQuantity > 0 ? 'In Stock' : 'Out of Stock'}

                          </span>

                        </div>

                      </div>

                    </div>

                    <small className="text-muted d-block mt-2" style={{ fontSize: '0.75rem' }}>

                        Added {new Date(product.addedAt).toLocaleDateString('en-IN', {

                          day: 'numeric', month: 'short', year: 'numeric'


 

                      })}

                    </small>

                  </div>

                </div>

              );

            })}

          </div>

        )}

      </div>

    </div>

  );

};


 

export default WishlistPage;