import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import BrandLogo from "../../components/Common/BrandLogo";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  IconButton,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import { keyframes } from "@mui/material/styles";
import {
  Language as LanguageIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

const slideDown = keyframes`
  0%   { opacity: 0; transform: translateY(-90vh); }
  70%  { opacity: 1; transform: translateY(14px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
  const { login, language, mode, toggleThemeMode, toggleLanguage } = useAuth();
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { email: "", password: "" } });

  // بيربط حقل RHF بـ MUI TextField (عشان الـ focus على أول خطأ يشتغل)
  const reg = (name, rules) => {
    const { ref, ...rest } = register(name, rules);
    return { ...rest, inputRef: ref };
  };

  const translations = {
    en: {
      title: "Medical Care System",
      subtitle: "Sign in to manage your healthcare dashboard",
      emailLabel: "Email Address",
      passLabel: "Password",
      btn: "Sign In",
      emailRequired: "Email is required",
      emailInvalid: "Please enter a valid email address",
      passRequired: "Password is required",
      hintTitle: "Quick Testing Accounts:",
      hintAdmin: "Admin: reemadmin111@gmail.com",
      hintPatient: "Patient: patient101@gmail.com (Password: 123456)",
    },
    ar: {
      title: "منظومة الرعاية الطبية",
      subtitle: "قم بتسجيل الدخول لإدارة لوحة التحكم الخاصة بك",
      emailLabel: "البريد الإلكتروني",
      passLabel: "كلمة المرور",
      btn: "تسجيل الدخول",
      emailRequired: "البريد الإلكتروني مطلوب",
      emailInvalid: "من فضلك أدخلي بريداً إلكترونياً صحيحاً",
      passRequired: "كلمة المرور مطلوبة",
      hintTitle: "حسابات سريعة للتجربة:",
      hintAdmin: "مدير النظام: reemadmin111@gmail.com",
      hintPatient: "مريض: patient101@gmail.com (كلمة المرور: 123456)",
    },
  };

  const t = translations[language];

  const onSubmit = async ({ email, password }) => {
    setServerError("");
    try {
      const loggedInUser = await login(email.trim(), password);

      if (loggedInUser.role === "admin") {
        navigate("/admin-dashboard");
      } else if (loggedInUser.role === "doctor") {
        navigate("/doctor-dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setServerError(err.message);
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflowX: "hidden",
        px: 3,
        py: 3,
        backgroundImage:
          "linear-gradient(135deg, rgba(2, 132, 199, 0.9), rgba(3, 105, 161, 0.85)), url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 16,
          right: language === "en" ? 16 : "auto",
          left: language === "ar" ? 16 : "auto",
          display: "flex",
          gap: 1,
          zIndex: 10,
        }}
      >
        <IconButton
          onClick={toggleLanguage}
          color="primary"
          sx={{ bgcolor: "background.paper", boxShadow: 1 }}
        >
          <LanguageIcon />
        </IconButton>
        <IconButton
          onClick={toggleThemeMode}
          color="primary"
          sx={{ bgcolor: "background.paper", boxShadow: 1 }}
        >
          {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
      </Box>

      <Card
        sx={{
          width: "100%",
          maxWidth: 440,
          borderRadius: 4,
          p: 2,
          animation: `${slideDown} 0.9s cubic-bezier(0.22, 1, 0.36, 1) both`,
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      >
        <CardContent>
          <Box
            sx={{
              mb: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Box sx={{ mb: 2 }}>
              <BrandLogo size="lg" />
            </Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", color: "text.primary", mb: 1 }}
            >
              {t.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t.subtitle}
            </Typography>
          </Box>

          {serverError && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {serverError}
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              fullWidth
              label={t.emailLabel}
              type="email"
              variant="outlined"
              placeholder="example@domain.com"
              sx={{ mb: 2.5 }}
              slotProps={{ inputLabel: { shrink: true } }}
              error={!!errors.email}
              helperText={errors.email?.message}
              {...reg("email", {
                required: t.emailRequired,
                pattern: { value: EMAIL_REGEX, message: t.emailInvalid },
              })}
            />

            <TextField
              fullWidth
              label={t.passLabel}
              type={showPassword ? "text" : "password"}
              variant="outlined"
              placeholder="••••••"
              sx={{ mb: 3 }}
              error={!!errors.password}
              helperText={errors.password?.message}
              slotProps={{
                inputLabel: { shrink: true },
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              {...reg("password", { required: t.passRequired })}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={isSubmitting}
              sx={{
                py: 1.5,
                fontSize: "16px",
                boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)",
              }}
            >
              {isSubmitting ? <CircularProgress size={24} color="inherit" /> : t.btn}
            </Button>
          </form>

          <Typography
            variant="body2"
            sx={{ mt: 2, textAlign: "center", color: "text.secondary" }}
          >
            {language === "ar" ? "ليس لديك حساب؟ " : "Don't have an account? "}
            <Typography
              component="span"
              onClick={() => navigate("/register")}
              sx={{
                color: "primary.main",
                cursor: "pointer",
                fontWeight: "bold",
                textDecoration: "underline",
                "&:hover": { color: "primary.dark" },
              }}
            >
              {language === "ar" ? "سجل الآن" : "Sign Up"}
            </Typography>
          </Typography>

          <Box
            sx={{
              mt: 4,
              p: 2,
              bgcolor: mode === "light" ? "#f1f5f9" : "#1e293b",
              borderRadius: 2,
              border: "1px dashed",
              borderColor: "divider",
            }}
          >
            <Typography
              variant="caption"
              display="block"
              sx={{ fontWeight: "bold", mb: 1, color: "primary.main" }}
            >
              {t.hintTitle}
            </Typography>
            <Typography
              variant="caption"
              display="block"
              color="text.secondary"
              sx={{ fontFamily: "monospace" }}
            >
              • {t.hintAdmin}
            </Typography>
            <Typography
              variant="caption"
              display="block"
              color="text.secondary"
              sx={{ fontFamily: "monospace" }}
            >
              • {t.hintPatient}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
