

import './App.css'
import ThemeToggle from './Components/ThemeToggle';
import useTheme from './Contexts/useTheme'


function App() {

  const {theme} = useTheme();



  return (
  <div className={`app ${theme}`}>
    <ThemeToggle></ThemeToggle>
    <h1>Theme Context Example</h1>

  </div>
    
  )
}

export default App
