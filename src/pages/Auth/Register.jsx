// // // import { useState } from "react";
// // // import { useNavigate, Link } from "react-router-dom";
// // // import { useAuth } from "../../context/AuthContext";
// // // import { keyframes } from "@mui/material/styles";
// // // import { specialties, doctors, patients, admins } from "../../utils/data.js";
// // // import {
// // //   Box,
// // //   Card,
// // //   CardContent,
// // //   TextField,
// // //   Button,
// // //   MenuItem,
// // //   Alert,
// // //   CircularProgress,
// // //   Typography,
// // //   IconButton,
// // //   Grid,
// // // } from "@mui/material";
// // // import {
// // //   Language as LanguageIcon,
// // //   DarkMode as DarkModeIcon,
// // //   LightMode as LightModeIcon,
// // //   LocalHospital as HospitalIcon,
// // // } from "@mui/icons-material";

// // // const slideDown = keyframes`
// // //   0%   { opacity: 0; transform: translateY(-90vh); }
// // //   70%  { opacity: 1; transform: translateY(14px); }
// // //   100% { opacity: 1; transform: translateY(0); }
// // // `;


// // // const Register = () => {
// // //   const { language, mode, toggleThemeMode, toggleLanguage } = useAuth();
// // //   const navigate = useNavigate();

// // //   const [formData, setFormData] = useState({
// // //     name: "",
// // //     email: "",
// // //     password: "",
// // //     role: "patient",
// // //     specialty: "",
// // //   });

// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");
// // //   const [success, setSuccess] = useState(false);

// // //   const translations = {
// // //     en: {
// // //       title: "Create New Account",
// // //       subtitle: "Join our integrated medical system",
// // //       nameLabel: "Full Name",
// // //       emailLabel: "Email Address",
// // //       passLabel: "Password",
// // //       roleLabel: "Register As",
// // //       patientOpt: "Patient",
// // //       doctorOpt: "Doctor",
// // //       specialtyLabel: "Medical Specialty",
// // //       btnRegister: "Register Account",
// // //       hasAccount: "Already have an account?",
// // //       signIn: "Sign In",
// // //       emailExists: "This email is already registered in the system!",
// // //       successMsg: "Account created successfully! Redirecting to login...",
// // //     },
// // //     ar: {
// // //       title: "إنشاء حساب جديد",
// // //       subtitle: "انضم إلى منظومتنا الطبية المتكاملة",
// // //       nameLabel: "الاسم بالكامل",
// // //       emailLabel: "البريد الإلكتروني",
// // //       passLabel: "كلمة المرور",
// // //       roleLabel: "التسجيل كـ",
// // //       patientOpt: "مريض",
// // //       doctorOpt: "طبيب",
// // //       specialtyLabel: "التخصص الطبي",
// // //       btnRegister: "تسجيل الحساب",
// // //       hasAccount: "لديك حساب بالفعل؟",
// // //       signIn: "تسجيل الدخول",
// // //       emailExists: "هذا البريد الإلكتروني مسجل بالفعل في النظام!",
// // //       successMsg: "تم إنشاء الحساب بنجاح! جاري التوجيه لصفحة الدخول...",
// // //     },
// // //   };

// // //   const t = translations[language];

// // //   const handleChange = (e) => {
// // //     setFormData({
// // //       ...formData,
// // //       [e.target.name]: e.target.value,
// // //     });
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);
// // //     setError("");
// // //     setSuccess(false);

// // //     setTimeout(() => {
// // //       const allUsers = [...doctors, ...patients, ...admins];
// // //       const existingUser = allUsers.find(
// // //         (user) => user.email.toLowerCase() === formData.email.toLowerCase(),
// // //       );

// // //       if (existingUser) {
// // //         setError(t.emailExists);
// // //         setLoading(false);
// // //         return;
// // //       }

// // //       let newUserId;
// // //       if (formData.role === "doctor") {
// // //         const maxDoctorId = doctors.reduce(
// // //           (max, d) => (d.id > max ? d.id : max),
// // //           0,
// // //         );
// // //         newUserId = maxDoctorId + 1;

// // //         const newDoctor = {
// // //           id: newUserId,
// // //           name: { en: formData.name, ar: formData.name },
// // //           email: formData.email,
// // //           password: formData.password,
// // //           role: "doctor",
// // //           specialty: formData.specialty,
// // //           rating: 5.0,
// // //           fees: 400,
// // //           experience: "1 Year",
// // //           bio: "New registered doctor looking forward to providing excellent healthcare.",
// // //           blocked: false,
// // //           availableSlots: [],
// // //         };
// // //         doctors.push(newDoctor);
// // //       } else {
// // //         const maxPatientId = patients.reduce(
// // //           (max, p) => (p.id > max ? p.id : max),
// // //           100,
// // //         );
// // //         newUserId = maxPatientId + 1;

