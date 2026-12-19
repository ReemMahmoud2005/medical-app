import { Box, Paper, Typography, IconButton, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { LocalHospital, Logout } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

/**
 * الإطار العام للداشبورد: سايدبار أيقونات + المحتوى.
 * variant = "dark"  → سايدبار غامق (شكل داشبورد الدكتور / الأدمن)
 * variant = "blue"  → سايدبار أزرق (شكل داشبورد المريض)
 */
export const DashboardShell = ({ variant = "dark", items = [], activeKey, children }) => {
  const { logout, language } = useAuth();
  const navigate = useNavigate();
  const isRtl = language === "ar";
  const sidebarBg =
    variant === "blue"
      ? "linear-gradient(180deg,#2f8cf5 0%,#0b66e4 100%)"
      : "#30343f";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        borderRadius: 6,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        boxShadow: "0 20px 60px rgba(15,42,74,0.10)",
        minHeight: 640,
      }}
    >
      {/* ---------- السايدبار ---------- */}
      <Box
        sx={{
          background: sidebarBg,
          color: "#fff",
          display: "flex",
          flexDirection: { xs: "row", md: "column" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          px: { xs: 2, md: 0 },
          py: { xs: 1.2, md: 3 },
          width: { xs: "auto", md: 84 },
          flexShrink: 0,
        }}
      >
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LocalHospital />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "row", md: "column" },
            gap: 1.5,
            my: { md: 4 },
          }}
        >
          {items.map((it) => {
            const active = it.key === activeKey;
            return (
              <Tooltip key={it.key} title={it.label} placement={isRtl ? "left" : "right"}>
                <IconButton
                  onClick={it.onClick}
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2.5,
                    color: active ? (variant === "blue" ? "#0b66e4" : "#30343f") : "rgba(255,255,255,0.65)",
                    bgcolor: active ? "#fff" : "transparent",
                    "&:hover": {
                      bgcolor: active ? "#fff" : "rgba(255,255,255,0.15)",
                      color: active ? undefined : "#fff",
                    },
                  }}
                >
                  {it.icon}
                </IconButton>
              </Tooltip>
            );
          })}
        </Box>

        <Tooltip title={isRtl ? "تسجيل الخروج" : "Logout"} placement={isRtl ? "left" : "right"}>
          <IconButton onClick={handleLogout} sx={{ color: "rgba(255,255,255,0.75)", "&:hover": { color: "#fff" } }}>
            <Logout sx={{ transform: isRtl ? "scaleX(-1)" : "none" }} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* ---------- المحتوى ---------- */}
      <Box sx={{ flexGrow: 1, minWidth: 0, p: { xs: 2, md: 3.5 } }}>{children}</Box>
    </Box>
  );
};

/* كارت بحدود خفيفة زي التصميم */
export const Panel = ({ children, sx, ...rest }) => (
  <Paper
    elevation={0}
    sx={{
      border: "1px solid",
      borderColor: "divider",
      borderRadius: 4,
      p: 2.5,
      ...sx,
    }}
    {...rest}
  >
    {children}
  </Paper>
);

/* كارت الإحصائية: أيقونة في مربع رمادي + العنوان + الرقم */
export const StatCard = ({ icon, label, value, onClick, active }) => (
  <Panel
    onClick={onClick}
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1.5,
      p: 2,
      cursor: onClick ? "pointer" : "default",
      transition: "all .2s",
      borderColor: active ? "primary.main" : "divider",
      "&:hover": onClick ? { borderColor: "primary.main", transform: "translateY(-2px)" } : undefined,
    }}
  >
    <Box
      sx={{
        width: 46,
        height: 46,
        borderRadius: 2.5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: (th) => alpha(th.palette.text.primary, 0.06),
        color: "text.primary",
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography variant="caption" color="text.secondary" noWrap display="block">
        {label}
      </Typography>
      <Typography variant="h6" fontWeight={800} sx={{ lineHeight: 1.2 }}>
        {value}
      </Typography>
    </Box>
  </Panel>
);

export default DashboardShell;
