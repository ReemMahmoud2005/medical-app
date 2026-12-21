import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { getUser, findUserByEmail } from "../../api/users";
import useDoctorsStore from "../../store/useDoctorsStore";
import {
  Container,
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
    password: "New Password",
    passwordHint: "Leave empty to keep your current password",
    passwordShort: "Password must be at least 6 characters",
    emailTaken: "This email is used by another account",
    required: "Name and a valid email are required",
    years: "Years",
    egp: "EGP",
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
    slotPlaceholder: "Date and time",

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
    password: "كلمة مرور جديدة",
    passwordHint: "سيبها فاضية لو مش عايز تغيّرها",
    passwordShort: "كلمة المرور لازم تكون 6 حروف على الأقل",
    emailTaken: "البريد ده مستخدم في حساب تاني",
    required: "الاسم وبريد صحيح مطلوبين",
    years: "سنة",
    egp: "جنيه",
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
    slotPlaceholder: "التاريخ والوقت",

    patientSettings: "المعلومات الشخصية للمريض",
    phone: "رقم الهاتف",
    dateOfBirth: "تاريخ الميلاد",

    adminSettings: "إعدادات النظام للمشرف",
    adminLevel: "مستوى المشرف",
    adminLevels: ["مشرف عام", "مشرف نظام", "مشرف دعم"],
  },
};

const ADMIN_LEVELS = ["Super Admin", "System Admin", "Support Admin"];