// // //         const newPatient = {
// // //           id: newUserId,
// // //           name: { en: formData.name, ar: formData.name },
// // //           email: formData.email,
// // //           password: formData.password,
// // //           role: "patient",
// // //           blocked: false,
// // //         };
// // //         patients.push(newPatient);
// // //       }

// // //       setSuccess(true);
// // //       setLoading(false);

// // //       setTimeout(() => {
// // //         navigate("/login");
// // //       }, 2000);
// // //     }, 1200);
// // //   };

// // //   return (
// // //     <Grid container sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
// // //       <Box
// // //         sx={{
// // //           position: "absolute",
// // //           top: 16,
// // //           right: language === "en" ? 16 : "auto",
// // //           left: language === "ar" ? 16 : "auto",
// // //           display: "flex",
// // //           gap: 1,
// // //           zIndex: 10,
// // //         }}
// // //       >
// // //         <IconButton
// // //           onClick={toggleLanguage}
// // //           color="primary"
// // //           sx={{ bgcolor: "background.paper", boxShadow: 1 }}
// // //         >
// // //           <LanguageIcon />
// // //         </IconButton>
// // //         <IconButton
// // //           onClick={toggleThemeMode}
// // //           color="primary"
// // //           sx={{ bgcolor: "background.paper", boxShadow: 1 }}
// // //         >
// // //           {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
// // //         </IconButton>
// // //       </Box>

// // //       <Grid
// // //         item
// // //         xs={false}
// // //         md={6}
// // //         sx={{
// // //           backgroundImage:
// // //             "linear-gradient(135deg, rgba(2, 132, 199, 0.9), rgba(3, 105, 161, 0.85)), url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80')",
// // //           backgroundSize: "cover",
// // //           backgroundPosition: "center",
// // //           display: { xs: "none", md: "flex" },
// // //           flexDirection: "column",
// // //           justifyContent: "center",
// // //           alignItems: "center",
// // //           color: "#fff",
// // //           p: 4,
// // //         }}
// // //       >
// // //         <HospitalIcon sx={{ fontSize: 80, mb: 2 }} />
// // //         <Typography
// // //           variant="h3"
// // //           sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}
// // //         >
// // //           {language === "ar" ? "رعاية طبية متكاملة" : "Connected Healthcare"}
// // //         </Typography>
// // //         <Typography
// // //           variant="h6"
// // //           sx={{ opacity: 0.9, maxWidth: 450, textAlign: "center" }}
// // //         >
// // //           {language === "ar"
// // //             ? "نظام ذكي يربط الأطباء بالمرضى وإدارة المستشفى بكفاءة وسلاسة مطلقة."
// // //             : "An intelligent system connecting doctors, patients, and administrators seamlessly."}
// // //         </Typography>
// // //       </Grid>

// // //       <Grid
// // //         item
// // //         xs={12}
// // //         md={6}
// // //         sx={{
// // //           display: "flex",
// // //           justifyContent: "center",
// // //           alignItems: "center",
// // //           p: 3,
// // //         }}
// // //       >
// // //         <Card sx={{ width: "100%", maxWidth: 440, borderRadius: 4, p: 2 }}>
// // //           <CardContent>
// // //             <Box
// // //               sx={{
// // //                 textAlignment: "center",
// // //                 mb: 3,
// // //                 display: "flex",
// // //                 flexDirection: "column",
// // //                 alignItems: "center",
// // //               }}
// // //             >
// // //               <Box
// // //                 sx={{
// // //                   bgcolor: "primary.main",
// // //                   color: "#fff",
// // //                   p: 1.5,
// // //                   borderRadius: 3,
// // //                   mb: 2,
// // //                   display: { xs: "flex", md: "none" },
// // //                 }}
// // //               >
// // //                 <HospitalIcon fontSize="large" />
// // //               </Box>
// // //               <Typography
// // //                 variant="h5"
// // //                 sx={{ fontWeight: "bold", color: "text.primary", mb: 1 }}
// // //               >
// // //                 {t.title}
// // //               </Typography>
// // //               <Typography variant="body2" color="text.secondary">
// // //                 {t.subtitle}
// // //               </Typography>
// // //             </Box>

// // //             {error && (
// // //               <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
// // //                 {error}
// // //               </Alert>
// // //             )}
// // //             {success && (
// // //               <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
// // //                 {t.successMsg}
// // //               </Alert>
// // //             )}

// // //             <form onSubmit={handleSubmit}>
// // //               <TextField
// // //                 fullWidth
// // //                 label={t.nameLabel}
// // //                 name="name"
// // //                 type="text"
// // //                 variant="outlined"
// // //                 required
// // //                 value={formData.name}
// // //                 onChange={handleChange}
// // //                 sx={{ mb: 2 }}
// // //                 InputLabelProps={{ shrink: true }}
// // //                 autoFocus
// // //               />

