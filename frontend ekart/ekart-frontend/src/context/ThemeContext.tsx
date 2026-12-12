import { createContext, useContext, useState, useCallback, useEffect } from 'react';


 

const ThemeContext = createContext(null);


 

export const ThemeProvider = ({ children }) => {


 

  const [isDark, setIsDark] = useState(() => {


 

    return localStorage.getItem('ekart_theme') === 'dark';


 

  });


 

  useEffect(() => {


 

    document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');


 

    localStorage.setItem('ekart_theme', isDark ? 'dark' : 'light');


 

  }, [isDark]);


 

  const toggleTheme = useCallback(() => {


 

    setIsDark(prev => !prev);


 

  }, []);


 

  return (


 

    <ThemeContext.Provider value={{ isDark, toggleTheme }}>


 

      {children}


 

    </ThemeContext.Provider>


 

  );


 

};


 

export const useTheme = () => {


 

  const context = useContext(ThemeContext);


 

  if (!context) throw new Error('useTheme must be used within ThemeProvider');


 

  return context;


 

};


 

export default ThemeContext;