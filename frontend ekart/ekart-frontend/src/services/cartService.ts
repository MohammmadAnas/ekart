import API from '../config/axiosConfig';


 

export const addToCart = async (cartData) => {


 

  const token = sessionStorage.getItem('ekart_token');

    const response = await API.post('/customercart-api/products', cartData, {

      headers:{

        Authorization: `Bearer ${token}`

      }

    });

    return response.data;


 

};


 

export const getCartProducts = async (email) => {

    const response = await API.get(`/customercart-api/customer/${email}/products`);

  return response.data;

};


 

export const updateCartQuantity = async (email, productId, quantity) => {

    const response = await API.put(`/customercart-api/customer/${email}/product/${productId}`, quantity);

  return response.data;

};


 

export const removeCartProduct = async (email, productId) => {

    const response = await API.delete(`/customercart-api/customer/${email}/product/${productId}`);

  return response.data;

};


 