// // //               <TextField
// // //                 fullWidth
// // //                 label={t.emailLabel}
// // //                 name="email"
// // //                 type="email"
// // //                 variant="outlined"
// // //                 required
// // //                 value={formData.email}
// // //                 onChange={handleChange}
// // //                 placeholder="example@domain.com"
// // //                 sx={{ mb: 2 }}
// // //                 InputLabelProps={{ shrink: true }}
// // //               />

// // //               <TextField
// // //                 fullWidth
// // //                 label={t.passLabel}
// // //                 name="password"
// // //                 type="password"
// // //                 variant="outlined"
// // //                 required
// // //                 value={formData.password}
// // //                 onChange={handleChange}
// // //                 placeholder="••••••"
// // //                 sx={{ mb: 2 }}
// // //                 InputLabelProps={{ shrink: true }}
// // //               />

// // //               <TextField
// // //                 fullWidth
// // //                 select
// // //                 label={t.roleLabel}
// // //                 name="role"
// // //                 value={formData.role}
// // //                 onChange={handleChange}
// // //                 sx={{ mb: 2 }}
// // //                 InputLabelProps={{ shrink: true }}
// // //               >
// // //                 <MenuItem value="patient">{t.patientOpt}</MenuItem>
// // //                 <MenuItem value="doctor">{t.doctorOpt}</MenuItem>
// // //               </TextField>

// // //               {formData.role === "doctor" && (
// // //                 <TextField
// // //                   fullWidth
// // //                   select
// // //                   label={t.specialtyLabel}
// // //                   name="specialty"
// // //                   value={formData.specialty}
// // //                   onChange={handleChange}
// // //                   sx={{ mb: 2 }}
// // //                   InputLabelProps={{ shrink: true }}
// // //                   required
// // //                 >
// // //                   {specialties &&
// // //                     specialties.map((spec) => (
// // //                       <MenuItem key={spec.id} value={spec.id}>
// // //                         {language === "ar" ? spec.name.ar : spec.name.en}
// // //                       </MenuItem>
// // //                     ))}
// // //                 </TextField>
// // //               )}

// // //               <Button
// // //                 fullWidth
// // //                 type="submit"
// // //                 variant="contained"
// // //                 size="large"
// // //                 disabled={loading || success}
// // //                 sx={{
// // //                   py: 1.5,
// // //                   mt: 1,
// // //                   fontSize: "16px",
// // //                   boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)",
// // //                 }}
// // //               >
// // //                 {loading ? (
// // //                   <CircularProgress size={24} color="inherit" />
// // //                 ) : (
// // //                   t.btnRegister
// // //                 )}
// // //               </Button>
// // //             </form>

// // //             <Box sx={{ textAlign: "center", mt: 3 }}>
// // //               <Typography variant="body2" color="text.secondary">
// // //                 {t.hasAccount}{" "}
// // //                 <Link
// // //                   to="/login"
// // //                   style={{
// // //                     textDecoration: "none",
// // //                     color: "#0284c7",
// // //                     fontWeight: "bold",
// // //                   }}
// // //                 >
// // //                   {t.signIn}
// // //                 </Link>
// // //               </Typography>
// // //             </Box>
// // //           </CardContent>
// // //         </Card>
// // //       </Grid>
// // //     </Grid>
// // //   );
// // // };

// // // export default Register;

// // import { useState } from "react";
// // import { useNavigate, Link } from "react-router-dom";
// // import { useAuth } from "../../context/AuthContext";
// // import { specialties, doctors, patients, admins } from "../../utils/data.js";
// // import {
// //   Box,
// //   Card,
// //   CardContent,
// //   TextField,
// //   Button,
// //   MenuItem,
// //   Alert,
// //   CircularProgress,
// //   Typography,
// //   IconButton,
// // } from "@mui/material";
// // import { keyframes } from "@mui/material/styles";
// // import {
// //   Language as LanguageIcon,
// //   DarkMode as DarkModeIcon,
// //   LightMode as LightModeIcon,
// //   LocalHospital as HospitalIcon,
// // } from "@mui/icons-material";

// // const slideDown = keyframes`
// //   0%   { opacity: 0; transform: translateY(-90vh); }
// //   70%  { opacity: 1; transform: translateY(14px); }
// //   100% { opacity: 1; transform: translateY(0); }
// // `;

// // const Register = () => {
// //   const { language, mode, toggleThemeMode, toggleLanguage } = useAuth();
// //   const navigate = useNavigate();

// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     password: "",
// //     role: "patient",
// //     specialty: "",
// //   });

// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState(false);

