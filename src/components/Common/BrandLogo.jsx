import { Box, Typography } from "@mui/material";
import StethoscopeIcon from "./StethoscopeIcon";
import { useAuth } from "../../context/AuthContext";

/**
 * لوجو MedCare الموحّد (أيقونة السماعة + الاسم).
 * size      : "sm" | "md" (الناف بار) | "lg" (صفحة اللوجين)
 * showSub   : يعرض "Medical Clinic" تحت الاسم
 * serif     : خط Georgia للاسم (للبانر في بروفايل الدكتور)
 * textColor : لون الاسم
 */
const SIZES = {
  sm: { box: 36, font: "1.05rem", gap: 1 },
  md: { box: 40, font: "1.15rem", gap: 1.2 },
  lg: { box: 56, font: "2rem", gap: 1.25 },
};

const BrandLogo = ({
  size = "md",
  showSub = false,
  serif = false,
  textColor = "primary.main",
  onClick,
  sx,
}) => {
  const { language } = useAuth();
  const isRtl = language === "ar";
  const s = SIZES[size] || SIZES.md;

  const brand = isRtl ? "ميد كير" : "MedCare";
  const sub = isRtl ? "عيادة طبية" : "Medical Clinic";

  return (
    <Box
      onClick={onClick}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: s.gap,
        cursor: onClick ? "pointer" : "default",
        ...sx,
      }}
    >
      <Box
        sx={{
          width: s.box,
          height: s.box,
          borderRadius: size === "lg" ? 2.5 : 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          flexShrink: 0,
          background: "linear-gradient(135deg,#0b66e4,#4da3ff)",
        }}
      >
        <StethoscopeIcon fontSize={size === "lg" ? "large" : "medium"} />
      </Box>

      <Box sx={{ lineHeight: 1 }}>
        <Typography
          component="div"
          sx={{
            fontWeight: 800,
            fontSize: s.font,
            lineHeight: 1.2,
            color: textColor,
            fontFamily:
              serif && !isRtl ? 'Georgia, "Times New Roman", serif' : "inherit",
          }}
        >
          {brand}
        </Typography>
        {showSub && (
          <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1 }}>
            {sub}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default BrandLogo;
