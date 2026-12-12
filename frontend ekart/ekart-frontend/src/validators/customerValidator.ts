export const validateName = (name: string): string => {

  if (!name || name.trim() === '') return 'Name is mandatory';

  const namePattern = /^[A-Za-z]+( [A-Za-z]+)*$/;

  if (!namePattern.test(name.trim())) return 'Name Pattern is invalid';

  return '';

};


 

export const validateEmail = (email: string): string => {

  if (!email || email.trim() === '') return 'EMail ID is mandatory';

  // const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // return .test(email);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'EMail ID Pattern is invalid';

  return '';

};


 

export const validatePhoneNumber = (phone: string): string => {

  if (!phone || phone.trim() === '') return 'Phone Number is mandatory';

  const phonePattern = /^[0-9]{10}$/;

  if (!phonePattern.test(phone.trim())) return 'Phone Number Pattern is invalid';

  return '';

};


 

export const validatePassword = (password: string): string => {

  if (!password) return 'Password is mandatory';

  // At least one uppercase, one lowercase, one digit, one special char, min 8 chars

  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-=])[A-Za-z\d@$!%*?&#^()_+\-=]{8,}$/;

  if (!passwordPattern.test(password)) return 'Password Pattern is invalid';

  return '';

};


 

export const validateAddress = (address: string): string => {

  if (!address || address.trim() === '') return 'Address is mandatory';

  return '';

};


 

export const validateConfirmPassword = (password: string, confirmPassword: string): string => {

  if (!confirmPassword) return 'Please re-enter the password';

  if (password !== confirmPassword) return 'Passwords do not match';

  return '';

};


 