import { createContext, useContext, useState } from "react";

const ThemeContext = createContext({
    darkMode: false,
    setDarkMode: () => {}
});

export const ThemeProvider = ({children}) => {
    const [darkMode, setDarkMode] = useState(false);

    return(
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);