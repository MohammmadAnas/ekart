import React, { useState, useEffect } from 'react';

import { useParams, useNavigate } from 'react-router-dom';

import Navbar from '../Navbar/Navbar';

import { getProductById } from '../../services/productService';

import { addToCart } from '../../services/cartService';

import { useAppContext } from '../../context/AppContext';

import { Product } from '../../models/Product';

import { getProductImage } from '../../utils/imageHelper';

import './ProductDetails.css';


 

const ProductDetails: React.FC = () => {

 const { id } = useParams<{ id: string }>();

 const navigate = useNavigate();

 const { currentUser, refreshCartCount } = useAppContext();

 const [product, setProduct] = useState<Product | null>(null);

 const [message, setMessage] = useState('');

 const [msgSuccess, setMsgSuccess] = useState(false);

 const [imgError, setImgError] = useState(false);


 

 useEffect(() => {


 

  const loadProduct = async()=>{

    if(!id){

      navigate('/home');

      return;

    }


 

  const product = await getProductById(Number(id));


 

   if (product) {

     setProduct(product);

   }else {

    navigate('/home');

   }

  };

 }, [id, navigate]);


 

 const handleAddToCart = () => {

   if (!product || !currentUser) return;

   const result = addToCart(currentUser.email, product);

   setMessage(result.message);

   setMsgSuccess(result.success);

   if (result.success) refreshCartCount();

 };


 

 if (!product) return null;


 

 const imgSrc = getProductImage(product.imageId);


 

 return (

   <div className="details-wrapper">

     <Navbar />

     <div className="details-content">

       <div className="search-bar-row details-search">

         <input

           type="text"

           className="search-input"

           placeholder="Search using product name or brand.."

           onKeyDown={(e) => { if (e.key === 'Enter') navigate('/home'); }}

         />

         <button className="search-btn" onClick={() => navigate('/home')}>Search</button>

       </div>


 

       <button className="back-btn" onClick={() => navigate(-1)}>Back</button>


 

       {message && (

         <div className={`server-message ${msgSuccess ? 'success' : 'warning'}`}>

           {message}

         </div>

       )}


 

       <div className="product-detail-card">

         <div className="product-detail-img-wrap">

           {!imgError && imgSrc ? (

             <img

               src={imgSrc}

               alt={product.name}

               className="product-detail-img"

               onError={() => setImgError(true)}

             />

           ) : (

             <div className="product-img-placeholder-lg">📦</div>

           )}

           <button className="btn-add-to-cart" onClick={handleAddToCart}>Add to Cart</button>

         </div>


 

         <div className="product-detail-info">

           <h2 className="product-detail-name">{product.brand} {product.name}</h2>

           <table className="product-info-table">

             <tbody>

               <tr>

                <th scope='row' className='info-label'>Category</th>

                 <td>{product.category}</td>

               </tr>

               <tr>

                 <td className="info-label">Features</td>

                 <td>{product.features}</td>

               </tr>

               <tr>

                 <td className="info-label">Price</td>

                 <td className="info-price">Rs.{product.price.toLocaleString()}</td>

               </tr>

             </tbody>

           </table>

         </div>

       </div>

     </div>

   </div>

 );

};


 

export default ProductDetails;

