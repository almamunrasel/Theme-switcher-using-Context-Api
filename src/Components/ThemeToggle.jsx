import React from 'react';
import useTheme from '../Contexts/useTheme';

const ThemeToggle = () => {

  const {theme,toggleTheme} = useTheme();
  return (
    <button onClick={toggleTheme} className='bg-amber-300'>
      Switch to {theme==="light"? "Dark" : "Light"} Mode
    </button>
  );
};

export default ThemeToggle;