// //   const translations = {
// //     en: {
// //       title: "Create New Account",
// //       subtitle: "Join our integrated medical system",
// //       nameLabel: "Full Name",
// //       emailLabel: "Email Address",
// //       passLabel: "Password",
// //       roleLabel: "Register As",
// //       patientOpt: "Patient",
// //       doctorOpt: "Doctor",
// //       specialtyLabel: "Medical Specialty",
// //       btnRegister: "Register Account",
// //       hasAccount: "Already have an account?",
// //       signIn: "Sign In",
// //       emailExists: "This email is already registered in the system!",
// //       successMsg: "Account created successfully! Redirecting to login...",
// //     },
// //     ar: {
// //       title: "إنشاء حساب جديد",
// //       subtitle: "انضم إلى منظومتنا الطبية المتكاملة",
// //       nameLabel: "الاسم بالكامل",
// //       emailLabel: "البريد الإلكتروني",
// //       passLabel: "كلمة المرور",
// //       roleLabel: "التسجيل كـ",
// //       patientOpt: "مريض",
// //       doctorOpt: "طبيب",
// //       specialtyLabel: "التخصص الطبي",
// //       btnRegister: "تسجيل الحساب",
// //       hasAccount: "لديك حساب بالفعل؟",
// //       signIn: "تسجيل الدخول",
// //       emailExists: "هذا البريد الإلكتروني مسجل بالفعل في النظام!",
// //       successMsg: "تم إنشاء الحساب بنجاح! جاري التوجيه لصفحة الدخول...",
// //     },
// //   };

// //   const t = translations[language];

// //   const handleChange = (e) => {
// //     setFormData({
// //       ...formData,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setError("");
// //     setSuccess(false);

// //     setTimeout(() => {
// //       const allUsers = [...doctors, ...patients, ...admins];
// //       const existingUser = allUsers.find(
// //         (user) => user.email.toLowerCase() === formData.email.toLowerCase(),
// //       );

// //       if (existingUser) {
// //         setError(t.emailExists);
// //         setLoading(false);
// //         return;
// //       }

// //       let newUserId;
// //       if (formData.role === "doctor") {
// //         const maxDoctorId = doctors.reduce(
// //           (max, d) => (d.id > max ? d.id : max),
// //           0,
// //         );
// //         newUserId = maxDoctorId + 1;

// //         const newDoctor = {
// //           id: newUserId,
// //           name: { en: formData.name, ar: formData.name },
// //           email: formData.email,
// //           password: formData.password,
// //           role: "doctor",
// //           specialtyId: Number(formData.specialty),
// //           rating: 5.0,
// //           fees: 400,
// //           experience: "1 Year",
// //           bio: "New registered doctor looking forward to providing excellent healthcare.",
// //           blocked: false,
// //           availableSlots: [],
// //         };
// //         doctors.push(newDoctor);
// //       } else {
// //         const maxPatientId = patients.reduce(
// //           (max, p) => (p.id > max ? p.id : max),
// //           100,
// //         );
// //         newUserId = maxPatientId + 1;

// //         const newPatient = {
// //           id: newUserId,
// //           name: { en: formData.name, ar: formData.name },
// //           email: formData.email,
// //           password: formData.password,
// //           role: "patient",
// //           blocked: false,
// //         };
// //         patients.push(newPatient);
// //       }

// //       setSuccess(true);
// //       setLoading(false);

// //       setTimeout(() => {
// //         navigate("/login");
// //       }, 2000);
// //     }, 1200);
// //   };

// //   return (
// //     <Box
// //       sx={{
// //         position: "relative",
// //         minHeight: "100vh",
// //         display: "flex",
// //         justifyContent: "center",
// //         alignItems: "center",
// //         overflowX: "hidden",
// //         px: 3,
// //         py: 5,
// //         backgroundImage:
// //           "linear-gradient(135deg, rgba(2, 132, 199, 0.9), rgba(3, 105, 161, 0.85)), url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80')",
// //         backgroundSize: "cover",
// //         backgroundPosition: "center",
// //         backgroundAttachment: "fixed",
// //       }}
// //     >
// //       <Box
// //         sx={{
// //           position: "absolute",
// //           top: 16,
// //           right: language === "en" ? 16 : "auto",
// //           left: language === "ar" ? 16 : "auto",
// //           display: "flex",
// //           gap: 1,
// //           zIndex: 10,
// //         }}
// //       >
// //         <IconButton
// //           onClick={toggleLanguage}
// //           color="primary"
// //           sx={{ bgcolor: "background.paper", boxShadow: 1 }}
// //         >
// //           <LanguageIcon />
// //         </IconButton>
// //         <IconButton
// //           onClick={toggleThemeMode}
// //           color="primary"
// //           sx={{ bgcolor: "background.paper", boxShadow: 1 }}
// //         >
// //           {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
// //         </IconButton>
// //       </Box>

