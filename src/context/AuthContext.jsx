import { createContext, useState, useEffect, useContext, useCallback } from "react";
import { loginRequest, updateUserRequest, getUser } from "../api/users";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import rtlPlugin from "stylis-plugin-rtl";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";

const AuthContext = createContext(null);

/* مبنخزنش الباسورد في localStorage */
const withoutPassword = ({ password: _password, ...rest }) => rest;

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

  /** تسجيل الدخول عن طريق الـ API (async). بيرمي Error برسالة جاهزة للعرض */
  const login = async (email, password) => {
    const messages = {
      INVALID_EMAIL:
        language === "ar" ? "البريد الإلكتروني غير صحيح" : "Invalid email",
      INVALID_PASSWORD:
        language === "ar" ? "كلمة المرور غير صحيحة" : "Invalid password",
      BLOCKED:
        language === "ar"
          ? "هذا الحساب موقوف، تواصل مع الإدارة"
          : "This account is blocked. Please contact the administration.",
    };

    try {
      const foundUser = await loginRequest(email, password);
      if (foundUser.blocked) throw new Error("BLOCKED");

      const safeUser = withoutPassword(foundUser);
      localStorage.setItem("user", JSON.stringify(safeUser));
      setUser(safeUser);
      return safeUser;
    } catch (err) {
      throw new Error(
        messages[err.message] ||
          err.userMessage ||
          (language === "ar"
            ? "حدث خطأ، حاول مرة أخرى"
            : "Something went wrong. Please try again."),
      );
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  /** بيحفظ في الـ API الأول، ولو نجح بيحدّث المستخدم محلياً. بيرمي error لو فشل */
  const updateUser = async (changes) => {
    const saved = await updateUserRequest(user.role, user.id, changes);
    const updatedUser = withoutPassword({ ...user, ...saved, role: user.role });
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    return updatedUser;
  };

  /** بيتأكد إن الحساب المسجّل لسه موجود ومش محظور */
  const refreshUser = useCallback(async () => {
    const saved = JSON.parse(localStorage.getItem("user") || "null");
    if (!saved?.id || !saved?.role) return;
    try {
      const fresh = await getUser(saved.role, saved.id);
      if (localStorage.getItem("user") === null) return; // عمل logout أثناء الطلب
      if (fresh.blocked) {
        localStorage.removeItem("user");
        setUser(null);
        return;
      }
      const next = withoutPassword(fresh);
      localStorage.setItem("user", JSON.stringify(next));
      setUser(next);
    } catch (err) {
      if (err.response?.status === 404) {
        localStorage.removeItem("user");
        setUser(null);
      }
      // السيرفر واقع: سيب الجلسة زي ما هي
    }
  }, []);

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
        refreshUser,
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