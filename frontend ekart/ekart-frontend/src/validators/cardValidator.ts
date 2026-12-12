export const validateCardType = (cardType: string): string => {

  if (!cardType) return 'Please select Card Type';

  return '';

};


 

export const validateCardNumber = (cardNumber: string): string => {

  if (!cardNumber || cardNumber.trim() === '') return 'Please enter a 16-digit Card Number';

  const pattern = /^\d{16}$/;

  if (!pattern.test(cardNumber.trim())) return 'Please enter a 16-digit Card Number';

  return '';

};


 

export const validateCVV = (cvv: string): string => {

  if (!cvv || cvv.trim() === '') return 'Please enter a 3-digit CVV';

  const pattern = /^\d{3}$/;

  if (!pattern.test(cvv.trim())) return 'CVV should be of 3 digits';

  return '';

};


 

export const validateNameOnCard = (name: string): string => {

  if (!name || name.trim() === '') return 'Please enter a valid Name';

  const pattern = /^[A-Za-z]+( [A-Za-z]+)*$/;

  if (!pattern.test(name.trim())) return 'Please enter a valid Name';

  return '';

};


 

export const validateExpiryDate = (date: string): string => {

  if (!date) return 'Please enter a valid Expiry Date';

  const expiryDate = new Date(date);

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  if (expiryDate <= today) return 'Expiry Date should be a future date';

  return '';

};


 