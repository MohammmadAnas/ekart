import API from '../config/axiosConfig';


export const addCard = async (email, cardData) => {
  const response = await API.post(`/payment-api/customer/${email}/cards`, cardData);
  return response.data;
};
export const getCardsByType = async (email, cardType) => {
  console.log(sessionStorage.getItem('ekart_token'));
  const response = await API.get(`/payment-api/customer/${email}/card-type/${cardType}`);
  return response.data;
};


export const makePayment = async (email, orderId, paymentData) => {
  const token = sessionStorage.getItem('ekart_token');
  const response = await API.post(`/payment-api/customer/${email}/order/${orderId}`, paymentData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};