import { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useDebounce from "../../hooks/useDebounce";
import useDoctorsStore from "../../store/useDoctorsStore";
import {
  Container,
  Box,
  Typography,
  TextField,
  MenuItem,
  Card,
  CardContent,
  CardActions,
  Button,
  Skeleton,
  Rating,
  Avatar,
  Paper,
  Alert,
  InputAdornment,
} from "@mui/material";
import {
  Search as SearchIcon,
  Star as StarIcon,
  BusinessCenterOutlined as ExperienceIcon,
} from "@mui/icons-material";

const translations = {
  en: {
    title: "Discover Elite Medical Specialists",
    subtitle:
      "Search and filter through top-tier practitioners validated by our medical board.",
    searchLabel: "Search by Doctor Name...",
    specialtyLabel: "Medical Specialty",
    allSpecialties: "All Specialties",
    experience: "Clinical Experience:",
    viewProfile: "Book Consultation",
    noDoctors: "No practitioners match your filter parameters.",
    years: "Years",
    errorTitle: "We couldn't load the doctors.",
    retry: "Try again",
  },
  ar: {
    title: "اكتشف نخبة الأطباء والأخصائيين",
    subtitle: "ابحث وتصفح عبر كبار الممارسين المعتمدين والمصنفين طبياً لدينا.",
    searchLabel: "ابحث باسم الطبيب المعالج...",
    specialtyLabel: "التخصص الطبي المطلوب",
    allSpecialties: "جميع التخصصات الطبية",
    experience: "الخبرة السريرية:",
    viewProfile: "احجز استشارة الآن",
    noDoctors: "لم يتم العثور على أطباء يطابقون خيارات البحث الحالية.",
    years: "سنوات",
    errorTitle: "تعذّر تحميل قائمة الأطباء.",
    retry: "إعادة المحاولة",
  },
};

const DoctorSearch = () => {
  const navigate = useNavigate();
  const { language } = useAuth();
  const t = translations[language];

  // البيانات جاية من الـ API عن طريق الـ Zustand store
  const { doctors, specialties, loading, loaded, error, fetchDirectory } =
    useDoctorsStore();

  const [searchTerm, setSearchTerm] = useState("");
  const { state } = useLocation(); // التخصص اللي جاي من الهوم
  const [specialty, setSpecialty] = useState(state?.specialtyId || "All");
  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  useEffect(() => {
    fetchDirectory();
  }, [fetchDirectory]);

  const getSpecialtyName = (specObj) => {
    if (!specObj) return "";
    return language === "ar" ? specObj.name.ar : specObj.name.en;
  };

  const getDocDisplayName = (doctor, lang = language) => {
    if (!doctor.name) return "";
    return typeof doctor.name === "object"
      ? lang === "ar"
        ? doctor.name.ar
        : doctor.name.en
      : doctor.name;
  };

  const doctorHasSpecialty = (doctor, specialtyId) => {
    if (!specialtyId || specialtyId === "All") return true;
    const specId = Number(specialtyId);
    if (doctor.specialtyId) return doctor.specialtyId === specId;
    if (Array.isArray(doctor.specialtyIds)) return doctor.specialtyIds.includes(specId);
    return false;
  };

  const getDoctorSpecialties = (doctor) => {
    const ids = [];
    if (doctor.specialtyId) ids.push(doctor.specialtyId);
    if (Array.isArray(doctor.specialtyIds)) {
      doctor.specialtyIds.forEach((id) => !ids.includes(id) && ids.push(id));
    }
    return ids.map((id) => specialties.find((s) => s.id === id)).filter(Boolean);
  };

  const getDocSpecialtyLabel = (doctor) => {
    const specs = getDoctorSpecialties(doctor);
    if (specs.length === 0) return "";
    if (specs.length === 1) return getSpecialtyName(specs[0]);
    return `${getSpecialtyName(specs[0])} +${specs.length - 1}`;
  };

  // الفلترة (البحث بالاسم + التخصص) على الداتا اللي جت من الـ API
  const filteredDoctors = useMemo(() => {
    const term = debouncedSearchTerm.trim().toLowerCase();
    return doctors
      .filter((doc) => !doc.blocked)
      .filter((doc) => doctorHasSpecialty(doc, specialty))
      .filter((doc) => {
        if (!term) return true;
        return ["en", "ar"].some((lang) =>
          getDocDisplayName(doc, lang).toLowerCase().includes(term),
        );
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doctors, debouncedSearchTerm, specialty]);

  const showSkeleton = loading || (!loaded && !error);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 6, px: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: "text.primary", letterSpacing: "-0.5px" }}
        >
          {t.title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t.subtitle}
        </Typography>
      </Box>

      {/* ---------- البحث والفلترة ---------- */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          width: "100%",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "7fr 5fr" },
            gap: 3,
            alignItems: "center",
          }}
        >
          <TextField
            fullWidth
            placeholder={t.searchLabel}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="primary" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <TextField
            fullWidth
            select
            label={t.specialtyLabel}
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          >
            <MenuItem value="All">{t.allSpecialties}</MenuItem>
            {specialties.map((spec) => (
              <MenuItem key={spec.id} value={spec.id}>
                {getSpecialtyName(spec)}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Paper>

      {/* ---------- Error ---------- */}
      {error && !loading && (
        <Alert
          severity="error"
          sx={{ mb: 3, borderRadius: 3 }}
          action={
            <Button color="inherit" size="small" onClick={() => fetchDirectory({ force: true })}>
              {t.retry}
            </Button>
          }
        >
          {t.errorTitle} {error}
        </Alert>
      )}

      {/* ---------- النتائج ---------- */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 3,
        }}
      >
        {/* Loading */}
        {showSkeleton &&
          Array.from(new Array(6)).map((_, index) => (
            <Card
              key={index}
              sx={{
                height: "100%",
                p: 3,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Skeleton variant="circular" width={80} height={80} sx={{ mx: "auto", mb: 2 }} />
              <Skeleton variant="text" width="70%" sx={{ mx: "auto", mb: 1 }} />
              <Skeleton variant="text" width="40%" sx={{ mx: "auto", mb: 2 }} />
              <Skeleton variant="rectangular" height={40} sx={{ mt: 2, borderRadius: 2 }} />
            </Card>
          ))}

        {/* Empty */}
        {!showSkeleton && !error && filteredDoctors.length === 0 && (
          <Box
            sx={{
              gridColumn: "1 / -1",
              textAlign: "center",
              py: 8,
              bgcolor: "background.paper",
              borderRadius: 4,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 500 }}>
              {t.noDoctors}
            </Typography>
          </Box>
        )}

        {/* Doctors */}
        {!showSkeleton &&
          filteredDoctors.map((doctor) => {
            const displayName = getDocDisplayName(doctor);
            const specialtyLabel = getDocSpecialtyLabel(doctor);
            return (
              <Card
                key={doctor.id}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  borderRadius: 4,
                  border: "1px solid",
                  borderColor: "divider",
                  transition: "transform 0.25s ease-in-out, box-shadow 0.25s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: (theme) => theme.shadows[8],
                  },
                }}
              >
                <CardContent sx={{ textAlign: "center", pt: 3, px: 2.5, flexGrow: 1 }}>
                  <Avatar
                    src={doctor.image}
                    sx={{
                      width: 80,
                      height: 80,
                      mx: "auto",
                      mb: 2,
                      bgcolor: "primary.light",
                      color: "primary.main",
                      fontWeight: "bold",
                      fontSize: "24px",
                    }}
                  >
                    {displayName ? displayName.charAt(0) : "D"}
                  </Avatar>

                  <Typography
                    variant="h6"
                    component="h2"
                    sx={{ fontWeight: 700, mb: 0.5, color: "text.primary", fontSize: "16px", lineHeight: 1.3 }}
                  >
                    {displayName}
                  </Typography>

                  {specialtyLabel && (
                    <Typography
                      variant="body2"
                      color="primary"
                      sx={{ fontWeight: 600, mb: 2, fontSize: "0.85rem" }}
                    >
                      {specialtyLabel}
                    </Typography>
                  )}

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: 0.5,
                      color: "text.secondary",
                      mb: 1,
                    }}
                  >
                    <ExperienceIcon fontSize="small" sx={{ color: "action.active" }} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {t.experience} {parseInt(doctor.experience, 10) || doctor.experience || 5} {t.years}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 0.5 }}>
                    <Rating
                      value={Number(doctor.rating) || 5}
                      readOnly
                      precision={0.1}
                      size="small"
                      emptyIcon={<StarIcon style={{ opacity: 0.3 }} fontSize="inherit" />}
                    />
                    <Typography variant="body2" sx={{ fontWeight: "bold", color: "text.primary" }}>
                      ({doctor.rating || "5.0"})
                    </Typography>
                  </Box>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    onClick={() => navigate(`/doctor/${doctor.id}`)}
                    sx={{
                      fontWeight: 700,
                      borderRadius: 2.5,
                      py: 1,
                      textTransform: "none",
                      fontSize: "0.9rem",
                    }}
                  >
                    {t.viewProfile}
                  </Button>
                </CardActions>
              </Card>
            );
          })}
      </Box>
    </Container>
  );
};

export default DoctorSearch;