// //       <Card
// //         sx={{
// //           width: "100%",
// //           maxWidth: 440,
// //           borderRadius: 4,
// //           p: 2,
// //           animation: `${slideDown} 0.9s cubic-bezier(0.22, 1, 0.36, 1) both`,
// //           "@media (prefers-reduced-motion: reduce)": { animation: "none" },
// //         }}
// //       >
// //         <CardContent>
// //           <Box
// //             sx={{
// //               textAlignment: "center",
// //               mb: 3,
// //               display: "flex",
// //               flexDirection: "column",
// //               alignItems: "center",
// //             }}
// //           >
// //             <Box
// //               sx={{
// //                 bgcolor: "primary.main",
// //                 color: "#fff",
// //                 p: 1.5,
// //                 borderRadius: 3,
// //                 mb: 2,
// //                 display: "flex",
// //               }}
// //             >
// //               <HospitalIcon fontSize="large" />
// //             </Box>
// //             <Typography
// //               variant="h5"
// //               sx={{ fontWeight: "bold", color: "text.primary", mb: 1 }}
// //             >
// //               {t.title}
// //             </Typography>
// //             <Typography variant="body2" color="text.secondary">
// //               {t.subtitle}
// //             </Typography>
// //           </Box>

// //           {error && (
// //             <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
// //               {error}
// //             </Alert>
// //           )}
// //           {success && (
// //             <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
// //               {t.successMsg}
// //             </Alert>
// //           )}

// //           <form onSubmit={handleSubmit}>
// //             <TextField
// //               fullWidth
// //               label={t.nameLabel}
// //               name="name"
// //               type="text"
// //               variant="outlined"
// //               required
// //               value={formData.name}
// //               onChange={handleChange}
// //               sx={{ mb: 2 }}
// //               InputLabelProps={{ shrink: true }}
// //               autoFocus
// //             />

// //             <TextField
// //               fullWidth
// //               label={t.emailLabel}
// //               name="email"
// //               type="email"
// //               variant="outlined"
// //               required
// //               value={formData.email}
// //               onChange={handleChange}
// //               placeholder="example@domain.com"
// //               sx={{ mb: 2 }}
// //               InputLabelProps={{ shrink: true }}
// //             />

// //             <TextField
// //               fullWidth
// //               label={t.passLabel}
// //               name="password"
// //               type="password"
// //               variant="outlined"
// //               required
// //               value={formData.password}
// //               onChange={handleChange}
// //               placeholder="••••••"
// //               sx={{ mb: 2 }}
// //               InputLabelProps={{ shrink: true }}
// //             />

// //             <TextField
// //               fullWidth
// //               select
// //               label={t.roleLabel}
// //               name="role"
// //               value={formData.role}
// //               onChange={handleChange}
// //               sx={{ mb: 2 }}
// //               InputLabelProps={{ shrink: true }}
// //             >
// //               <MenuItem value="patient">{t.patientOpt}</MenuItem>
// //               <MenuItem value="doctor">{t.doctorOpt}</MenuItem>
// //             </TextField>

// //             {formData.role === "doctor" && (
// //               <TextField
// //                 fullWidth
// //                 select
// //                 label={t.specialtyLabel}
// //                 name="specialty"
// //                 value={formData.specialty}
// //                 onChange={handleChange}
// //                 sx={{ mb: 2 }}
// //                 InputLabelProps={{ shrink: true }}
// //                 required
// //               >
// //                 {specialties &&
// //                   specialties.map((spec) => (
// //                     <MenuItem key={spec.id} value={spec.id}>
// //                       {language === "ar" ? spec.name.ar : spec.name.en}
// //                     </MenuItem>
// //                   ))}
// //               </TextField>
// //             )}

// //             <Button
// //               fullWidth
// //               type="submit"
// //               variant="contained"
// //               size="large"
// //               disabled={loading || success}
// //               sx={{
// //                 py: 1.5,
// //                 mt: 1,
// //                 fontSize: "16px",
// //                 boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)",
// //               }}
// //             >
// //               {loading ? (
// //                 <CircularProgress size={24} color="inherit" />
// //               ) : (
// //                 t.btnRegister
// //               )}
// //             </Button>
// //           </form>

// //           <Box sx={{ textAlign: "center", mt: 3 }}>
// //             <Typography variant="body2" color="text.secondary">
// //               {t.hasAccount}{" "}
// //               <Link
// //                 to="/login"
// //                 style={{
// //                   textDecoration: "none",
// //                   color: "#0284c7",
// //                   fontWeight: "bold",
// //                 }}
// //               >
// //                 {t.signIn}
// //               </Link>
// //             </Typography>
// //           </Box>
// //         </CardContent>
// //       </Card>
// //     </Box>
// //   );
// // };

// // export default Register;

// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import StethoscopeIcon from "../../components/Common/StethoscopeIcon";
// import { specialties, doctors, patients, admins } from "../../utils/data.js";
// import {
//   Box,
//   Card,
//   CardContent,
//   TextField,
//   Button,
//   MenuItem,
//   Alert,
//   CircularProgress,
//   Typography,
//   IconButton,
// } from "@mui/material";
// import { keyframes } from "@mui/material/styles";
// import {
//   Language as LanguageIcon,
//   DarkMode as DarkModeIcon,
//   LightMode as LightModeIcon,
// } from "@mui/icons-material";

// const slideDown = keyframes`
//   0%   { opacity: 0; transform: translateY(-90vh); }
//   70%  { opacity: 1; transform: translateY(14px); }
//   100% { opacity: 1; transform: translateY(0); }
// `;

// const Register = () => {
//   const { language, mode, toggleThemeMode, toggleLanguage } = useAuth();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "patient",
//     specialty: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);

//   const translations = {
//     en: {
//       title: "Create New Account",
//       subtitle: "Join our integrated medical system",
//       nameLabel: "Full Name",
//       emailLabel: "Email Address",
//       passLabel: "Password",
//       roleLabel: "Register As",
//       patientOpt: "Patient",
//       doctorOpt: "Doctor",
//       specialtyLabel: "Medical Specialty",
//       btnRegister: "Register Account",
//       hasAccount: "Already have an account?",
//       signIn: "Sign In",
//       emailExists: "This email is already registered in the system!",
//       successMsg: "Account created successfully! Redirecting to login...",
//     },
//     ar: {
//       title: "إنشاء حساب جديد",
//       subtitle: "انضم إلى منظومتنا الطبية المتكاملة",
//       nameLabel: "الاسم بالكامل",
//       emailLabel: "البريد الإلكتروني",
//       passLabel: "كلمة المرور",
//       roleLabel: "التسجيل كـ",
//       patientOpt: "مريض",
//       doctorOpt: "طبيب",
//       specialtyLabel: "التخصص الطبي",
//       btnRegister: "تسجيل الحساب",
//       hasAccount: "لديك حساب بالفعل؟",
//       signIn: "تسجيل الدخول",
//       emailExists: "هذا البريد الإلكتروني مسجل بالفعل في النظام!",
//       successMsg: "تم إنشاء الحساب بنجاح! جاري التوجيه لصفحة الدخول...",
//     },
//   };

//   const t = translations[language];

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setSuccess(false);

//     setTimeout(() => {
//       const allUsers = [...doctors, ...patients, ...admins];
//       const existingUser = allUsers.find(
//         (user) => user.email.toLowerCase() === formData.email.toLowerCase(),
//       );

//       if (existingUser) {
//         setError(t.emailExists);
//         setLoading(false);
//         return;
//       }

//       let newUserId;
//       if (formData.role === "doctor") {
//         const maxDoctorId = doctors.reduce(
//           (max, d) => (d.id > max ? d.id : max),
//           0,
//         );
//         newUserId = maxDoctorId + 1;

//         const newDoctor = {
//           id: newUserId,
//           name: { en: formData.name, ar: formData.name },
//           email: formData.email,
//           password: formData.password,
//           role: "doctor",
//           specialtyId: Number(formData.specialty),
//           rating: 5.0,
//           fees: 400,
//           experience: "1 Year",
//           bio: "New registered doctor looking forward to providing excellent healthcare.",
//           blocked: false,
//           availableSlots: [],
//         };
//         doctors.push(newDoctor);
//       } else {
//         const maxPatientId = patients.reduce(
//           (max, p) => (p.id > max ? p.id : max),
//           100,
//         );
//         newUserId = maxPatientId + 1;

//         const newPatient = {
//           id: newUserId,
//           name: { en: formData.name, ar: formData.name },
//           email: formData.email,
//           password: formData.password,
//           role: "patient",
//           blocked: false,
//         };
//         patients.push(newPatient);
//       }

//       setSuccess(true);
//       setLoading(false);

//       setTimeout(() => {
//         navigate("/login");
//       }, 2000);
//     }, 1200);
//   };

//   return (
//     <Box
//       sx={{
//         position: "relative",
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         overflowX: "hidden",
//         px: 3,
//         py: 5,
//         backgroundImage:
//           "linear-gradient(135deg, rgba(2, 132, 199, 0.9), rgba(3, 105, 161, 0.85)), url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundAttachment: "fixed",
//       }}
//     >
//       <Box
//         sx={{
//           position: "absolute",
//           top: 16,
//           right: language === "en" ? 16 : "auto",
//           left: language === "ar" ? 16 : "auto",
//           display: "flex",
//           gap: 1,
//           zIndex: 10,
//         }}
//       >
//         <IconButton
//           onClick={toggleLanguage}
//           color="primary"
//           sx={{ bgcolor: "background.paper", boxShadow: 1 }}
//         >
//           <LanguageIcon />
//         </IconButton>
//         <IconButton
//           onClick={toggleThemeMode}
//           color="primary"
//           sx={{ bgcolor: "background.paper", boxShadow: 1 }}
//         >
//           {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
//         </IconButton>
//       </Box>

