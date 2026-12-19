import { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import BrandLogo from "../../components/Common/BrandLogo";
import useDoctorsStore from "../../store/useDoctorsStore";
import { findUserByEmail, registerRequest } from "../../api/users";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
  Typography,
  IconButton,
} from "@mui/material";
import { keyframes } from "@mui/material/styles";
import {
  Language as LanguageIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from "@mui/icons-material";

const slideDown = keyframes`
  0%   { opacity: 0; transform: translateY(-90vh); }
  70%  { opacity: 1; transform: translateY(14px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
  const { language, mode, toggleThemeMode, toggleLanguage } = useAuth();
  const navigate = useNavigate();
  const { specialties, fetchDirectory } = useDoctorsStore();

  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);
  const redirectTimer = useRef(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    getValues,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "patient",
      specialty: "",
    },
    shouldUnregister: true, // حقل التخصص بيتشال من الفورم لو اخترتي "مريض"
  });

  const role = watch("role");

  // التخصصات من الـ API (عن طريق الـ store)
  useEffect(() => {
    fetchDirectory();
  }, [fetchDirectory]);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  // بيربط حقل RHF بـ MUI TextField (عشان الـ focus على أول خطأ يشتغل)
  const reg = (name, rules) => {
    const { ref, ...rest } = register(name, rules);
    return { ...rest, inputRef: ref };
  };

  const translations = {
    en: {
      title: "Create New Account",
      subtitle: "Join our integrated medical system",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      passLabel: "Password",
      confirmLabel: "Confirm Password",
      roleLabel: "Register As",
      patientOpt: "Patient",
      doctorOpt: "Doctor",
      specialtyLabel: "Medical Specialty",
      btnRegister: "Register Account",
      hasAccount: "Already have an account?",
      signIn: "Sign In",
      emailExists: "This email is already registered in the system!",
      successMsg: "Account created successfully! Redirecting to login...",
      genericError: "Something went wrong. Please try again.",
      nameRequired: "Full name is required",
      nameShort: "Name must be at least 3 characters",
      emailRequired: "Email is required",
      emailInvalid: "Please enter a valid email address",
      passRequired: "Password is required",
      passShort: "Password must be at least 6 characters",
      confirmRequired: "Please confirm your password",
      mismatch: "Passwords do not match",
      specialtyRequired: "Please choose your specialty",
    },
    ar: {
      title: "إنشاء حساب جديد",
      subtitle: "انضم إلى منظومتنا الطبية المتكاملة",
      nameLabel: "الاسم بالكامل",
      emailLabel: "البريد الإلكتروني",
      passLabel: "كلمة المرور",
      confirmLabel: "تأكيد كلمة المرور",
      roleLabel: "التسجيل كـ",
      patientOpt: "مريض",
      doctorOpt: "طبيب",
      specialtyLabel: "التخصص الطبي",
      btnRegister: "تسجيل الحساب",
      hasAccount: "لديك حساب بالفعل؟",
      signIn: "تسجيل الدخول",
      emailExists: "هذا البريد الإلكتروني مسجل بالفعل في النظام!",
      successMsg: "تم إنشاء الحساب بنجاح! جاري التوجيه لصفحة الدخول...",
      genericError: "حدث خطأ ما، برجاء المحاولة مرة أخرى.",
      nameRequired: "الاسم مطلوب",
      nameShort: "الاسم يجب ألا يقل عن 3 أحرف",
      emailRequired: "البريد الإلكتروني مطلوب",
      emailInvalid: "من فضلك أدخلي بريداً إلكترونياً صحيحاً",
      passRequired: "كلمة المرور مطلوبة",
      passShort: "كلمة المرور يجب ألا تقل عن 6 أحرف",
      confirmRequired: "من فضلك أكدي كلمة المرور",
      mismatch: "كلمتا المرور غير متطابقتين",
      specialtyRequired: "من فضلك اختاري التخصص",
    },
  };

  const t = translations[language];

  const onSubmit = async (values) => {
    setServerError("");
    const email = values.email.trim().toLowerCase();
    const name = values.name.trim();

    try {
      // الإيميل لازم يكون جديد
      const existing = await findUserByEmail(email);
      if (existing) {
        setError("email", { type: "server", message: t.emailExists });
        return;
      }

      const payload =
        values.role === "doctor"
          ? {
              name: { en: name, ar: name },
              email,
              password: values.password,
              specialtyId: Number(values.specialty),
              rating: 5.0,
              fees: 400,
              experience: "1 Year",
              bio: "New registered doctor looking forward to providing excellent healthcare.",
              blocked: false,
              availableSlots: [],
            }
          : {
              name: { en: name, ar: name },
              email,
              password: values.password,
              blocked: false,
            };

      await registerRequest(values.role, payload);

      setSuccess(true);
      redirectTimer.current = setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setServerError(err.userMessage || t.genericError);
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
        py: 5,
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
              mb: 3,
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
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {serverError}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
              {t.successMsg}
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              fullWidth
              label={t.nameLabel}
              type="text"
              variant="outlined"
              sx={{ mb: 2 }}
              slotProps={{ inputLabel: { shrink: true } }}
              autoFocus
              error={!!errors.name}
              helperText={errors.name?.message}
              {...reg("name", {
                required: t.nameRequired,
                validate: (v) => v.trim().length >= 3 || t.nameShort,
              })}
            />

            <TextField
              fullWidth
              label={t.emailLabel}
              type="email"
              variant="outlined"
              placeholder="example@domain.com"
              sx={{ mb: 2 }}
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
              type="password"
              variant="outlined"
              placeholder="••••••"
              sx={{ mb: 2 }}
              slotProps={{ inputLabel: { shrink: true } }}
              error={!!errors.password}
              helperText={errors.password?.message}
              {...reg("password", {
                required: t.passRequired,
                minLength: { value: 6, message: t.passShort },
              })}
            />

            <TextField
              fullWidth
              label={t.confirmLabel}
              type="password"
              variant="outlined"
              placeholder="••••••"
              sx={{ mb: 2 }}
              slotProps={{ inputLabel: { shrink: true } }}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              {...reg("confirmPassword", {
                required: t.confirmRequired,
                validate: (v) => v === getValues("password") || t.mismatch,
              })}
            />

            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <TextField
                  fullWidth
                  select
                  label={t.roleLabel}
                  sx={{ mb: 2 }}
                  slotProps={{ inputLabel: { shrink: true } }}
                  {...field}
                >
                  <MenuItem value="patient">{t.patientOpt}</MenuItem>
                  <MenuItem value="doctor">{t.doctorOpt}</MenuItem>
                </TextField>
              )}
            />

            {role === "doctor" && (
              <Controller
                name="specialty"
                control={control}
                rules={{ required: t.specialtyRequired }}
                render={({ field }) => (
                  <TextField
                    fullWidth
                    select
                    label={t.specialtyLabel}
                    sx={{ mb: 2 }}
                    slotProps={{ inputLabel: { shrink: true } }}
                    error={!!errors.specialty}
                    helperText={errors.specialty?.message}
                    {...field}
                  >
                    {specialties.map((spec) => (
                      <MenuItem key={spec.id} value={spec.id}>
                        {language === "ar" ? spec.name.ar : spec.name.en}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={isSubmitting || success}
              sx={{
                py: 1.5,
                mt: 1,
                fontSize: "16px",
                boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)",
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                t.btnRegister
              )}
            </Button>
          </form>

          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              {t.hasAccount}{" "}
              <Link
                to="/login"
                style={{
                  textDecoration: "none",
                  color: "#0284c7",
                  fontWeight: "bold",
                }}
              >
                {t.signIn}
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Register;
