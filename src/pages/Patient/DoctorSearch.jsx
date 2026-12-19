import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import * as data from "../../utils/data.js";
import useDebounce from "../../hooks/useDebounce";
import {
  Container,
  Grid,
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
  },
};

const DoctorSearch = () => {
  const navigate = useNavigate();
  const { language } = useAuth();
  const t = translations[language];

  const [searchTerm, setSearchTerm] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  const getSpecialtyName = (specObj) => {
    if (!specObj) return "";
    return language === "ar" ? specObj.name.ar : specObj.name.en;
  };

  const doctorHasSpecialty = (doctor, specialtyId) => {
    if (!specialtyId || specialtyId === "All") return true;
    const specId = Number(specialtyId);

    if (doctor.specialtyId) {
      return doctor.specialtyId === specId;
    }
    if (doctor.specialtyIds && Array.isArray(doctor.specialtyIds)) {
      return doctor.specialtyIds.includes(specId);
    }
    if (doctor.specialty) {
      const foundSpec = data.specialties.find(
        (s) =>
          s.name?.en === doctor.specialty || s.name?.ar === doctor.specialty,
      );
      return foundSpec ? foundSpec.id === specId : false;
    }
    return false;
  };

  const getDoctorSpecialties = (doctor) => {
    const specs = [];
    if (doctor.specialtyId) {
      const found = data.specialties.find((s) => s.id === doctor.specialtyId);
      if (found) specs.push(found);
    }
    if (doctor.specialtyIds && Array.isArray(doctor.specialtyIds)) {
      doctor.specialtyIds.forEach((id) => {
        const found = data.specialties.find((s) => s.id === id);
        if (found && !specs.find((s) => s.id === found.id)) {
          specs.push(found);
        }
      });
    }
    return specs;
  };

  useEffect(() => {
    setLoading(true);
    let filtered = [...data.doctors].filter((doc) => !doc.blocked);

    if (specialty !== "All") {
      filtered = filtered.filter((doctor) =>
        doctorHasSpecialty(doctor, specialty),
      );
    }

    if (debouncedSearchTerm) {
      filtered = filtered.filter((doctor) => {
        const nameText =
          typeof doctor.name === "object"
            ? language === "ar"
              ? doctor.name.ar
              : doctor.name.en
            : doctor.name;
        return nameText
          .toLowerCase()
          .includes(debouncedSearchTerm.toLowerCase());
      });
    }

    setDoctors(filtered);
    setLoading(false);
  }, [debouncedSearchTerm, specialty, language]);

  const getDocDisplayName = (doctor) => {
    if (!doctor.name) return "";
    return typeof doctor.name === "object"
      ? language === "ar"
        ? doctor.name.ar
        : doctor.name.en
      : doctor.name;
  };

  const getDocSpecialtyLabel = (doctor) => {
    const specs = getDoctorSpecialties(doctor);
    if (specs.length === 0) return "";
    if (specs.length === 1) return getSpecialtyName(specs[0]);
    return `${getSpecialtyName(specs[0])} +${specs.length - 1}`;
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 6, px: { xs: 2, sm: 3 } }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 4,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "text.primary",
              letterSpacing: "-0.5px",
            }}
          >
            {t.title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t.subtitle}
          </Typography>
        </Box>

      </Box>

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
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={7}>
            <TextField
              fullWidth
              placeholder={t.searchLabel}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12} md={5}>
            <TextField
              fullWidth
              select
              label={t.specialtyLabel}
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
            >
              <MenuItem value="All">{t.allSpecialties}</MenuItem>
              {data.specialties.map((spec) => (
                <MenuItem key={spec.id} value={spec.id}>
                  {getSpecialtyName(spec)}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        {loading ? (
          Array.from(new Array(6)).map((_, index) => (
            <Grid item key={index} xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: "100%",
                  p: 3,
                  borderRadius: 4,
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Skeleton
                  variant="circular"
                  width={80}
                  height={80}
                  sx={{ mx: "auto", mb: 2 }}
                />
                <Skeleton
                  variant="text"
                  width="70%"
                  sx={{ mx: "auto", mb: 1 }}
                />
                <Skeleton
                  variant="text"
                  width="40%"
                  sx={{ mx: "auto", mb: 2 }}
                />
                <Skeleton
                  variant="rectangular"
                  height={40}
                  sx={{ mt: 2, borderRadius: 2 }}
                />
              </Card>
            </Grid>
          ))
        ) : doctors.length === 0 ? (
          <Grid item xs={12}>
            <Box
              sx={{
                textAlign: "center",
                py: 8,
                bgcolor: "background.paper",
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography
                variant="subtitle1"
                color="text.secondary"
                sx={{ fontWeight: 500 }}
              >
                {t.noDoctors}
              </Typography>
            </Box>
          </Grid>
        ) : (
          doctors.map((doctor) => {
            const displayName = getDocDisplayName(doctor);
            const specialtyLabel = getDocSpecialtyLabel(doctor);
            return (
              <Grid item key={doctor.id} xs={12} sm={6} md={4}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: 4,
                    border: "1px solid",
                    borderColor: "divider",
                    transition:
                      "transform 0.25s ease-in-out, box-shadow 0.25s ease-in-out",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: (theme) => theme.shadows[8],
                    },
                  }}
                >
                  <CardContent
                    sx={{ textAlign: "center", pt: 3, px: 2.5, flexGrow: 1 }}
                  >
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
                      sx={{
                        fontWeight: 700,
                        mb: 0.5,
                        color: "text.primary",
                        fontSize: "16px",
                        lineHeight: 1.3,
                      }}
                    >
                      {displayName}
                    </Typography>

                    {specialtyLabel && (
                      <Typography
                        variant="body2"
                        color="primary"
                        sx={{
                          fontWeight: 600,
                          mb: 2,
                          fontSize: "0.85rem",
                        }}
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
                      <ExperienceIcon
                        fontSize="small"
                        sx={{ color: "action.active" }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {t.experience} {doctor.experience || 5} {t.years}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <Rating
                        value={Number(doctor.rating) || 5}
                        readOnly
                        precision={0.1}
                        size="small"
                        emptyIcon={
                          <StarIcon
                            style={{ opacity: 0.3 }}
                            fontSize="inherit"
                          />
                        }
                      />
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: "bold", color: "text.primary" }}
                      >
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
              </Grid>
            );
          })
        )}
      </Grid>
    </Container>
  );
};

export default DoctorSearch;