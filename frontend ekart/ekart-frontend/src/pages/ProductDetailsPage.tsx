import { useState, useEffect } from 'react';

import { useParams, useNavigate } from 'react-router-dom';

import { getProductById } from '../services/productService';

import { addToCart } from '../services/cartService';

import { useAuth } from '../context/AuthContext';

import { useCart } from '../context/CartContext';

import { useWishlist } from '../context/WishlistContext';

import { toast } from 'react-toastify';

import { FiShoppingCart, FiArrowLeft, FiHeart } from 'react-icons/fi';

import { ProductIcon, getSimpleName } from '../utils/productIcons';

import { getProductRating, submitRating, getUserRating } from '../utils/ratings';

import StarRating from '../components/StarRating';


 

const ProductDetailsPage = () => {

    const { productId } = useParams();

  const [product, setProduct] = useState(null);

  const [quantity, setQuantity] = useState(1);

  const [loading, setLoading] = useState(true);

  const [adding, setAdding] = useState(false);

  const [productRating, setProductRating] = useState({ rating: 0, count: 0 });

  const [userRating, setUserRating] = useState(null);

  const { user } = useAuth();

  const { incrementCart } = useCart();

  const { isInWishlist, toggleWishlist } = useWishlist();

  const navigate = useNavigate();

  useEffect(() => {

      fetchProduct();


 

  }, [productId]);


 

  const fetchProduct = async () => {

      try {

        const data = await getProductById(productId);

        setProduct(data);

        setProductRating(getProductRating(data.productId));

        setUserRating(getUserRating(data.productId));


 

    } catch (err) {

        toast.error('Product not found');

        navigate('/home');


 

    } finally {

        setLoading(false);


 

    }

  };


 

  const handleAddToCart = async () => {

      setAdding(true);

      try {

        await addToCart({

          customerEmailId: user.emailId,

          cartProducts: [{ product: { productId: parseInt(productId) }, quantity }]

      });

      incrementCart();

      toast.success('Product added to cart!');

    } catch (err) {

        const msg = err.response?.data?.message || 'Failed to add to cart';

        if (msg.includes('already')) toast.warning('This product is already in your cart');

        else toast.error(msg);


 

    } finally {

        setAdding(false);


 

    }

  };


 

  const handleRate = (stars) => {

      const updated = submitRating(product.productId, stars);

      setProductRating(updated);

      setUserRating(stars);

      toast.success(`You rated this product ${stars} stars! ⭐`);

  };

  const handleWishlistToggle = () => {

      if (!product) return;

      const added = toggleWishlist(product);

      toast.success(added ? 'Added to wishlist ❤️' : 'Removed from wishlist');


 

  };


 

  if (loading) return (

      <div className="page-container text-center">

        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />

    </div>


 

  );


 

  if (!product) return null;


 

  const wishlisted = isInWishlist(product.productId);


 

  return (

      <div className="page-container">

        <div className="container">

          <button className="btn btn-outline-secondary mb-4 d-flex align-items-center gap-2"

            onClick={() => navigate('/home')} style={{ borderRadius: '20px' }}>

            <FiArrowLeft /> Back to Products

        </button>


 

        <div className="row g-5">

            <div className="col-md-6">

              <div className="product-detail-img-wrapper">

                <ProductIcon product={product} size={80} />

            </div>

          </div>

          <div className="col-md-6">

              <div className="product-detail-info">

                <div className="d-flex justify-content-between align-items-start">

                  <span className="product-category mb-2 d-inline-block">{product.category}</span>

                <button className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1"

                  onClick={handleWishlistToggle}

                  style={{ borderRadius: '20px' }}>

                    <FiHeart style={{ fill: wishlisted ? '#ef4444' : 'none' }} />

                  {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}

                </button>

              </div>

              <h2 className="fw-bold mb-2">{getSimpleName(product)}</h2>

              <p className="text-muted mb-3">by <strong style={{ color: '#0d6efd' }}>{product.brand}</strong></p>

              {/* Rating Display */}

              <div className="mb-3">

                  <StarRating rating={productRating.rating} count={productRating.count} size={18} />

              </div>

              <h3 style={{ color: '#198754', fontWeight: 700 }}>₹{product.price?.toLocaleString()}</h3>

              <p className="mt-4 mb-4" style={{ lineHeight: 1.8, color: '#555' }}>

                  {product.description}

              </p>

              <div className="d-flex align-items-center gap-3 mb-4">

                  <span>Quantity:</span>

                <div className="d-flex align-items-center gap-2">

                    <button className="btn btn-sm qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>

                  <span className="fw-bold px-3" style={{ fontSize: '1.2rem' }}>{quantity}</span>

                  <button className="btn btn-sm qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>

                </div>

              </div>

              <div className="d-flex align-items-center gap-2 mb-4">

                  <span className={`badge ${product.availableQuantity > 0 ? 'bg-success' : 'bg-danger'} px-3 py-2`}>

                    {product.availableQuantity > 0 ? `${product.availableQuantity} in stock` : 'Out of Stock'}

                </span>

              </div>

              <button className="btn add-to-cart-btn w-100" onClick={handleAddToCart}

                disabled={adding || product.availableQuantity === 0}>

                  {adding ? <span className="spinner-border spinner-border-sm me-2" /> : <FiShoppingCart className="me-2" />}

                {adding ? 'Adding...' : 'Add to Cart'}

              </button>

              {/* Rate this Product */}

              <div className="mt-4 p-3" style={{

                  background: 'var(--card-bg, #f8f9fa)',

                  borderRadius: '12px',

                  border: '1px solid var(--border-color, #e0e0e0)'


 

              }}>

                  <h6 className="mb-2">Rate this product</h6>

                <StarRating

                  rating={userRating || 0}

                  interactive={true}

                  size={24}

                  onRate={handleRate}

                />

                {userRating && (

                    <small className="text-muted mt-1 d-block">

                      You rated this {userRating} stars

                  </small>


 

                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};


 

export default ProductDetailsPage;