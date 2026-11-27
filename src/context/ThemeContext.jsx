import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const THEME_STORAGE_KEY = "theme";
const DEFAULT_IS_DARK = true;
const ThemeContext = createContext(null);

const readInitialTheme = () => {
  try {
    if (typeof window === "undefined") return DEFAULT_IS_DARK;

    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark") return true;
    if (savedTheme === "light") return false;
  } catch {
    // Keep the default theme when browser storage is unavailable.
  }

  return DEFAULT_IS_DARK;
};

const persistTheme = (isDark) => {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    }
  } catch {
    // Theme changes still work for the current session without storage access.
  }
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(readInitialTheme);

  const toggleTheme = useCallback(() => {
    setIsDark((currentTheme) => !currentTheme);
  }, []);

  useEffect(() => {
    persistTheme(isDark);
  }, [isDark]);

  const contextValue = useMemo(
    () => ({ isDark, toggleTheme }),
    [isDark, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components -- context hooks are intentionally colocated with their provider.
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }

  return context;
};
