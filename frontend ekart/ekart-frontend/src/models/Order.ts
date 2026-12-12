import { CartItem } from './CartItem';

 
export interface Order {
      orderId: number;
      dateTime: string;
      shippingAddress: string;
      paymentMethod: string;
      price: number;
      items: CartItem[];
    
 }
 
 