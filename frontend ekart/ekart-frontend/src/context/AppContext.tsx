import React, {

  createContext,

  useContext,

  useState,

  useEffect,

  useCallback,

  ReactNode,

} from 'react';

import { Customer } from '../models/Customer';

import { getCurrentUser, logoutCustomer } from '../services/authService';

import { getCartCount } from '../services/cartService';


 

interface AppContextType {

  currentUser: Customer | null;

  setCurrentUser: (user: Customer | null) => void;

  cartCount: number;

  refreshCartCount: () => void;

  logout: () => void;

}


 

const AppContext = createContext<AppContextType>({

  currentUser: null,

  setCurrentUser: () => {},

  cartCount: 0,

  refreshCartCount: () => {},

  logout: () => {},

});


 

export const AppProvider: React.FC<{ children: ReactNode }> = ({

  children,

}) => {

  const [currentUser, setCurrentUser] = useState<Customer | null>(

    getCurrentUser()

  );

  const [cartCount, setCartCount] = useState<number>(0);


 

  const refreshCartCount = useCallback(() => {

    const user = getCurrentUser();

    if (user?.email) {

      setCartCount(getCartCount(user.email));

    } else {

      setCartCount(0);

    }

  }, []);


 

  useEffect(() => {

    refreshCartCount();

  }, [currentUser, refreshCartCount]);


 

  const logout = () => {

    logoutCustomer();

    setCurrentUser(null);

    setCartCount(0);

  };


 

  return (

    <AppContext.Provider

      value={{ currentUser, setCurrentUser, cartCount, refreshCartCount, logout }}

    >

      {children}

    </AppContext.Provider>

  );

};


 

export const useAppContext = () => useContext(AppContext);


 