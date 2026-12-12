import API from '../config/axiosConfig';

export const loginUser = async (credentials) => {
  const response = await API.post('/customer-api/login', credentials);
  // const token = response.headers['authorization']?.replace('Bearer ', '');
  return { data: response.data, token: response.data.token };
};

export const registerUser = async (userData) => {
  console.log(userData);
  const response = await API.post('/customer-api/register', userData);
  return response.data;
};

export const getCustomerProfile = async (email) => {
  const response = await API.get(`/customer-api/customer/${email}`);
  return response.data;
};