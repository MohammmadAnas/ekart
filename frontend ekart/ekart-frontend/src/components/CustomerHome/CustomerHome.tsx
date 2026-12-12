import React, { useState, useEffect, useRef } from 'react';

import { Link } from 'react-router-dom';

import Navbar from '../Navbar/Navbar';

import {

 getAllProducts,

 searchProducts,

 getSearchSuggestions,

} from '../../services/productService';

import { Product } from '../../models/Product';

import { getProductImage } from '../../utils/imageHelper';

import './CustomerHome.css';


 

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {

 const [imgError, setImgError] = useState(false);

 const imgSrc = getProductImage(product.imageId);


 

 return (

   <Link to={`/products/${product.id}`} className="product-card">

     <div className="product-card-title">

       {product.brand} - {product.name}

     </div>

     <div className="product-card-img-wrap">

       {!imgError && imgSrc ? (

         <img

           src={imgSrc}

           alt={product.name}

           className="product-card-img"

           onError={() => setImgError(true)}

         />

       ) : (

         <div className="product-img-placeholder">📦</div>

       )}

     </div>

     <div className="product-card-price">Rs.{product.price.toLocaleString()}</div>

   </Link>

 );

};


 

const CustomerHome: React.FC = () => {

 const [products, setProducts] = useState<Product[]>(getAllProducts());

 const [query, setQuery] = useState('');

 const [suggestions, setSuggestions] = useState<string[]>([]);

 const [showSuggestions, setShowSuggestions] = useState(false);

 const inputRef = useRef<HTMLDivElement>(null);


 

 const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {

   const val = e.target.value;

   setQuery(val);

   if (val.trim()) {

     setSuggestions(getSearchSuggestions(val));

     setShowSuggestions(true);

   } else {

     setSuggestions([]);

     setShowSuggestions(false);

     setProducts(getAllProducts());

   }

 };


 

 const handleSearch = () => {

   setProducts(searchProducts(query));

   setShowSuggestions(false);

 };


 

 const handleSuggestionClick = (suggestion: string) => {

   setQuery(suggestion);

   setProducts(searchProducts(suggestion));

   setShowSuggestions(false);

 };


 

 const handleKeyDown = (e: React.KeyboardEvent) => {

   if (e.key === 'Enter') handleSearch();

   if (e.key === 'Escape') setShowSuggestions(false);

 };


 

 useEffect(() => {

   const handleClickOutside = (e: MouseEvent) => {

     if (inputRef.current && !inputRef.current.contains(e.target as Node)) {

       setShowSuggestions(false);

     }

   };

   document.addEventListener('mousedown', handleClickOutside);

   return () => document.removeEventListener('mousedown', handleClickOutside);

 }, []);


 

 return (

   <div className="home-wrapper">

     <Navbar />

     <div className="home-content">

       <div className="search-bar-wrapper" ref={inputRef}>

         <div className="search-bar-row">

           <input

             type="text"

             className="search-input"

             placeholder="Search using product name or brand.."

             value={query}

             onChange={handleQueryChange}

             onKeyDown={handleKeyDown}

             onFocus={() => query && setShowSuggestions(true)}

           />

           <button className="search-btn" onClick={handleSearch}>

             Search

           </button>

         </div>

         {showSuggestions && suggestions.length > 0 && (

           <ul className="suggestions-list">

             {suggestions.map((s) => (

               <li key={s} className="suggestion-item" onMouseDown={() => handleSuggestionClick(s)}>

                 {s}

               </li>

             ))}

           </ul>

         )}

       </div>


 

       {products.length === 0 ? (

         <div className="no-products">No products available!!</div>

       ) : (

         <div className="products-grid">

           {products.map((p) => (

             <ProductCard key={p.id} product={p} />

           ))}

         </div>

       )}

     </div>

   </div>

 );

};


 

export default CustomerHome;