//       <Card
//         sx={{
//           width: "100%",
//           maxWidth: 440,
//           borderRadius: 4,
//           p: 2,
//           animation: `${slideDown} 0.9s cubic-bezier(0.22, 1, 0.36, 1) both`,
//           "@media (prefers-reduced-motion: reduce)": { animation: "none" },
//         }}
//       >
//         <CardContent>
//           <Box
//             sx={{
//               textAlignment: "center",
//               mb: 3,
//               display: "flex",
//               flexDirection: "column",
//               alignItems: "center",
//             }}
//           >
//             <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
//               <Box
//                 sx={{
//                   bgcolor: "primary.main",
//                   color: "#fff",
//                   p: 1.25,
//                   borderRadius: 2.5,
//                   display: "flex",
//                 }}
//               >
//                 <StethoscopeIcon fontSize="large" />
//               </Box>
//               <Typography
//                 sx={{
//                   fontSize: "2rem",
//                   fontWeight: 800,
//                   color: "primary.main",
//                   lineHeight: 1,
//                 }}
//               >
//                 {language === "ar" ? "ميد كير" : "MedCare"}
//               </Typography>
//             </Box>
//             <Typography
//               variant="h5"
//               sx={{ fontWeight: "bold", color: "text.primary", mb: 1 }}
//             >
//               {t.title}
//             </Typography>
//             <Typography variant="body2" color="text.secondary">
//               {t.subtitle}
//             </Typography>
//           </Box>

//           {error && (
//             <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
//               {error}
//             </Alert>
//           )}
//           {success && (
//             <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
//               {t.successMsg}
//             </Alert>
//           )}

//           <form onSubmit={handleSubmit}>
//             <TextField
//               fullWidth
//               label={t.nameLabel}
//               name="name"
//               type="text"
//               variant="outlined"
//               required
//               value={formData.name}
//               onChange={handleChange}
//               sx={{ mb: 2 }}
//               InputLabelProps={{ shrink: true }}
//               autoFocus
//             />

//             <TextField
//               fullWidth
//               label={t.emailLabel}
//               name="email"
//               type="email"
//               variant="outlined"
//               required
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="example@domain.com"
//               sx={{ mb: 2 }}
//               InputLabelProps={{ shrink: true }}
//             />

//             <TextField
//               fullWidth
//               label={t.passLabel}
//               name="password"
//               type="password"
//               variant="outlined"
//               required
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="••••••"
//               sx={{ mb: 2 }}
//               InputLabelProps={{ shrink: true }}
//             />

//             <TextField
//               fullWidth
//               select
//               label={t.roleLabel}
//               name="role"
//               value={formData.role}
//               onChange={handleChange}
//               sx={{ mb: 2 }}
//               InputLabelProps={{ shrink: true }}
//             >
//               <MenuItem value="patient">{t.patientOpt}</MenuItem>
//               <MenuItem value="doctor">{t.doctorOpt}</MenuItem>
//             </TextField>

//             {formData.role === "doctor" && (
//               <TextField
//                 fullWidth
//                 select
//                 label={t.specialtyLabel}
//                 name="specialty"
//                 value={formData.specialty}
//                 onChange={handleChange}
//                 sx={{ mb: 2 }}
//                 InputLabelProps={{ shrink: true }}
//                 required
//               >
//                 {specialties &&
//                   specialties.map((spec) => (
//                     <MenuItem key={spec.id} value={spec.id}>
//                       {language === "ar" ? spec.name.ar : spec.name.en}
//                     </MenuItem>
//                   ))}
//               </TextField>
//             )}

//             <Button
//               fullWidth
//               type="submit"
//               variant="contained"
//               size="large"
//               disabled={loading || success}
//               sx={{
//                 py: 1.5,
//                 mt: 1,
//                 fontSize: "16px",
//                 boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)",
//               }}
//             >
//               {loading ? (
//                 <CircularProgress size={24} color="inherit" />
//               ) : (
//                 t.btnRegister
//               )}
//             </Button>
//           </form>

//           <Box sx={{ textAlign: "center", mt: 3 }}>
//             <Typography variant="body2" color="text.secondary">
//               {t.hasAccount}{" "}
//               <Link
//                 to="/login"
//                 style={{
//                   textDecoration: "none",
//                   color: "#0284c7",
//                   fontWeight: "bold",
//                 }}
//               >
//                 {t.signIn}
//               </Link>
//             </Typography>
//           </Box>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default Register;

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import StethoscopeIcon from "../../components/Common/StethoscopeIcon";
import { specialties, doctors, patients, admins } from "../../utils/data.js";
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

