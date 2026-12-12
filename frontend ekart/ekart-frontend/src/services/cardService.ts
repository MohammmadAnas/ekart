import { Card } from '../models/Card';

const getCardsKey = (email: string): string => `ekart_cards_${email}`;

 
 export const getCards = (email: string): Card[] => {
    const data = localStorage.getItem(getCardsKey(email));
    return data ? JSON.parse(data) : [];

 };

 export const getDebitCards = (email: string): Card[] =>
    getCards(email).filter(
      (c) => c.cardType.toLowerCase() === 'debit card'
  );

 export const getCreditCards = (email: string): Card[] =>
    getCards(email).filter(
      (c) => c.cardType.toLowerCase() === 'credit card'
  );

 export const addCard = ( 
    email: string,
    card: Card
  ): { success: boolean; message: string; card?: Card } => {
    const cards = getCards(email);
    const newCard: Card = { ...card, id: Date.now() };
   cards.push(newCard);
   localStorage.setItem(getCardsKey(email), JSON.stringify(cards));
   return {
      success: true,
      message: `The card has been successfully added, with card ID: ${newCard.id}`,
     card: newCard,
  };
};

 export const formatCardNumber = (cardNumber: string): string => {
    const cleaned = cardNumber.replace(/\D/g, '');
    return cleaned.replace(/(.{4})/g, '$1-').replace(/-$/, '');
  };

 
 export const formatExpiryDate = (dateStr: string): string => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${month}/${year}`;
};

 