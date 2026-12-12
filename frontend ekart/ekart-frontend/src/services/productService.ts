import API from '../config/axiosConfig';


 

export const getAllProducts = async () => {

    const response = await API.get('/product-api/products');

    return response.data;

};


 

export const getProductById = async (productId) => {

    const response = await API.get(`/product-api/product/${productId}`);

  return response.data;

};


 

export const searchProducts = async (query) => {

    const response = await API.get(`/product-api/products/search?query=${query}`);

  return response.data;

};