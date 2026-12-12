import { useState, useEffect, useMemo } from 'react';

import { useNavigate } from 'react-router-dom';

import { getAllProducts, searchProducts } from '../services/productService';

import { toast } from 'react-toastify';

import { FiSearch, FiShoppingBag, FiHeart, FiFilter, FiX } from 'react-icons/fi';

import { ProductIcon, getSimpleName } from '../utils/productIcons';

import { getProductRating } from '../utils/ratings';

import { useWishlist } from '../context/WishlistContext';

import StarRating from '../components/StarRating';


 

const CustomerHomePage = () => {


 

    const [products, setProducts] = useState([]);

    const [searchQuery, setSearchQuery] = useState('');

    const [suggestions, setSuggestions] = useState([]);

    const [loading, setLoading] = useState(true);

    const [showFilters, setShowFilters] = useState(false);


 

    // Filter states

    const [selectedCategory, setSelectedCategory] = useState('All');

    const [priceRange, setPriceRange] = useState([0, 100000]);

    const [sortBy, setSortBy] = useState('default');

    const [minRating, setMinRating] = useState(0);

    const navigate = useNavigate();

    const { isInWishlist, toggleWishlist } = useWishlist();


 

    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {


 

        try {

            setLoading(true);

            const data = await getAllProducts();

            setProducts(data);

            // Set max price from products

            const maxP = Math.max(...data.map(p => p.price || 0), 100000);

            setPriceRange([0, maxP]);

        } catch (err) {

            toast.error('Failed to load products');

        } finally {

            setLoading(false);

        }


 

    };

    const handleSearch = async (e) => {

        e.preventDefault();

        if (!searchQuery.trim()) {

            fetchProducts();

            return;

        }

        try {

            setLoading(true);

            const data = await searchProducts(searchQuery);

            setProducts(data);

            setSuggestions([]);

            if (data.length === 0) toast.info('No products found matching your search');

        } catch (err) {

            toast.error('Search failed');

        } finally {

            setLoading(false);

        }

    };


 

    const handleQueryChange = async (value) => {

        setSearchQuery(value);

        if (value.length >= 2) {

            try {

                const data = await searchProducts(value);

                setSuggestions(data.slice(0, 5));

            } catch { setSuggestions([]); }

        } else {

            setSuggestions([]);

        }

    };


 

    // Get unique categories

    const categories = useMemo(() => {

        const cats = [...new Set(products.map(p => p.category))];

        return ['All', ...cats];

    }, [products]);


 

    // Apply filters

    const filteredProducts = useMemo(() => {

        let result = [...products];

        // Category filter

        if (selectedCategory !== 'All') {

            result = result.filter(p => p.category === selectedCategory);

        }

        // Price filter

        result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Rating filter

        if (minRating > 0) {

            result = result.filter(p => {

                const { rating } = getProductRating(p.productId);

                return rating >= minRating;

            });

        }


 

        // Sort

        switch (sortBy) {

            case 'price-low': result.sort((a, b) => a.price - b.price); break;

            case 'price-high': result.sort((a, b) => b.price - a.price); break;

            case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;

            case 'rating':

                result.sort((a, b) => getProductRating(b.productId).rating - getProductRating(a.productId).rating);

                break;

            default: break;

        }


 

        return result;

    }, [products, selectedCategory, priceRange, sortBy, minRating]);


 

    const handleWishlistToggle = (e, product) => {

        e.stopPropagation();

        const added = toggleWishlist(product);

        toast.success(added ? 'Added to wishlist ❤️' : 'Removed from wishlist');

    };


 

    const maxPrice = Math.max(...products.map(p => p.price || 0), 100000);


 

    return (

        <div className="page-container">

            <div className="container-fluid px-4">

                {/* Search Bar */}

                <div className="row justify-content-center mb-4">

                    <div className="col-md-8 col-lg-6">

                        <form onSubmit={handleSearch} className="position-relative">

                            <div className="input-group">

                                <span className="input-group-text bg-white border-end-0">

                                    <FiSearch size={18} className="text-muted" />

                                </span>


 

                                <input type="text" className="form-control border-start-0 py-2"

                                    placeholder="Search products by name or brand..."

                                    value={searchQuery} onChange={e => handleQueryChange(e.target.value)} />


 

                                <button type="button"

                                    className={`btn ${showFilters ? 'btn-primary' : 'btn-outline-secondary'}`}

                                    onClick={() => setShowFilters(!showFilters)}

                                    title="Toggle Filters">

                                    <FiFilter size={16} />

                                </button>


 

                                <button type="submit" className="btn btn-primary px-4">Search</button>

                            </div>


 

                            {/* Autocomplete Suggestions */}


 

                            {suggestions.length > 0 && (

                                <div className="position-absolute w-100 mt-1" style={{

                                    background: '#fff', borderRadius: '6px',

                                    border: '1px solid #ddd', zIndex: 1000,

                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'

                                }}>

                                    {suggestions.map(s => (

                                        <div key={s.productId} className="px-3 py-2 suggestion-item"

                                            onClick={() => { navigate(`/product/${s.productId}`); setSuggestions([]); }}

                                            style={{ cursor: 'pointer', color: '#333', borderBottom: '1px solid #f0f0f0' }}>

                                            <strong>{getSimpleName(s)}</strong> <span style={{ color: '#888' }}>— {s.brand}</span>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </form>

                    </div>

                </div>


 

  {/* Filters Panel */}

                {

                    showFilters && (

                        <div className="filter-panel mb-4">

                            <div className="row g-3 align-items-end">

                                {/* Category Tabs */}

                                <div className="col-md-3">

                                    <label className="form-label fw-bold" style={{ fontSize: '0.85rem' }}>Category</label>

                                    <div className="d-flex flex-wrap gap-1">

                                        {categories.map(cat => (

                                            <button key={cat}

                                                className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-secondary'}`}

                                                onClick={() => setSelectedCategory(cat)}

                                                style={{ borderRadius: '20px', fontSize: '0.8rem' }}>

                                                {cat}

                                            </button>

                                        ))}

                                    </div>

                                </div>

                                {/* Price Range */}

                                <div className="col-md-3">

                                    <label className="form-label fw-bold" style={{ fontSize: '0.85rem' }}>

                                        Price: ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}

                                    </label>

                                    <input type="range" className="form-range" min={0} max={maxPrice}

                                        value={priceRange[1]}

                                        onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])} />

                                </div>

                                {/* Sort */}

                                <div className="col-md-2">

                                    <label className="form-label fw-bold" style={{ fontSize: '0.85rem' }}>Sort By</label>

                                    <select className="form-select form-select-sm" value={sortBy}

                                        onChange={e => setSortBy(e.target.value)}>

                                        <option value="default">Default</option>

                                        <option value="price-low">Price: Low → High</option>

                                        <option value="price-high">Price: High → Low</option>

                                        <option value="name">Name: A → Z</option>

                                        <option value="rating">Rating: High → Low</option>

                                    </select>

                                </div>

                                {/* Min Rating */}

                                <div className="col-md-2">

                                    <label className="form-label fw-bold" style={{ fontSize: '0.85rem' }}>Min Rating</label>

                                    <div className="d-flex gap-1">

                                        {[0, 3, 3.5, 4, 4.5].map(r => (

                                            <button key={r}

                                                className={`btn btn-sm ${minRating === r ? 'btn-warning' : 'btn-outline-secondary'}`}

                                                onClick={() => setMinRating(r)}

                                                style={{ borderRadius: '20px', fontSize: '0.75rem', padding: '2px 8px' }}>

                                                {r === 0 ? 'All' : `${r}★+`}

                                            </button>

                                        ))}

                                    </div>

                                </div>

                                {/* Clear Filters */}

                                <div className="col-md-2 text-end">

                                    <button className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1 ms-auto"


 

                                        onClick={() => { setSelectedCategory('All'); setPriceRange([0, maxPrice]); setSortBy('default'); setMinRating(0); }}>

                                        <FiX size={14} /> Clear All

                                    </button>

                                </div>

                            </div>

                            <div className="mt-2">

                                <small className="text-muted">

                                    Showing {filteredProducts.length} of {products.length} products

                                </small>

                            </div>

                        </div>

                    )

                }

                {/* Products Grid */}

                {

                    loading ? (

                        <div className="text-center py-5">

                            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }} />

                            <p className="text-muted mt-3">Loading products...</p>

                        </div>

                    ) : filteredProducts.length === 0 ? (

                        <div className="text-center py-5">

                            <FiShoppingBag size={60} className="text-muted" />

                            <h4 className="mt-3 text-secondary">No products found</h4>

                            {showFilters && (

                                <button className="btn btn-outline-primary mt-2"

                                    onClick={() => { setSelectedCategory('All'); setPriceRange([0, maxPrice]); setSortBy('default'); setMinRating(0); }}>

                                    Clear Filters

                                </button>

                            )}

                        </div>

                    ) : (

                        <div className="row g-4">

                            {filteredProducts.map(product => {

                                const { rating, count } = getProductRating(product.productId);

                                const wishlisted = isInWishlist(product.productId);

                                return (

                                    <div key={product.productId} className="col-sm-6 col-md-4 col-lg-3">

                                        <div className="product-card" onClick={() => navigate(`/product/${product.productId}`)}>

                                            {/* Wishlist Heart */}

                                            <button

                                                className="wishlist-heart-btn"

                                                onClick={(e) => handleWishlistToggle(e, product)}

                                                title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}

                                            >

                                                <FiHeart

                                                    size={18}

                                                    style={{

                                                        color: wishlisted ? '#ef4444' : '#ccc',

                                                        fill: wishlisted ? '#ef4444' : 'none',

                                                        transition: 'all 0.2s ease',

                                                    }}

                                                />

                                            </button>

                                            <div className="product-img-wrapper">

                                                <ProductIcon product={product} size={48} />

                                            </div>

                                            <div className="product-info">

                                                <span className="product-category">{product.category}</span>

                                                <h5 className="product-name">{getSimpleName(product)}</h5>

                                                <p className="product-brand">{product.brand}</p>

                                                <StarRating rating={rating} count={count} size={12} />

                                                <div className="d-flex justify-content-between align-items-center mt-2">

                                                    <span className="product-price">₹{product.price?.toLocaleString()}</span>

                                                    <span className={`product-stock ${product.availableQuantity > 0 ? 'in-stock' : 'out-stock'}`}>

                                                        {product.availableQuantity > 0 ? 'In Stock' : 'Out of Stock'}

                                                    </span>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                    )

                }

            </div >

        </div >

    );

};


 

export default CustomerHomePage;