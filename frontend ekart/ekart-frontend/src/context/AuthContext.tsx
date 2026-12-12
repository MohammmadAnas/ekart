import React,{ createContext, useContext, useState, useCallback } from 'react';

 
const AuthContext = createContext<any>(null);
 export const AuthProvider = ({ children }) => {
        const [user, setUser] = useState(() => {
          const saved = sessionStorage.getItem('ekart_user');
          return saved ? JSON.parse(saved) : null;
    
 
});
     const [token, setToken] = useState(() => {
          return sessionStorage.getItem('ekart_token') || null;
    
 
});
     const login = useCallback((userData, jwtToken) => {
          setUser(userData);
          setToken(jwtToken);
          sessionStorage.setItem('ekart_user', JSON.stringify(userData));
          sessionStorage.setItem('ekart_token', jwtToken);
    
 
}, []);
     const logout = useCallback(() => {
          setUser(null);
          setToken(null);
          sessionStorage.removeItem('ekart_user');
          sessionStorage.removeItem('ekart_token');
    
 
}, []);
     const isAuthenticated = !!token;
     return (
          <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated }}>
            {children}
       </AuthContext.Provider>
   
 
);
};
   export const useAuth = () => {
        const context = useContext(AuthContext);
        if (!context) {
          throw new Error('useAuth must be used within an AuthProvider');
    
 
}
     return context;
};
   export default AuthContext;