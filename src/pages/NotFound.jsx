import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
} from "@mui/material";

import {
  Error,
  Home,
  Login,
} from "@mui/icons-material";

import { useAuth } from "../context/AuthContext";
import { doctors, patients, admins } from "../utils/data";

const translations = {
  en: {
    title: "404",
    errorType: "Page Not Found",
    desc: "The medical resource or directory path you are looking for might have been relocated, removed, or is temporarily unavailable.",
    backToHome: "Return to Dashboard",
    backToLogin: "Go to Authentication Screen",
  },
  ar: {
    title: "٤٠٤",
    errorType: "الصفحة غير موجودة",
    desc: "الرابط أو المورد الطبي الذي تحاول الوصول إليه قد يكون تم نقله، حذفه، أو أنه غير متاح في المنظومة حالياً.",
    backToHome: "العودة للوحة التحكم",
    backToLogin: "العودة لصفحة تسجيل الدخول",
  },
};

const NotFound = () => {
  const navigate = useNavigate();
  const { user, language } = useAuth();

  const t = translations[language] || translations.en;

  const getUserDashboard = () => {
    if (!user) return "/login";

    const isDoctor = doctors.find(
      (d) => d.id === user.id || d.email === user.email,
    );
    const isPatient = patients.find(
      (p) => p.id === user.id || p.email === user.email,
    );
    const isAdmin = admins.find(
      (a) => a.id === user.id || a.email === user.email,
    );

    if (isDoctor) return "/doctor-dashboard";
    if (isPatient) return "/patient-dashboard";
    if (isAdmin) return "/admin-dashboard";

    return "/login";
  };

  const handleRedirect = () => {
    const dashboardPath = getUserDashboard();
    navigate(dashboardPath);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            position: "relative",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: -40,
              right: 0,
              display: "flex",
              gap: 1,
            }}
          >
            
          </Box>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: 5,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.02)",
              position: "relative",
              overflow: "hidden",
              bgcolor: "background.paper",
              width: "100%",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: -20,
                width: 120,
                height: 120,
                bgcolor: "error.light",
                opacity: 0.1,
                borderRadius: "50%",
                filter: "blur(20px)",
              }}
            />

            <Error
              sx={{
                fontSize: 90,
                color: "error.main",
                mb: 3,
                filter: "drop-shadow(0px 4px 10px rgba(239, 68, 68, 0.2))",
              }}
            />

            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontWeight: 900,
                mb: 0.5,
                color: "text.primary",
                letterSpacing: "-2px",
                lineHeight: 1,
              }}
            >
              {t.title}
            </Typography>

            <Typography
              variant="h5"
              component="h2"
              sx={{
                mb: 2,
                fontWeight: 800,
                color: "text.primary",
                letterSpacing: "-0.5px",
              }}
            >
              {t.errorType}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                mb: 4,
                color: "text.secondary",
                maxWidth: 360,
                lineHeight: 1.7,
                fontWeight: 500,
              }}
            >
              {t.desc}
            </Typography>

            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleRedirect}
              startIcon={user ? <Home /> : <Login />}
              sx={{
                fontWeight: 700,
                px: 4,
                py: 1.6,
                borderRadius: 3,
                fontSize: "0.95rem",
                textTransform: "none",
                boxShadow: "0 4px 14px rgba(2, 132, 199, 0.2)",
                transition: "transform 0.2s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                },
              }}
            >
              {user ? t.backToHome : t.backToLogin}
            </Button>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFound;