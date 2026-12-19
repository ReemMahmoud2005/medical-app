import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { specialties, doctors, patients, admins } from "../../utils/data.js";
import {
  Container,
  Grid,
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  Paper,
  CircularProgress,
  Alert,
  IconButton,
  InputAdornment,
  MenuItem,
  Chip,
  Divider,
  useTheme,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/EmailOutlined";
import LockIcon from "@mui/icons-material/LockOutlined";
import SaveIcon from "@mui/icons-material/SaveOutlined";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

const translations = {
  en: {
    editProfile: "Account Configuration",
    subtitle: "Update your personal credentials and security settings below.",
    fullName: "Full Name",
    emailAddress: "Email Address",
    password: "Account Password",
    saveChanges: "Save Profile Configurations",
    successMessage: "Your profile information has been safely updated!",
    doctor: "Medical Doctor",
    patient: "Registered Patient",
    admin: "System Administrator",

    doctorSettings: "Doctor Professional Settings",
    specialty: "Specialty",
    experience: "Years of Experience",
    fees: "Consultation Fees",
    availableSlots: "Available Time Slots",
    addSlot: "Add Time Slot",
    slotPlaceholder: "e.g., 2026-07-10 10:00 AM",

    patientSettings: "Patient Personal Information",
    phone: "Phone Number",
    dateOfBirth: "Date of Birth",
  
    adminSettings: "Admin System Settings",
    adminLevel: "Admin Level",
    adminLevels: ["Super Admin", "System Admin", "Support Admin"],
  },
  ar: {
    editProfile: "إعدادات الحساب الشخصي",
    subtitle: "قم بتحديث بياناتك الشخصية وإعدادات الأمان الخاصة بحسابك.",
    fullName: "الاسم بالكامل",
    emailAddress: "البريد الإلكتروني المعتمد",
    password: "كلمة مرور الحساب",
    saveChanges: "حفظ التغييرات الجديدة",
    successMessage: "تم تحديث بيانات ملفك الشخصي وأمان حسابك بنجاح!",
    doctor: "طبيب ممارس",
    patient: "مريض مسجل",
    admin: "مسؤول النظام",
 
    doctorSettings: "إعدادات الطبيب المهنية",
    specialty: "التخصص الطبي",
    experience: "سنوات الخبرة",
    fees: "قيمة الكشف",
    availableSlots: "المواعيد المتاحة",
    addSlot: "إضافة موعد جديد",
    slotPlaceholder: "مثال: 2026-07-10 10:00 ص",

    patientSettings: "المعلومات الشخصية للمريض",
    phone: "رقم الهاتف",
    dateOfBirth: "تاريخ الميلاد",

    adminSettings: "إعدادات النظام للمشرف",
    adminLevel: "مستوى المشرف",
    adminLevels: ["مشرف عام", "مشرف نظام", "مشرف دعم"],
  },
};

const ProfileEdit = () => {
  const { user, language } = useAuth();
  const theme = useTheme();
  const t = translations[language];
  const isRtl = language === "ar";

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState("");

  const [newSlot, setNewSlot] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);

  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  const [adminLevel, setAdminLevel] = useState("Super Admin");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    specialty: "",
    experience: "",
    fees: "",
  });

  useEffect(() => {
    const loadUserData = () => {
      let foundUser = null;
      let role = "";

      foundUser = patients.find((p) => p.id === user?.id);
      if (foundUser) {
        role = "patient";
        setPhone(foundUser.phone || "");
        setDateOfBirth(foundUser.dateOfBirth || "");
      }

      if (!foundUser) {
        foundUser = doctors.find((d) => d.id === user?.id);
        if (foundUser) {
          role = "doctor";
          setAvailableSlots(foundUser.availableSlots || []);
          setFormData((prev) => ({
            ...prev,
            specialty: foundUser.specialty || "",
            experience: foundUser.experience || "",
            fees: foundUser.fees || "",
          }));
        }
      }

      if (!foundUser) {
        foundUser = admins.find((a) => a.id === user?.id);
        if (foundUser) {
          role = "admin";
          setAdminLevel(foundUser.adminLevel || "Super Admin");
        }
      }

      if (foundUser) {
        setCurrentUser(foundUser);
        setUserRole(role);
        const name =
          typeof foundUser.name === "object"
            ? foundUser.name[language] || foundUser.name.en || foundUser.name.ar
            : foundUser.name;
        setFormData((prev) => ({
          ...prev,
          name: name || "",
          email: foundUser.email || "",
          password: foundUser.password || "",
        }));
      }
    };

    loadUserData();
  }, [user, language]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddSlot = () => {
    if (newSlot.trim()) {
      setAvailableSlots([...availableSlots, newSlot.trim()]);
      setNewSlot("");
    }
  };

  const handleRemoveSlot = (index) => {
    const updatedSlots = availableSlots.filter((_, i) => i !== index);
    setAvailableSlots(updatedSlots);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!currentUser) {
        setError("User not found");
        return;
      }

      if (typeof currentUser.name === "object") {
        currentUser.name[language] = formData.name;
      } else {
        currentUser.name = formData.name;
      }
      currentUser.email = formData.email;
      currentUser.password = formData.password;

      if (userRole === "doctor") {
        currentUser.specialty = formData.specialty;
        currentUser.experience = formData.experience;
        currentUser.fees = formData.fees;
        currentUser.availableSlots = availableSlots;
      } else if (userRole === "patient") {
        currentUser.phone = phone;
        currentUser.dateOfBirth = dateOfBirth;
      } else if (userRole === "admin") {
        currentUser.adminLevel = adminLevel;
      }

      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch (err) {
      setError("An error occurred while updating profile");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getSpecialtyName = (specId) => {
    const spec = specialties.find((s) => s.id === specId);
    if (!spec) return "";
    return language === "ar" ? spec.name.ar : spec.name.en;
  };

  const getInitialName = () => {
    if (!currentUser?.name) return "";
    return typeof currentUser.name === "object"
      ? currentUser.name[language] || currentUser.name.en || currentUser.name.ar
      : currentUser.name;
  };

  if (!currentUser) {
    return (
      <Container maxWidth="sm" sx={{ mt: 6 }}>
        <Alert severity="error" sx={{ borderRadius: 3 }}>
          {language === "ar" ? "لم يتم العثور على المستخدم" : "User not found"}
        </Alert>
      </Container>
    );
  }

  return (
    <Box
      sx={{ minHeight: "100vh", bgcolor: "background.default", pt: 4, pb: 6 }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            color="primary"
            sx={{
              letterSpacing: 1,
              fontSize: { xs: "1.5rem", sm: "2rem" },
            }}
          >
            {t.editProfile}
          </Typography>


        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "0 4px 20px rgba(0,0,0,0.01)",
            bgcolor: "background.paper",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 4,
              textAlign: "center",
            }}
          >
            <Avatar
              src={currentUser?.image || ""}
              sx={{
                width: 80,
                height: 80,
                mb: 2,
                bgcolor: "primary.light",
                color: "primary.main",
                fontWeight: "bold",
                fontSize: "24px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              }}
            >
              {formData.name ? formData.name.charAt(0).toUpperCase() : "U"}
            </Avatar>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: "text.primary",
                mb: 0.5,
                letterSpacing: "-0.5px",
              }}
            >
              {t.editProfile}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2, px: 2 }}
            >
              {t.subtitle}
            </Typography>

            <Chip
              label={
                userRole === "doctor"
                  ? t.doctor
                  : userRole === "patient"
                    ? t.patient
                    : t.admin
              }
              size="small"
              color="primary"
              sx={{ fontWeight: 700, borderRadius: "6px" }}
            />
          </Box>

          {success && (
            <Alert
              severity="success"
              sx={{ mb: 3, borderRadius: 3, fontWeight: 600 }}
            >
              {t.successMessage}
            </Alert>
          )}

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 3, borderRadius: 3, fontWeight: 500 }}
            >
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Grid container spacing={2}>
              {/* الحقول الأساسية */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label={t.fullName}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label={t.emailAddress}
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label={t.password}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon color="action" />
                      </InputAdornment>
                    ),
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
                  }}
                />
              </Grid>

              {userRole === "doctor" && (
                <>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 1 }}>
                      <Chip
                        icon={<MedicalServicesIcon />}
                        label={t.doctorSettings}
                        color="primary"
                        sx={{ fontWeight: 700 }}
                      />
                    </Divider>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      select
                      label={t.specialty}
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleChange}
                    >
                      {specialties.map((spec) => (
                        <MenuItem key={spec.id} value={spec.id}>
                          {getSpecialtyName(spec)}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t.experience}
                      name="experience"
                      type="number"
                      value={formData.experience}
                      onChange={handleChange}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            {t.years || "Years"}
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t.fees}
                      name="fees"
                      type="number"
                      value={formData.fees}
                      onChange={handleChange}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            {t.egp || "EGP"}
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 600, mb: 1 }}
                    >
                      {t.availableSlots}
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
                      <TextField
                        fullWidth
                        size="small"
                        placeholder={t.slotPlaceholder}
                        value={newSlot}
                        onChange={(e) => setNewSlot(e.target.value)}
                      />
                      <Button
                        variant="outlined"
                        onClick={handleAddSlot}
                        startIcon={<AddIcon />}
                        sx={{ minWidth: "auto", px: 2 }}
                      >
                        {t.addSlot}
                      </Button>
                    </Box>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                      {availableSlots.map((slot, index) => (
                        <Chip
                          key={index}
                          label={slot}
                          onDelete={() => handleRemoveSlot(index)}
                          deleteIcon={<DeleteIcon />}
                          color="primary"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </Grid>
                </>
              )}

              {userRole === "patient" && (
                <>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 1 }}>
                      <Chip
                        icon={<PersonIcon />}
                        label={t.patientSettings}
                        color="primary"
                        sx={{ fontWeight: 700 }}
                      />
                    </Divider>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t.phone}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t.dateOfBirth}
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                </>
              )}
              {userRole === "admin" && (
                <>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 1 }}>
                      <Chip
                        icon={<PersonIcon />}
                        label={t.adminSettings}
                        color="primary"
                        sx={{ fontWeight: 700 }}
                      />
                    </Divider>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      select
                      label={t.adminLevel}
                      value={adminLevel}
                      onChange={(e) => setAdminLevel(e.target.value)}
                    >
                      {t.adminLevels.map((level) => (
                        <MenuItem key={level} value={level}>
                          {level}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                </>
              )}
            </Grid>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              startIcon={<SaveIcon />}
              disabled={loading}
              sx={{
                mt: 4,
                py: 1.6,
                borderRadius: 3,
                fontWeight: 700,
                fontSize: "0.95rem",
                textTransform: "none",
                boxShadow: "0 4px 12px rgba(2, 132, 199, 0.15)",
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                t.saveChanges
              )}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default ProfileEdit;