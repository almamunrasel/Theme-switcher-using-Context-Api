import React, { useMemo, useState } from 'react';
import ThemeContext from './ThemeContext';

const ThemeProvider = ({children}) => {
  const [theme,setTheme]=useState("light");

  const toggleTheme = ()=>{
    setTheme(prev=> (prev==="light"?"dark" : "light"));

  };

  const value = useMemo(()=>{
    return {theme,toggleTheme};

  },[theme]);
  return (
   <ThemeContext.Provider value={value} >
    {children}

   </ThemeContext.Provider>
  );
};

export default ThemeProvider;