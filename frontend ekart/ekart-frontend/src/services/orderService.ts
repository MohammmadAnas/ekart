import API from '../config/axiosConfig';


 

export const placeOrder = async (orderData) => {

  const response = await API.post('/customerorder-api/place-order', orderData);

  return response.data;


 

};


 

export const getOrders = async (email) => {

  const response = await API.get(`/customerorder-api/customer/${email}/orders`);

  return response.data;

};


 