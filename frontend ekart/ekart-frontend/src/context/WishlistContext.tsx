import { createContext, useContext, useState, useCallback, useEffect } from 'react';


 

import { useAuth } from './AuthContext';


 

const WishlistContext = createContext(null);


 

export const WishlistProvider = ({ children }) => {


 

  const { user } = useAuth();


 

  const getStorageKey = () => `ekart_wishlist_${user?.emailId || 'guest'}`;


 

  const [wishlist, setWishlist] = useState(() => {


 

    try {


 

      const saved = localStorage.getItem(getStorageKey());


 

      return saved ? JSON.parse(saved) : [];


 

    } catch { return []; }


 

  });


 

  // Re-load wishlist when user changes


 

  useEffect(() => {


 

    try {


 

      const saved = localStorage.getItem(getStorageKey());


 

      setWishlist(saved ? JSON.parse(saved) : []);


 

    } catch { setWishlist([]); }


 

  }, [user?.emailId]);


 

  // Save to localStorage whenever wishlist changes


 

  useEffect(() => {


 

    localStorage.setItem(getStorageKey(), JSON.stringify(wishlist));


 

  }, [wishlist, user?.emailId]);


 

  const addToWishlist = useCallback((product) => {


 

    setWishlist(prev => {


 

      if (prev.find(p => p.productId === product.productId)) return prev;


 

      return [...prev, {


 

        productId: product.productId,


 

        name: product.name,


 

        brand: product.brand,


 

        price: product.price,


 

        category: product.category,


 

        description: product.description,


 

        availableQuantity: product.availableQuantity,


 

        addedAt: new Date().toISOString()


 

      }];


 

    });


 

  }, []);


 

  const removeFromWishlist = useCallback((productId) => {


 

    setWishlist(prev => prev.filter(p => p.productId !== productId));


 

  }, []);


 

  const isInWishlist = useCallback((productId) => {


 

    return wishlist.some(p => p.productId === productId);


 

  }, [wishlist]);


 

  const toggleWishlist = useCallback((product) => {


 

    if (isInWishlist(product.productId)) {


 

      removeFromWishlist(product.productId);


 

      return false; // removed


 

    } else {


 

      addToWishlist(product);


 

      return true; // added


 

    }


 

  }, [isInWishlist, removeFromWishlist, addToWishlist]);


 

  return (


 

    <WishlistContext.Provider value={{


 

      wishlist, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist,


 

      wishlistCount: wishlist.length


 

    }}>


 

      {children}


 

    </WishlistContext.Provider>


 

  );


 

};


 

export const useWishlist = () => {


 

  const context = useContext(WishlistContext);


 

  if (!context) throw new Error('useWishlist must be used within WishlistProvider');


 

  return context;


 

};


 

export default WishlistContext;