const Register = () => {
  const { language, mode, toggleThemeMode, toggleLanguage } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    specialty: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const translations = {
    en: {
      title: "Create New Account",
      subtitle: "Join our integrated medical system",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      passLabel: "Password",
      roleLabel: "Register As",
      patientOpt: "Patient",
      doctorOpt: "Doctor",
      specialtyLabel: "Medical Specialty",
      btnRegister: "Register Account",
      hasAccount: "Already have an account?",
      signIn: "Sign In",
      emailExists: "This email is already registered in the system!",
      successMsg: "Account created successfully! Redirecting to login...",
    },
    ar: {
      title: "إنشاء حساب جديد",
      subtitle: "انضم إلى منظومتنا الطبية المتكاملة",
      nameLabel: "الاسم بالكامل",
      emailLabel: "البريد الإلكتروني",
      passLabel: "كلمة المرور",
      roleLabel: "التسجيل كـ",
      patientOpt: "مريض",
      doctorOpt: "طبيب",
      specialtyLabel: "التخصص الطبي",
      btnRegister: "تسجيل الحساب",
      hasAccount: "لديك حساب بالفعل؟",
      signIn: "تسجيل الدخول",
      emailExists: "هذا البريد الإلكتروني مسجل بالفعل في النظام!",
      successMsg: "تم إنشاء الحساب بنجاح! جاري التوجيه لصفحة الدخول...",
    },
  };

  const t = translations[language];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    setTimeout(() => {
      const allUsers = [...doctors, ...patients, ...admins];
      const existingUser = allUsers.find(
        (user) => user.email.toLowerCase() === formData.email.toLowerCase(),
      );

      if (existingUser) {
        setError(t.emailExists);
        setLoading(false);
        return;
      }

      let newUserId;
      if (formData.role === "doctor") {
        const maxDoctorId = doctors.reduce(
          (max, d) => (d.id > max ? d.id : max),
          0,
        );
        newUserId = maxDoctorId + 1;

        const newDoctor = {
          id: newUserId,
          name: { en: formData.name, ar: formData.name },
          email: formData.email,
          password: formData.password,
          role: "doctor",
          specialtyId: Number(formData.specialty),
          rating: 5.0,
          fees: 400,
          experience: "1 Year",
          bio: "New registered doctor looking forward to providing excellent healthcare.",
          blocked: false,
          availableSlots: [],
        };
        doctors.push(newDoctor);
      } else {
        const maxPatientId = patients.reduce(
          (max, p) => (p.id > max ? p.id : max),
          100,
        );
        newUserId = maxPatientId + 1;

        const newPatient = {
          id: newUserId,
          name: { en: formData.name, ar: formData.name },
          email: formData.email,
          password: formData.password,
          role: "patient",
          blocked: false,
        };
        patients.push(newPatient);
      }

      setSuccess(true);
      setLoading(false);

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    }, 1200);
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
              textAlignment: "center",
              mb: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
              <Box
                sx={{
                  bgcolor: "primary.main",
                  color: "#fff",
                  p: 1.25,
                  borderRadius: 2.5,
                  display: "flex",
                }}
              >
                <StethoscopeIcon fontSize="large" />
              </Box>
              <Typography
                sx={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "primary.main",
                  lineHeight: 1,
                }}
              >
                {language === "ar" ? "ميد كير" : "MedCare"}
              </Typography>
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

          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
              {t.successMsg}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label={t.nameLabel}
              name="name"
              type="text"
              variant="outlined"
              required
              value={formData.name}
              onChange={handleChange}
              sx={{ mb: 2 }}
              InputLabelProps={{ shrink: true }}
              autoFocus
            />

            <TextField
              fullWidth
              label={t.emailLabel}
              name="email"
              type="email"
              variant="outlined"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="example@domain.com"
              sx={{ mb: 2 }}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              fullWidth
              label={t.passLabel}
              name="password"
              type="password"
              variant="outlined"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••"
              sx={{ mb: 2 }}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              fullWidth
              select
              label={t.roleLabel}
              name="role"
              value={formData.role}
              onChange={handleChange}
              sx={{ mb: 2 }}
              InputLabelProps={{ shrink: true }}
            >
              <MenuItem value="patient">{t.patientOpt}</MenuItem>
              <MenuItem value="doctor">{t.doctorOpt}</MenuItem>
            </TextField>

            {formData.role === "doctor" && (
              <TextField
                fullWidth
                select
                label={t.specialtyLabel}
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
                sx={{ mb: 2 }}
                InputLabelProps={{ shrink: true }}
                required
              >
                {specialties &&
                  specialties.map((spec) => (
                    <MenuItem key={spec.id} value={spec.id}>
                      {language === "ar" ? spec.name.ar : spec.name.en}
                    </MenuItem>
                  ))}
              </TextField>
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={loading || success}
              sx={{
                py: 1.5,
                mt: 1,
                fontSize: "16px",
                boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)",
              }}
            >
              {loading ? (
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
