// Simulated product ratings — stored in localStorage

// Generates consistent random ratings for each product based on productId


 

const getStorageKey = () => 'ekart_ratings';


 

const generateRating = (productId) => {


 

  const seed = productId * 2654435761 % 2147483647;

  const rating = 3.2 + (seed % 18) / 10; // between 3.2 and 5.0

  const count = 10 + (seed % 490); // between 10 and 500


 

  return { rating: Math.min(5, parseFloat(rating.toFixed(1))), count };

};


 

export const getProductRating = (productId) => {


 

  try {

    const stored = JSON.parse(localStorage.getItem(getStorageKey()) || '{}');

    if (stored[productId]) return stored[productId];

    const generated = generateRating(productId);

    stored[productId] = generated;

    localStorage.setItem(getStorageKey(), JSON.stringify(stored));


 

    return generated;

  } catch {

    return generateRating(productId);

  }


 

};


 

export const submitRating = (productId, userRating) => {


 

  try {

    const stored = JSON.parse(localStorage.getItem(getStorageKey()) || '{}');

    const current = stored[productId] || generateRating(productId);

    // Simulate adding a new rating


 

    const newCount = current.count + 1;

    const newRating = parseFloat(

      ((current.rating * current.count + userRating) / newCount).toFixed(1)

    );


 

    stored[productId] = { rating: newRating, count: newCount, userRating };

    localStorage.setItem(getStorageKey(), JSON.stringify(stored));


 

    return stored[productId];

  } catch {

    return { rating: userRating, count: 1, userRating };

  }


 

};


 

export const getUserRating = (productId) => {


 

  try {

    const stored = JSON.parse(localStorage.getItem(getStorageKey()) || '{}');

    return stored[productId]?.userRating || null;

  } catch {

    return null;

  }


 

};