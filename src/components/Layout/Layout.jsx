import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Menu,
  MenuItem,
  Avatar,
  Tooltip,
  Divider,
  Fab,
  Zoom,
  Snackbar,
  Alert,
  useScrollTrigger,
} from "@mui/material";
import {
  Brightness4,
  Brightness7,
  Language,
  ArrowUpward,
  AccountCircle,
  ExitToApp,
  Dashboard,
  Search,
  Menu as MenuIcon,
  CalendarMonth,
} from "@mui/icons-material";
import BrandLogo from "../Common/BrandLogo";
import { useAuth } from "../../context/AuthContext";

function ScrollTop({ children }) {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 200,
  });
  const handleClick = (e) => {
    const anchor = (e.target.ownerDocument || document).querySelector(
      "#back-to-top-anchor",
    );
    if (anchor) {
      anchor.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
  return (
    <Zoom in={trigger}>
      <Box
        onClick={handleClick}
        role="presentation"
        sx={{ position: "fixed", bottom: 24, right: 24, zIndex: 1000 }}
      >
        {children}
      </Box>
    </Zoom>
  );
}

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, userRole, mode, toggleThemeMode, language: lang, toggleLanguage } = useAuth();
  const [toast, setToast] = useState({ open: false, message: "", severity: "info" });
  const hideToast = () => setToast({ ...toast, open: false });

  const translations = {
    en: {
      app_name: "MedCare Medical Clinic",
      brand: "MedCare",
      brand_sub: "Medical Clinic",
      nav_home: "Home",
      nav_about: "About",
      nav_services: "Services",
      nav_doctors: "Doctors",
      nav_contact: "Contact",
      book: "Book Appointment",
      login: "Login",
      search_doctors: "Search Doctors",
      my_appointments: "My Appointments",
      doctor_dashboard: "Doctor Dashboard",
      admin_dashboard: "Admin Dashboard",
      patient_dashboard: "Patient Dashboard",
      edit_profile: "Edit Profile",
      logout: "Logout",
      confirm: "All rights reserved.",
      patient: "Patient",
      doctor: "Doctor",
      admin: "Admin"
    },
    ar: {
      app_name: "عيادة ميد كير الطبية",
      brand: "ميد كير",
      brand_sub: "عيادة طبية",
      nav_home: "الرئيسية",
      nav_about: "من نحن",
      nav_services: "الخدمات",
      nav_doctors: "الأطباء",
      nav_contact: "تواصل معنا",
      book: "احجز موعد",
      login: "تسجيل الدخول",
      search_doctors: "ابحث عن أطباء",
      my_appointments: "مواعيدي",
      doctor_dashboard: "لوحة الطبيب",
      admin_dashboard: "لوحة الإدارة",
      patient_dashboard: "لوحة المريض",
      edit_profile: "تعديل الملف الشخصي",
      logout: "تسجيل الخروج",
      confirm: "جميع الحقوق محفوظة.",
      patient: "مريض",
      doctor: "طبيب",
      admin: "مدير"
    },
  };
  const t = (key) => translations[lang]?.[key] || key;
  const userNameString = user?.name 
    ? (typeof user.name === 'string' ? user.name : (user.name[lang] || user.name.en || "User"))
    : "User";
  const [anchorElUser, setAnchorElUser] = useState(null);
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const handleLogout = () => {
    handleCloseUserMenu();
    logout();
    navigate("/login");
  };
  const handleProfileEdit = () => {
    handleCloseUserMenu();

    if (userRole === "doctor") {
      navigate("/doctor-profile-edit");
    } else if (userRole === "admin") {
      navigate("/admin-profile-edit");
    } else {
      navigate("/profile");
    }
  };
  const handleDashboardRedirect = () => {
    handleCloseUserMenu();
    if (userRole === "admin") {
      navigate("/admin-dashboard");
    } else if (userRole === "doctor") {
      navigate("/doctor-dashboard");
    } else {
      navigate("/patient-dashboard");
    }
  };

  const isActive = (path) => location.pathname === path;
  const isHome = location.pathname === "/";
  const [mobileAnchor, setMobileAnchor] = useState(null);

  const homeLinks = [
    { id: "home", label: t("nav_home") },
    { id: "about", label: t("nav_about") },
    { id: "services", label: t("nav_services") },
    { id: "doctors", label: t("nav_doctors") },
    { id: "contact", label: t("nav_contact") },
  ];

  const goSection = (id) => {
    setMobileAnchor(null);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  };

  const handleBook = () => {
    setMobileAnchor(null);
    if (!user) navigate("/login");
    else if (userRole === "doctor") navigate("/doctor-dashboard");
    else if (userRole === "admin") navigate("/admin-dashboard");
    else navigate("/search");
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <div id="back-to-top-anchor" />
      <AppBar
        position="sticky"
        color="default"
        elevation={0}
        sx={{
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid",
          borderColor: "divider",
          backgroundColor:
            mode === "dark"
              ? "rgba(30, 41, 59, 0.9)"
              : "rgba(255, 255, 255, 0.92)",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            {/* Logo */}
            <BrandLogo showSub onClick={() => navigate("/")} />

            {/* Menu Links for Desktop */}
            <Box sx={{ display: { xs: isHome ? "none" : "flex", md: "flex" }, gap: 1, alignItems: "center" }}>
              {isHome &&
                homeLinks.map((l) => (
                  <Button
                    key={l.id}
                    color="inherit"
                    onClick={() => goSection(l.id)}
                    sx={{
                      px: 1.5,
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      color: l.id === "home" ? "primary.main" : "text.primary",
                      borderRadius: 1,
                      borderBottom: "2px solid",
                      borderColor: l.id === "home" ? "primary.main" : "transparent",
                    }}
                  >
                    {l.label}
                  </Button>
                ))}
              {/* Patient Navigation */}
              {!isHome && userRole === "patient" && (
                <>
                  <Button
                    onClick={() => navigate("/search")}
                    startIcon={<Search />}
                    variant={isActive("/search") ? "contained" : "text"}
                    color="primary"
                    sx={{ px: 2 }}
                  >
                    {t("search_doctors")}
                  </Button>
                  <Button
                    onClick={() => navigate("/patient-dashboard")}
                    startIcon={<Dashboard />}
                    variant={
                      isActive("/patient-dashboard") ? "contained" : "text"
                    }
                    color="primary"
                    sx={{ px: 2 }}
                  >
                    {t("my_appointments")}
                  </Button>
                </>
              )}
              {/* Doctor Navigation */}
              {!isHome && userRole === "doctor" && (
                <Button
                  onClick={() => navigate("/doctor-dashboard")}
                  startIcon={<Dashboard />}
                  variant={isActive("/doctor-dashboard") ? "contained" : "text"}
                  color="primary"
                  sx={{ px: 2 }}
                >
                  {t("doctor_dashboard")}
                </Button>
              )}
              {!isHome && userRole === "admin" && (
                <Button
                  onClick={() => navigate("/admin-dashboard")}
                  startIcon={<Dashboard />}
                  variant={isActive("/admin-dashboard") ? "contained" : "text"}
                  color="primary"
                  sx={{ px: 2 }}
                >
                  {t("admin_dashboard")}
                </Button>
              )}
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Tooltip title={lang === "en" ? "العربية" : "English"}>
                <IconButton onClick={toggleLanguage} color="inherit">
                  <Language />
                  <Typography
                    variant="body2"
                    sx={{ ml: 0.5, fontWeight: "bold", fontSize: "0.8rem" }}
                  >
                    {lang === "en" ? "AR" : "EN"}
                  </Typography>
                </IconButton>
              </Tooltip>

              <Tooltip title={mode === "dark" ? "Light Mode" : "Dark Mode"}>
                <IconButton onClick={toggleThemeMode} color="inherit">
                  {mode === "dark" ? <Brightness7 /> : <Brightness4 />}
                </IconButton>
              </Tooltip>
              {!user && (
                <Button
                  onClick={() => navigate("/login")}
                  sx={{ display: { xs: "none", sm: "inline-flex" }, fontWeight: 700 }}
                >
                  {t("login")}
                </Button>
              )}
              <Button
                variant="contained"
                onClick={handleBook}
                sx={{ display: { xs: "none", sm: "inline-flex" }, px: 2.5, whiteSpace: "nowrap" }}
              >
                {t("book")}
              </Button>
              <IconButton
                sx={{ display: { xs: "inline-flex", md: "none" } }}
                onClick={(e) => setMobileAnchor(e.currentTarget)}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={mobileAnchor}
                open={Boolean(mobileAnchor)}
                onClose={() => setMobileAnchor(null)}
              >
                {isHome &&
                  homeLinks.map((l) => (
                    <MenuItem key={l.id} onClick={() => goSection(l.id)}>
                      {l.label}
                    </MenuItem>
                  ))}
                {isHome && <Divider />}
                {!user && (
                  <MenuItem onClick={() => { setMobileAnchor(null); navigate("/login"); }}>
                    {t("login")}
                  </MenuItem>
                )}
                <MenuItem onClick={handleBook}>
                  <CalendarMonth fontSize="small" sx={{ mr: 1, ml: lang === "ar" ? 1 : 0 }} />
                  {t("book")}
                </MenuItem>
              </Menu>
              {user && (
                <Box>
                  <Tooltip title="User settings">
                    <IconButton
                      onClick={handleOpenUserMenu}
                      sx={{
                        p: 0,
                        border: "2px solid",
                        borderColor: "primary.main",
                      }}
                    >
                      <Avatar
                        sx={{
                          bgcolor: "primary.main",
                          color: "primary.contrastText",
                          width: 34,
                          height: 34,
                          fontSize: "0.95rem",
                          fontWeight: "bold",
                        }}
                      >
                        {userNameString
                          ? userNameString.split(" ")[0]?.[0] || userNameString[0]
                          : "U"}
                      </Avatar>
                    </IconButton>
                  </Tooltip>

                  <Menu
                    sx={{ mt: "45px" }}
                    id="menu-appbar"
                    anchorEl={anchorElUser}
                    anchorOrigin={{ vertical: "top", horizontal: "right" }}
                    keepMounted
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                  >
                    <Box
                      sx={{
                        px: 2,
                        py: 1,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        minWidth: 160,
                      }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: "bold" }}
                      >
                        {userNameString}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ textTransform: "capitalize" }}
                      >
                        {t(user.role)}
                      </Typography>
                    </Box>

                    <MenuItem onClick={handleDashboardRedirect}>
                      <Dashboard
                        fontSize="small"
                        sx={{ mr: 1, ml: lang === "ar" ? 1 : 0 }}
                      />
                      <Typography variant="body2">
                        {t(userRole + "_dashboard")}
                      </Typography>
                    </MenuItem>

                    <MenuItem onClick={handleProfileEdit}>
                      <AccountCircle
                        fontSize="small"
                        sx={{ mr: 1, ml: lang === "ar" ? 1 : 0 }}
                      />
                      <Typography variant="body2">
                        {t("edit_profile")}
                      </Typography>
                    </MenuItem>

                    <MenuItem
                      onClick={handleLogout}
                      sx={{ color: "error.main" }}
                    >
                      <ExitToApp
                        fontSize="small"
                        sx={{ mr: 1, ml: lang === "ar" ? 1 : 0 }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                        {t("logout")}
                      </Typography>
                    </MenuItem>
                  </Menu>
                </Box>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, py: isHome ? 0 : 4 }}>
        {isHome ? (
          <Outlet />
        ) : (
          <Container maxWidth="lg">
            <Outlet />
          </Container>
        )}
      </Box>

      <Box
        component="footer"
        sx={{
          py: 3,
          px: 2,
          mt: "auto",
          textAlign: "center",
          borderTop: "1px solid",
          borderColor: "divider",
          backgroundColor:
            mode === "dark" ? "rgba(15, 23, 42, 0.6)" : "#f1f5f9",
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {t("app_name")} - ITI Menofia OS46
            React Project. {t("confirm")}{" "}
            {lang === "en" ? "Developer: Group" : "المطور: المجموعة"}
          </Typography>
        </Container>
      </Box>

      <ScrollTop>
        <Fab color="primary" size="small" aria-label="scroll back to top">
          <ArrowUpward />
        </Fab>
      </ScrollTop>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={hideToast}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert
          onClose={hideToast}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%", fontWeight: "bold" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Layout;
