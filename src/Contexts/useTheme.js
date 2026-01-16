import { useContext } from "react"
import ThemeContext from "./ThemeContext"

const useTheme = ()=>{
  const context = useContext(ThemeContext);
  if(!context){
    throw new Error(" use theme must be used inside themeProvider");
  }

  return context;
}

export default useTheme;