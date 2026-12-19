/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext } from "react";
import * as data from "../utils/data.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import rtlPlugin from "stylis-plugin-rtl";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";

const AuthContext = createContext(null);

const cacheRtl = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

const cacheLtr = createCache({
  key: "muiltr",
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [mode, setMode] = useState(
    () => localStorage.getItem("themeMode") || "light",
  );
  const [language, setLanguage] = useState(
    () => localStorage.getItem("lang") || "ar",
  );

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const allUsers = [...data.doctors, ...data.patients, ...data.admins];

    const foundUser = allUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );

    if (!foundUser) {
      throw new Error(
        language === "ar" ? "البريد الإلكتروني غير صحيح" : "Invalid email",
      );
    }

    const isPasswordValid = foundUser.password
      ? foundUser.password === password
      : true;

    if (!isPasswordValid) {
      throw new Error(
        language === "ar" ? "كلمة المرور غير صحيحة" : "Invalid password",
      );
    }

    localStorage.setItem("user", JSON.stringify(foundUser));
    setUser(foundUser);
    return foundUser;
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const toggleThemeMode = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    localStorage.setItem("themeMode", newMode);
  };

  const toggleLanguage = () => {
    const newLang = language === "ar" ? "en" : "ar";
    setLanguage(newLang);
    localStorage.setItem("lang", newLang);
  };

  const isRtl = language === "ar";

  const theme = createTheme({
    direction: isRtl ? "rtl" : "ltr",
    palette: {
      mode: mode,
      primary: { main: "#0b66e4", light: "#4da3ff", dark: "#0849a8" },
      secondary: { main: "#06b6d4" },
      background: {
        default: mode === "light" ? "#f6faff" : "#0f172a",
        paper: mode === "light" ? "#ffffff" : "#1e293b",
      },
      ...(mode === "light" && {
        text: { primary: "#0f2a4a", secondary: "#5b6b82" },
      }),
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: isRtl ? '"Cairo", sans-serif' : '"Poppins", sans-serif',
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 999, textTransform: "none", fontWeight: 600 },
        },
      },
      MuiPaper: { styleOverrides: { rounded: { borderRadius: 16 } } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 10 } } },
    },
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        userRole: user?.role,
        isAuthenticated: !!user,
        login,
        logout,
        updateUser,
        loading,
        mode,
        language,
        toggleThemeMode,
        toggleLanguage,
        isRtl,
      }}
    >
      <CacheProvider value={isRtl ? cacheRtl : cacheLtr}>
        <ThemeProvider theme={theme}>
          <div dir={isRtl ? "rtl" : "ltr"}>{children}</div>
        </ThemeProvider>
      </CacheProvider>
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export default AuthContext;