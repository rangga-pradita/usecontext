import { useTheme } from "./ThemeContext";

function App(){
  const {darkMode, setDarkMode} = useTheme();

  const handleClick = () => {
    setDarkMode(!darkMode);
  };

  return(
    <div>
      <h1>{darkMode ? "Dark!" : "Light!"}</h1>
      <button 
      onClick={handleClick}>
        {darkMode ? "Dark" : "Light"}
      </button>
    </div>
  );
}

export default App;