/* "2026-07-10T14:30" -> "2026-07-10 02:30 PM" (نفس شكل المواعيد في الـ API) */
const toSlot = (value) => {
  const [date, time] = value.split("T");
  const [h, m] = time.split(":").map(Number);
  const hh = String(h % 12 || 12).padStart(2, "0");
  return `${date} ${hh}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

const ProfileEdit = () => {
  const { user, language, updateUser } = useAuth();
  const t = translations[language];
  const { specialties, fetchDirectory } = useDoctorsStore();
  const userRole = user?.role;

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [fetching, setFetching] = useState(true);

  const [newSlot, setNewSlot] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [adminLevel, setAdminLevel] = useState(ADMIN_LEVELS[0]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    specialtyId: "",
    experience: "",
    fees: "",
  });

  const nameIn = (name) =>
    typeof name === "object" ? name?.[language] || name?.en || name?.ar : name;

  const fill = (data) => {
    setCurrentUser(data);
    setFormData({
      name: nameIn(data.name) || "",
      email: data.email || "",
      password: "",
      specialtyId: data.specialtyId || "",
      experience: parseInt(data.experience, 10) || "",
      fees: data.fees ?? "",
    });
    setAvailableSlots(data.availableSlots || []);
    setPhone(data.phone || "");
    setDateOfBirth(data.dateOfBirth || "");
    setAdminLevel(ADMIN_LEVELS.includes(data.adminLevel) ? data.adminLevel : ADMIN_LEVELS[0]);
  };

  useEffect(() => {
    fetchDirectory();
  }, [fetchDirectory]);

  useEffect(() => {
    let active = true;
    setFetching(true);
    getUser(user.role, user.id)
      .then((data) => active && fill(data))
      .catch((err) => active && setError(err.userMessage || err.message))
      .finally(() => active && setFetching(false));
    return () => {
      active = false;
    };
  }, [user.id, user.role, language]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddSlot = () => {
    if (!newSlot) return;
    const slot = toSlot(newSlot);
    if (!availableSlots.includes(slot)) setAvailableSlots([...availableSlots, slot]);
    setNewSlot("");
  };

  const handleRemoveSlot = (index) => {
    setAvailableSlots(availableSlots.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) return setError(t.required);
    if (formData.password && formData.password.length < 6) return setError(t.passwordShort);

    setLoading(true);
    try {
      const other = await findUserByEmail(email);
      if (other && !(other.role === userRole && other.id === user.id)) {
        setError(t.emailTaken);
        return;
      }

      const changes = {
        name:
          typeof currentUser.name === "object"
            ? { ...currentUser.name, [language]: name }
            : name,
        email,
      };
      if (formData.password) changes.password = formData.password;

      if (userRole === "doctor") {
        /* نقرا أحدث نسخة عشان مانرجّعش موعد اتحجز وإنتي بتعدّلي */
        const fresh = await getUser(userRole, user.id);
        const before = currentUser.availableSlots || [];
        const removed = before.filter((s) => !availableSlots.includes(s));
        const added = availableSlots.filter((s) => !before.includes(s));
        changes.availableSlots = [
          ...(fresh.availableSlots || []).filter((s) => !removed.includes(s)),
          ...added,
        ];
        changes.specialtyId = formData.specialtyId ? Number(formData.specialtyId) : null;
        changes.experience = formData.experience ? `${formData.experience} Years` : "";
        changes.fees = Number(formData.fees) || 0;
      } else if (userRole === "patient") {
        changes.phone = phone;
        changes.dateOfBirth = dateOfBirth;
      } else {
        changes.adminLevel = adminLevel;
      }

      fill(await updateUser(changes));
      if (userRole === "doctor") fetchDirectory({ force: true });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch (err) {
      setError(err.userMessage || err.message);
    } finally {
      setLoading(false);
    }
  };

  const getSpecialtyName = (specId) => {
    const spec = specialties.find((s) => s.id === specId);
    return spec?.name?.[language] || "";
  };

  if (fetching) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!currentUser) {
    return (
      <Container maxWidth="sm" sx={{ mt: 6 }}>
        <Alert severity="error" sx={{ borderRadius: 3 }}>
          {error || (language === "ar" ? "لم يتم العثور على المستخدم" : "User not found")}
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
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
              {/* الحقول الأساسية */}
              <Box sx={{ gridColumn: "1 / -1" }}>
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
              </Box>

              <Box sx={{ gridColumn: "1 / -1" }}>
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
              </Box>

              <Box sx={{ gridColumn: "1 / -1" }}>
                <TextField
                  fullWidth
                  label={t.password}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  helperText={t.passwordHint}
                  autoComplete="new-password"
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
              </Box>

              {userRole === "doctor" && (
                <>
                  <Box sx={{ gridColumn: "1 / -1" }}>
                    <Divider sx={{ my: 1 }}>
                      <Chip
                        icon={<MedicalServicesIcon />}
                        label={t.doctorSettings}
                        color="primary"
                        sx={{ fontWeight: 700 }}
                      />
                    </Divider>
                  </Box>

                  <Box>
                    <TextField
                      fullWidth
                      select
                      label={t.specialty}
                      name="specialtyId"
                      value={specialties.length ? formData.specialtyId : ""}
                      onChange={handleChange}
                    >
                      {specialties.map((spec) => (
                        <MenuItem key={spec.id} value={spec.id}>
                          {getSpecialtyName(spec)}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>

                  <Box>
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
                            {t.years}
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>

                  <Box sx={{ gridColumn: "1 / -1" }}>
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
                            {t.egp}
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>

                  <Box sx={{ gridColumn: "1 / -1" }}>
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
                        type="datetime-local"
                        inputProps={{ "aria-label": t.slotPlaceholder }}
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
                  </Box>
                </>
              )}

              {userRole === "patient" && (
                <>
                  <Box sx={{ gridColumn: "1 / -1" }}>
                    <Divider sx={{ my: 1 }}>
                      <Chip
                        icon={<PersonIcon />}
                        label={t.patientSettings}
                        color="primary"
                        sx={{ fontWeight: 700 }}
                      />
                    </Divider>
                  </Box>

                  <Box>
                    <TextField
                      fullWidth
                      label={t.phone}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </Box>

                  <Box>
                    <TextField
                      fullWidth
                      label={t.dateOfBirth}
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Box>
                </>
              )}
              {userRole === "admin" && (
                <>
                  <Box sx={{ gridColumn: "1 / -1" }}>
                    <Divider sx={{ my: 1 }}>
                      <Chip
                        icon={<PersonIcon />}
                        label={t.adminSettings}
                        color="primary"
                        sx={{ fontWeight: 700 }}
                      />
                    </Divider>
                  </Box>

                  <Box sx={{ gridColumn: "1 / -1" }}>
                    <TextField
                      fullWidth
                      select
                      label={t.adminLevel}
                      value={adminLevel}
                      onChange={(e) => setAdminLevel(e.target.value)}
                    >
                      {ADMIN_LEVELS.map((level, i) => (
                        <MenuItem key={level} value={level}>
                          {t.adminLevels[i]}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>
                </>
              )}
            </Box>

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