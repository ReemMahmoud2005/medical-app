// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import {
//   specialties,
//   doctors,
//   appointments,
// } from "../../utils/data.js";

// import {
//   Container,
//   Grid,
//   Box,
//   Typography,
//   Button,
//   Rating,
//   Alert,
//   Paper,
//   CircularProgress,
//   useTheme,
// } from "@mui/material";
// import { alpha } from "@mui/material/styles";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import StarIcon from "@mui/icons-material/Star";
// import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
// import TimeIcon from "@mui/icons-material/AccessTimeOutlined";
// import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
// import BrandLogo from "../../components/Common/BrandLogo";

// const translations = {
//   en: {
//     title: "Medical Practitioner Profile",
//     experience: "Clinical Experience",
//     fees: "Consultation Fees",
//     egp: "EGP",
//     years: "Years",
//     bio: "Professional Biography",
//     availableSlots: "Available Time Windows",
//     noSlots: "No slots available for booking at the moment.",
//     confirmBooking: "Secure Appointment Slot",
//     successBooking:
//       "Your appointment has been successfully scheduled and synchronized!",
//     errorLoading: "Failed to fetch the requested doctor credentials.",
//     selectSlotError: "Please select an available time window first.",
//     backBtn: "Back to Clinicians Registry",
//     reviews: "Patient Evaluations",
//     specialties: "Speciality",
//     profile: "Profile",
//     languages: "Languages",
//     typeOf: "Type",
//     email: "Email",
//     brand: "MedCare",
//     langList: ["Arabic", "English"],
//     consult: "Consultation",
//   },
//   ar: {
//     title: "الملف الطبي المهني للطبيب",
//     experience: "الخبرة السريرية",
//     fees: "قيمة الكشف الطبي",
//     egp: "جنيه",
//     years: "سنوات",
//     bio: "النبذة التعريفية والمسيرة المهنية",
//     availableSlots: "النوافذ الزمنية والمواعيد المتاحة",
//     noSlots: "لا توجد مواعيد متاحة للحجز في هذا اليوم حالياً.",
//     confirmBooking: "تأكيد وإرسال طلب الحجز الطبي",
//     successBooking: "تم حجز موعدك بنجاح وجدولته داخل المنظومة الطبية!",
//     errorLoading: "فشل في تحميل بيانات الطبيب المختار.",
//     selectSlotError: "برجاء اختيار الموعد الزمني المناسب لك أولاً.",
//     backBtn: "العودة لدليل الأطباء",
//     reviews: "تقييمات ومراجعات المرضى",
//     specialties: "التخصص",
//     profile: "الملف الشخصي",
//     languages: "اللغات",
//     typeOf: "النوع",
//     email: "البريد الإلكتروني",
//     brand: "ميد كير",
//     langList: ["العربية", "الإنجليزية"],
//     consult: "الكشف",
//   },
// };

// const DoctorProfile = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { user, language } = useAuth();
//   const theme = useTheme();

//   const t = translations[language];
//   const isRtl = language === "ar";

//   const [doctor, setDoctor] = useState(null);
//   const [selectedSlot, setSelectedSlot] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [bookingLoading, setBookingLoading] = useState(false);
//   const [bookingSuccess, setBookingSuccess] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     try {
//       const doctorData = doctors.find((doc) => doc.id === Number(id));
//       if (doctorData) {
//         setDoctor(doctorData);
//       } else {
//         setError(t.errorLoading);
//       }
//     } catch (err) {
//       setError(t.errorLoading);
//     } finally {
//       setLoading(false);
//     }
//   }, [id, t.errorLoading]);

//   const handleBookAppointment = () => {
//     if (!selectedSlot) {
//       setError(t.selectSlotError);
//       return;
//     }

//     setBookingLoading(true);
//     setError("");

//     try {
//       const parts = selectedSlot.split(" ");
//       const date = parts[0] || new Date().toISOString().split("T")[0];
//       const time = parts.slice(1).join(" ") || selectedSlot;

//       const newAppointment = {
//         id: Date.now(),
//         doctorId: doctor.id,
//         patientId: user?.id || 1,
//         date: date,
//         time: time,
//         status: { en: "Scheduled", ar: "قيد الانتظار", color: "warning" },
//       };

//       if (appointments) {
//         appointments.push(newAppointment);
//       }

//       const doctorIndex = doctors.findIndex((doc) => doc.id === doctor.id);
//       if (doctorIndex !== -1) {
//         doctors[doctorIndex].availableSlots = doctors[
//           doctorIndex
//         ].availableSlots.filter((slot) => slot !== selectedSlot);
//         setDoctor({ ...doctors[doctorIndex] });
//       }
//       setBookingSuccess(true);
//       setSelectedSlot("");

//       setTimeout(() => {
//         navigate("/patient-dashboard");
//       }, 2500);
//     } catch (err) {
//       setError(
//         language === "ar"
//           ? "حدث خلل أثناء معالجة طلب الحجز، برجاء المحاولة لاحقاً."
//           : "An error occurred while processing your booking. Please try again.",
//       );
//     } finally {
//       setBookingLoading(false);
//     }
//   };

//   const getDoctorName = () => {
//     if (!doctor?.name) return "";
//     return typeof doctor.name === "object"
//       ? language === "ar"
//         ? doctor.name.ar
//         : doctor.name.en
//       : doctor.name;
//   };

//   const getDoctorBio = () => {
//     if (!doctor?.bio) return "No biography available.";
//     return typeof doctor.bio === "object"
//       ? language === "ar"
//         ? doctor.bio.ar
//         : doctor.bio.en
//       : doctor.bio;
//   };

//   const getDoctorSpecialties = () => {
//     if (!doctor) return [];

//     if (doctor.specialtyId) {
//       const spec = specialties.find((s) => s.id === doctor.specialtyId);
//       return spec ? [spec] : [];
//     }

//     if (doctor.specialtyIds && Array.isArray(doctor.specialtyIds)) {
//       return doctor.specialtyIds
//         .map((id) => specialties.find((s) => s.id === id))
//         .filter(Boolean);
//     }

//     if (doctor.specialty) {
//       const spec = specialties.find(
//         (s) =>
//           s.name?.en === doctor.specialty || s.name?.ar === doctor.specialty,
//       );
//       return spec ? [spec] : [];
//     }

//     return [];
//   };

//   const getSpecialtyLabel = (specialty) => {
//     if (!specialty) return "";
//     return language === "ar" ? specialty.name?.ar : specialty.name?.en;
//   };

//   if (loading) {
//     return (
//       <Box
//         sx={{
//           minHeight: "80vh",
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           bgcolor: "background.default",
//         }}
//       >
//         <CircularProgress size={45} color="primary" />
//       </Box>
//     );
//   }

//   if (error && !doctor) {
//     return (
//       <Container maxWidth="md" sx={{ mt: 6 }}>
//         <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
//           {error}
//         </Alert>
//         <Button
//           variant="contained"
//           startIcon={isRtl ? <ArrowForwardIcon /> : <ArrowBackIcon />}
//           onClick={() => navigate(user?.role === "doctor" ? "/" : "/search")}
//           sx={{ borderRadius: 2.5, fontWeight: 700 }}
//         >
//           {t.backBtn}
//         </Button>
//       </Container>
//     );
//   }

//   const doctorSpecialties = getDoctorSpecialties();

//   const expNumber = parseInt(doctor.experience, 10);
//   const experienceText = Number.isNaN(expNumber)
//     ? `${doctor.experience || 5} ${t.years}`
//     : `${expNumber} ${t.years}`;
//   const languagesText = (
//     Array.isArray(doctor.languages) ? doctor.languages : t.langList
//   ).join(", ");

//   const nameParts = getDoctorName().trim().split(/\s+/);
//   const nameLast = nameParts.length > 1 ? nameParts.pop() : "";
//   const nameFirst = nameParts.join(" ");

//   return (
//     <Box
//       sx={{ minHeight: "100vh", bgcolor: "background.default", pt: 4, pb: 6 }}
//     >
//       <Container maxWidth="md">
//         <Box
//           sx={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             mb: 3,
//             flexWrap: "wrap",
//             gap: 2,
//           }}
//         >
//           <Button
//             variant="text"
//             onClick={() => navigate(user?.role === "doctor" ? "/" : "/search")}
//             startIcon={isRtl ? <ArrowForwardIcon /> : <ArrowBackIcon />}
//             sx={{
//               fontWeight: 700,
//               color: "text.secondary",
//               "&:hover": { color: "primary.main" },
//             }}
//           >
//             {t.backBtn}
//           </Button>


//         </Box>

//         <Paper
//           elevation={0}
//           sx={{
//             borderRadius: 4,
//             mb: 4,
//             overflow: "hidden",
//             position: "relative",
//             border: "1px solid",
//             borderColor: "divider",
//             bgcolor: "background.paper",
//             boxShadow: `0 10px 40px ${alpha(theme.palette.primary.main, 0.12)}`,
//           }}
//         >
//           {/* decorative corner */}
//           <Box
//             sx={{
//               position: "absolute",
//               top: -90,
//               insetInlineEnd: -90,
//               width: 220,
//               height: 220,
//               borderRadius: "50%",
//               bgcolor: alpha(theme.palette.primary.main, 0.18),
//               pointerEvents: "none",
//             }}
//           />

//           {/* top: photo + profile details */}
//           <Box
//             sx={{
//               position: "relative",
//               display: "grid",
//               gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
//               gap: { xs: 3, md: 5 },
//               p: { xs: 3, md: 5 },
//               pb: { xs: 3, md: 4 },
//             }}
//           >
//             <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
//               <Box
//                 sx={{
//                   position: "relative",
//                   width: "100%",
//                   maxWidth: 320,
//                   aspectRatio: "1 / 1",
//                   borderRadius: "50%",
//                   bgcolor: alpha(theme.palette.primary.main, 0.08),
//                 }}
//               >
//                 <Box
//                   sx={{
//                     position: "absolute",
//                     inset: "9%",
//                     borderRadius: "50%",
//                     bgcolor: alpha(theme.palette.primary.main, 0.45),
//                   }}
//                 />
//                 <Box
//                   component="img"
//                   src={doctor.image}
//                   alt={getDoctorName()}
//                   sx={{
//                     position: "absolute",
//                     inset: "15%",
//                     width: "70%",
//                     height: "70%",
//                     borderRadius: "50%",
//                     objectFit: "cover",
//                     objectPosition: "top",
//                     border: "5px solid",
//                     borderColor: "background.paper",
//                   }}
//                 />
//               </Box>
//             </Box>

//             <Box sx={{ alignSelf: "center" }}>
//               <Typography
//                 sx={{
//                   fontSize: 12,
//                   fontWeight: 700,
//                   letterSpacing: isRtl ? 0 : 1.5,
//                   textTransform: "uppercase",
//                   color: "text.primary",
//                   mb: 1.5,
//                 }}
//               >
//                 {t.profile}
//               </Typography>

//               <Typography
//                 variant="h4"
//                 component="h1"
//                 sx={{ fontWeight: 800, color: "primary.main", lineHeight: 1.25 }}
//               >
//                 {getDoctorName()}
//               </Typography>
//               <Typography
//                 sx={{ fontSize: "1.1rem", color: "text.primary", mt: 0.5, mb: 1.5 }}
//               >
//                 {doctorSpecialties.map(getSpecialtyLabel).join("، ") ||
//                   (typeof doctor.specialty === "string" ? doctor.specialty : "")}
//               </Typography>
//               <Typography
//                 variant="body2"
//                 color="text.secondary"
//                 sx={{ lineHeight: 1.8, maxWidth: 460, mb: 3 }}
//               >
//                 {getDoctorBio()}
//               </Typography>

//               <Box sx={{ display: "grid", gap: 1.25, mb: 3 }}>
//                 {[
//                   [t.experience, experienceText],
//                   [t.languages, languagesText],
//                   [t.fees, `${doctor.fees || 300} ${t.egp}`],
//                 ].map(([label, value]) => (
//                   <Box
//                     key={label}
//                     sx={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: 1 }}
//                   >
//                     <Typography
//                       sx={{
//                         fontSize: 12,
//                         fontWeight: 700,
//                         letterSpacing: isRtl ? 0 : 1,
//                         textTransform: "uppercase",
//                         color: "text.primary",
//                         alignSelf: "center",
//                       }}
//                     >
//                       {label}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {value}
//                     </Typography>
//                   </Box>
//                 ))}
//               </Box>

//               {doctorSpecialties.length > 0 && (
//                 <>
//                   <Typography
//                     sx={{
//                       fontSize: 12,
//                       fontWeight: 700,
//                       letterSpacing: isRtl ? 0 : 1,
//                       textTransform: "uppercase",
//                       color: "text.primary",
//                       mb: 1.25,
//                     }}
//                   >
//                     {t.specialties}
//                   </Typography>
//                   <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25 }}>
//                     {doctorSpecialties.map((spec, index) => (
//                       <Box
//                         key={spec.id || index}
//                         sx={{
//                           px: 2.5,
//                           py: 0.4,
//                           minWidth: 120,
//                           textAlign: "center",
//                           fontSize: 12,
//                           color: "text.secondary",
//                           border: "1px solid",
//                           borderColor: "divider",
//                           borderRadius: 999,
//                         }}
//                       >
//                         {getSpecialtyLabel(spec)}
//                       </Box>
//                     ))}
//                   </Box>
//                 </>
//               )}
//             </Box>
//           </Box>

//           {/* bottom: big name + brand / fees ribbon / contact */}
//           <Box
//             sx={{
//               position: "relative",
//               display: "grid",
//               gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
//               gap: { xs: 3, md: 5 },
//               px: { xs: 3, md: 5 },
//               py: { xs: 3, md: 4 },
//               borderTop: "2px solid",
//               borderColor: alpha(theme.palette.primary.main, 0.35),
//             }}
//           >
//             <Box sx={{ alignSelf: "center" }}>
//               <Typography
//                 component="div"
//                 sx={{
//                   fontSize: { xs: "1.8rem", md: "2.2rem" },
//                   fontWeight: 800,
//                   lineHeight: 1.1,
//                   textTransform: "uppercase",
//                   color: "text.primary",
//                 }}
//               >
//                 {nameFirst}
//               </Typography>
//               <Typography
//                 component="div"
//                 sx={{
//                   fontSize: { xs: "1.6rem", md: "2rem" },
//                   fontWeight: 300,
//                   lineHeight: 1.2,
//                   letterSpacing: isRtl ? 0 : "0.4em",
//                   textTransform: "uppercase",
//                   color: "text.primary",
//                   mb: 1,
//                 }}
//               >
//                 {nameLast}
//               </Typography>
//               <Typography color="text.secondary" sx={{ fontSize: "1.05rem" }}>
//                 {doctorSpecialties.map(getSpecialtyLabel).join("، ")}
//               </Typography>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
//                 <Rating
//                   value={Number(doctor.rating) || 5}
//                   readOnly
//                   size="small"
//                   precision={0.1}
//                   emptyIcon={<StarIcon style={{ opacity: 0.25 }} fontSize="inherit" />}
//                 />
//                 <Typography variant="body2" sx={{ fontWeight: 700 }}>
//                   {doctor.rating || "5.0"}
//                 </Typography>
//               </Box>
//             </Box>

//             <Box sx={{ display: "grid", gap: 2 }}>
//               <BrandLogo serif textColor="text.primary" />

//               <Box
//                 sx={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 1.5,
//                   bgcolor: "primary.main",
//                   color: "#fff",
//                   py: 1.25,
//                   px: 3,
//                   clipPath: isRtl
//                     ? "polygon(0 0, 100% 0, 100% 100%, 5% 100%)"
//                     : "polygon(5% 0, 100% 0, 100% 100%, 0 100%)",
//                 }}
//               >
//                 <ChatBubbleIcon />
//                 <Typography sx={{ fontSize: "1.25rem", fontWeight: 600, letterSpacing: 0.5 }}>
//                   {t.consult}: {doctor.fees || 300} {t.egp}
//                 </Typography>
//               </Box>

//               <Box
//                 sx={{
//                   borderInlineStart: "2px solid",
//                   borderColor: "primary.main",
//                   ps: 1.5,
//                   display: "grid",
//                   gap: 0.25,
//                 }}
//               >
//                 <Typography variant="body2" color="text.secondary">
//                   {t.email}: {doctor.email}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {t.brand} · {isRtl ? "عيادة طبية" : "Medical Clinic"}
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>
//         </Paper>

//         <Paper
//           elevation={0}
//           sx={{
//             p: { xs: 3, md: 4 },
//             borderRadius: 4,
//             border: "1px solid",
//             borderColor: "divider",
//             boxShadow: "0 4px 20px rgba(0,0,0,0.01)",
//             bgcolor: "background.paper",
//           }}
//         >
//           <Typography
//             variant="h6"
//             sx={{
//               fontWeight: 700,
//               mb: 3,
//               display: "flex",
//               alignItems: "center",
//               gap: 1,
//               color: "text.primary",
//             }}
//           >
//             <CalendarIcon color="primary" />
//             {t.availableSlots}
//           </Typography>

//           {bookingSuccess && (
//             <Alert
//               severity="success"
//               sx={{ mb: 3, borderRadius: 3, fontWeight: 600 }}
//             >
//               {t.successBooking}
//             </Alert>
//           )}

//           {error && (
//             <Alert
//               severity="error"
//               sx={{ mb: 3, borderRadius: 3, fontWeight: 500 }}
//             >
//               {error}
//             </Alert>
//           )}

//           {!doctor.availableSlots || doctor.availableSlots.length === 0 ? (
//             <Typography
//               variant="body1"
//               color="text.secondary"
//               sx={{ py: 3, textAlign: "center", fontWeight: 500 }}
//             >
//               {t.noSlots}
//             </Typography>
//           ) : (
//             <Grid container spacing={2} sx={{ mb: 4 }}>
//               {doctor.availableSlots.map((slot) => {
//                 const isSelected = selectedSlot === slot;
//                 return (
//                   <Grid item key={slot} xs={12} sm={4} md={3}>
//                     <Button
//                       fullWidth
//                       variant={isSelected ? "contained" : "outlined"}
//                       color="primary"
//                       disabled={bookingSuccess || bookingLoading}
//                       onClick={() => setSelectedSlot(slot)}
//                       startIcon={<TimeIcon />}
//                       sx={{
//                         py: 1.5,
//                         fontWeight: 700,
//                         borderRadius: 3,
//                         textTransform: "none",
//                         borderWidth: "1.5px",
//                         "&:hover": {
//                           borderWidth: "1.5px",
//                         },
//                       }}
//                     >
//                       {slot}
//                     </Button>
//                   </Grid>
//                 );
//               })}
//             </Grid>
//           )}

//           <Button
//             fullWidth
//             variant="contained"
//             color="primary"
//             size="large"
//             disabled={!selectedSlot || bookingSuccess || bookingLoading}
//             onClick={handleBookAppointment}
//             sx={{
//               py: 1.8,
//               fontWeight: 700,
//               borderRadius: 3,
//               fontSize: "1rem",
//               textTransform: "none",
//               boxShadow: "0 4px 14px rgba(2, 132, 199, 0.2)",
//             }}
//           >
//             {bookingLoading ? (
//               <CircularProgress size={24} color="inherit" />
//             ) : (
//               t.confirmBooking
//             )}
//           </Button>
//         </Paper>
//       </Container>
//     </Box>
//   );
// };

// export default DoctorProfile;

import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getDoctor, updateDoctor } from "../../api/doctors";
import useDoctorsStore from "../../store/useDoctorsStore";
import useAppointmentsStore from "../../store/useAppointmentsStore";
import { SCHEDULED_STATUS } from "../../utils/appointmentHelpers";
import BrandLogo from "../../components/Common/BrandLogo";

import {
  Container,
  Box,
  Typography,
  Button,
  Rating,
  Alert,
  Paper,
  Skeleton,
  CircularProgress,
  useTheme,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StarIcon from "@mui/icons-material/Star";
import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
import TimeIcon from "@mui/icons-material/AccessTimeOutlined";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";

const translations = {
  en: {
    experience: "Clinical Experience",
    fees: "Consultation Fees",
    egp: "EGP",
    years: "Years",
    availableSlots: "Available Time Windows",
    noSlots: "No slots available for booking at the moment.",
    confirmBooking: "Secure Appointment Slot",
    successBooking:
      "Your appointment has been successfully scheduled and synchronized!",
    errorLoading: "Failed to fetch the requested doctor credentials.",
    selectSlotError: "Please select an available time window first.",
    slotTaken: "Sorry, this time slot was just booked. Please choose another one.",
    bookError: "An error occurred while processing your booking. Please try again.",
    onlyPatients: "Only patient accounts can book appointments.",
    retry: "Try again",
    backBtn: "Back to Clinicians Registry",
    specialties: "Speciality",
    profile: "Profile",
    languages: "Languages",
    email: "Email",
    brand: "MedCare",
    langList: ["Arabic", "English"],
    consult: "Consultation",
  },
  ar: {
    experience: "الخبرة السريرية",
    fees: "قيمة الكشف الطبي",
    egp: "جنيه",
    years: "سنوات",
    availableSlots: "النوافذ الزمنية والمواعيد المتاحة",
    noSlots: "لا توجد مواعيد متاحة للحجز حالياً.",
    confirmBooking: "تأكيد وإرسال طلب الحجز الطبي",
    successBooking: "تم حجز موعدك بنجاح وجدولته داخل المنظومة الطبية!",
    errorLoading: "فشل في تحميل بيانات الطبيب المختار.",
    selectSlotError: "برجاء اختيار الموعد الزمني المناسب لك أولاً.",
    slotTaken: "عذراً، هذا الموعد تم حجزه للتو. برجاء اختيار موعد آخر.",
    bookError: "حدث خلل أثناء معالجة طلب الحجز، برجاء المحاولة لاحقاً.",
    onlyPatients: "حجز المواعيد متاح لحسابات المرضى فقط.",
    retry: "إعادة المحاولة",
    backBtn: "العودة لدليل الأطباء",
    specialties: "التخصص",
    profile: "الملف الشخصي",
    languages: "اللغات",
    email: "البريد الإلكتروني",
    brand: "ميد كير",
    langList: ["العربية", "الإنجليزية"],
    consult: "الكشف",
  },
};

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, language } = useAuth();
  const theme = useTheme();

  const t = translations[language];
  const isRtl = language === "ar";

  const { specialties, fetchDirectory } = useDoctorsStore();
  const { addAppointment, removeAppointment } = useAppointmentsStore();

  const [doctor, setDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [actionError, setActionError] = useState("");
  const redirectTimer = useRef(null);

  const canBook = user?.role === "patient";


  useEffect(() => {
    fetchDirectory();
  }, [fetchDirectory]);


  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError("");
    getDoctor(id)
      .then((data) => active && setDoctor(data))
      .catch((err) => active && setLoadError(err.userMessage || ""))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id, reloadKey]);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const handleBookAppointment = async () => {
    if (!selectedSlot) {
      setActionError(t.selectSlotError);
      return;
    }

    setBookingLoading(true);
    setActionError("");

    try {
      const fresh = await getDoctor(doctor.id);
      if (fresh.blocked) {
        setActionError(
          isRtl ? "هذا الطبيب غير متاح للحجز حالياً" : "This doctor is not available for booking",
        );
        return;
      }
      if (!fresh.availableSlots?.includes(selectedSlot)) {
        setDoctor(fresh);
        setSelectedSlot("");
        setActionError(t.slotTaken);
        return;
      }

      const [date, ...rest] = selectedSlot.split(" ");
      const created = await addAppointment({
        doctorId: doctor.id,
        patientId: user.id,
        date,
        time: rest.join(" ") || selectedSlot,
        status: SCHEDULED_STATUS,
      });


      try {
        const remaining = fresh.availableSlots.filter((s) => s !== selectedSlot);
        const updated = await updateDoctor(doctor.id, { availableSlots: remaining });
        setDoctor(updated);
      } catch (err) {
        await removeAppointment(created.id); 
        throw err;
      }

      setBookingSuccess(true);
      setSelectedSlot("");
      redirectTimer.current = setTimeout(() => navigate("/patient-dashboard"), 2500);
    } catch (err) {
      setActionError(err.userMessage || t.bookError);
    } finally {
      setBookingLoading(false);
    }
  };

  const getDoctorName = () => {
    if (!doctor?.name) return "";
    return typeof doctor.name === "object"
      ? isRtl
        ? doctor.name.ar
        : doctor.name.en
      : doctor.name;
  };

  const getDoctorBio = () => {
    if (!doctor?.bio) return "";
    return typeof doctor.bio === "object"
      ? isRtl
        ? doctor.bio.ar
        : doctor.bio.en
      : doctor.bio;
  };

  const getDoctorSpecialties = () => {
    if (!doctor) return [];
    const ids = [];
    if (doctor.specialtyId) ids.push(doctor.specialtyId);
    if (Array.isArray(doctor.specialtyIds)) {
      doctor.specialtyIds.forEach((sid) => !ids.includes(sid) && ids.push(sid));
    }
    return ids.map((sid) => specialties.find((s) => s.id === sid)).filter(Boolean);
  };

  const getSpecialtyLabel = (specialty) =>
    isRtl ? specialty.name?.ar : specialty.name?.en;

  /* ---------------- Loading ---------------- */
  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Skeleton variant="rounded" height={380} sx={{ borderRadius: 4, mb: 3 }} />
        <Skeleton variant="rounded" height={200} sx={{ borderRadius: 4 }} />
      </Container>
    );
  }

  /* ---------------- Error ---------------- */
  if (loadError || !doctor) {
    return (
      <Container maxWidth="md" sx={{ mt: 6 }}>
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {t.errorLoading} {loadError}
        </Alert>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Button
            variant="contained"
            startIcon={isRtl ? <ArrowForwardIcon /> : <ArrowBackIcon />}
            onClick={() => navigate(user?.role === "doctor" ? "/" : "/search")}
            sx={{ borderRadius: 2.5, fontWeight: 700 }}
          >
            {t.backBtn}
          </Button>
          <Button variant="outlined" onClick={() => setReloadKey((k) => k + 1)}>
            {t.retry}
          </Button>
        </Box>
      </Container>
    );
  }

  const doctorSpecialties = getDoctorSpecialties();
  const specialtyText = doctorSpecialties.map(getSpecialtyLabel).join("، ");

  const expNumber = parseInt(doctor.experience, 10);
  const experienceText = Number.isNaN(expNumber)
    ? `${doctor.experience || 5} ${t.years}`
    : `${expNumber} ${t.years}`;
  const languagesText = (
    Array.isArray(doctor.languages) ? doctor.languages : t.langList
  ).join(", ");

  const nameParts = getDoctorName().trim().split(/\s+/);
  const nameLast = nameParts.length > 1 ? nameParts.pop() : "";
  const nameFirst = nameParts.join(" ");

  const labelSx = {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: isRtl ? 0 : 1,
    textTransform: "uppercase",
    color: "text.primary",
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pt: 4, pb: 6 }}>
      <Container maxWidth="md">
        <Button
          variant="text"
          onClick={() => navigate(user?.role === "doctor" ? "/" : "/search")}
          startIcon={isRtl ? <ArrowForwardIcon /> : <ArrowBackIcon />}
          sx={{
            fontWeight: 700,
            color: "text.secondary",
            mb: 3,
            "&:hover": { color: "primary.main" },
          }}
        >
          {t.backBtn}
        </Button>

        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            mb: 4,
            overflow: "hidden",
            position: "relative",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
            boxShadow: `0 10px 40px ${alpha(theme.palette.primary.main, 0.12)}`,
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: -90,
              insetInlineEnd: -90,
              width: 220,
              height: 220,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.primary.main, 0.18),
              pointerEvents: "none",
            }}
          />

          <Box
            sx={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
              gap: { xs: 3, md: 5 },
              p: { xs: 3, md: 5 },
              pb: { xs: 3, md: 4 },
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 320,
                  aspectRatio: "1 / 1",
                  borderRadius: "50%",
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    inset: "9%",
                    borderRadius: "50%",
                    bgcolor: alpha(theme.palette.primary.main, 0.45),
                  }}
                />
                <Box
                  component="img"
                  src={doctor.image}
                  alt={getDoctorName()}
                  sx={{
                    position: "absolute",
                    inset: "15%",
                    width: "70%",
                    height: "70%",
                    borderRadius: "50%",
                    objectFit: "cover",
                    objectPosition: "top",
                    border: "5px solid",
                    borderColor: "background.paper",
                  }}
                />
              </Box>
            </Box>

            <Box sx={{ alignSelf: "center" }}>
              <Typography sx={{ ...labelSx, letterSpacing: isRtl ? 0 : 1.5, mb: 1.5 }}>
                {t.profile}
              </Typography>

              <Typography
                variant="h4"
                component="h1"
                sx={{ fontWeight: 800, color: "primary.main", lineHeight: 1.25 }}
              >
                {getDoctorName()}
              </Typography>
              <Typography sx={{ fontSize: "1.1rem", color: "text.primary", mt: 0.5, mb: 1.5 }}>
                {specialtyText}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ lineHeight: 1.8, maxWidth: 460, mb: 3 }}
              >
                {getDoctorBio()}
              </Typography>

              <Box sx={{ display: "grid", gap: 1.25, mb: 3 }}>
                {[
                  [t.experience, experienceText],
                  [t.languages, languagesText],
                  [t.fees, `${doctor.fees || 300} ${t.egp}`],
                ].map(([label, value]) => (
                  <Box
                    key={label}
                    sx={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: 1 }}
                  >
                    <Typography sx={{ ...labelSx, alignSelf: "center" }}>{label}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {value}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {doctorSpecialties.length > 0 && (
                <>
                  <Typography sx={{ ...labelSx, mb: 1.25 }}>{t.specialties}</Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25 }}>
                    {doctorSpecialties.map((spec) => (
                      <Box
                        key={spec.id}
                        sx={{
                          px: 2.5,
                          py: 0.4,
                          minWidth: 120,
                          textAlign: "center",
                          fontSize: 12,
                          color: "text.secondary",
                          border: "1px solid",
                          borderColor: "divider",
                          borderRadius: 999,
                        }}
                      >
                        {getSpecialtyLabel(spec)}
                      </Box>
                    ))}
                  </Box>
                </>
              )}
            </Box>
          </Box>
          <Box
            sx={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
              gap: { xs: 3, md: 5 },
              px: { xs: 3, md: 5 },
              py: { xs: 3, md: 4 },
              borderTop: "2px solid",
              borderColor: alpha(theme.palette.primary.main, 0.35),
            }}
          >
            <Box sx={{ alignSelf: "center" }}>
              <Typography
                component="div"
                sx={{
                  fontSize: { xs: "1.8rem", md: "2.2rem" },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  textTransform: "uppercase",
                  color: "text.primary",
                }}
              >
                {nameFirst}
              </Typography>
              <Typography
                component="div"
                sx={{
                  fontSize: { xs: "1.6rem", md: "2rem" },
                  fontWeight: 300,
                  lineHeight: 1.2,
                  letterSpacing: isRtl ? 0 : "0.4em",
                  textTransform: "uppercase",
                  color: "text.primary",
                  mb: 1,
                }}
              >
                {nameLast}
              </Typography>
              <Typography color="text.secondary" sx={{ fontSize: "1.05rem" }}>
                {specialtyText}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
                <Rating
                  value={Number(doctor.rating) || 5}
                  readOnly
                  size="small"
                  precision={0.1}
                  emptyIcon={<StarIcon style={{ opacity: 0.25 }} fontSize="inherit" />}
                />
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {doctor.rating || "5.0"}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "grid", gap: 2 }}>
              <BrandLogo serif textColor="text.primary" />

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  bgcolor: "primary.main",
                  color: "#fff",
                  py: 1.25,
                  px: 3,
                  clipPath: isRtl
                    ? "polygon(0 0, 100% 0, 100% 100%, 5% 100%)"
                    : "polygon(5% 0, 100% 0, 100% 100%, 0 100%)",
                }}
              >
                <ChatBubbleIcon />
                <Typography sx={{ fontSize: "1.25rem", fontWeight: 600, letterSpacing: 0.5 }}>
                  {t.consult}: {doctor.fees || 300} {t.egp}
                </Typography>
              </Box>

              <Box
                sx={{
                  borderInlineStart: "2px solid",
                  borderColor: "primary.main",
                  ps: 1.5,
                  display: "grid",
                  gap: 0.25,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  {t.email}: {doctor.email}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {t.brand} · {isRtl ? "عيادة طبية" : "Medical Clinic"}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, mb: 3, display: "flex", alignItems: "center", gap: 1 }}
          >
            <CalendarIcon color="primary" />
            {t.availableSlots}
          </Typography>

          {!canBook && (
            <Alert severity="info" sx={{ mb: 3, borderRadius: 3 }}>
              {t.onlyPatients}
            </Alert>
          )}

          {bookingSuccess && (
            <Alert severity="success" sx={{ mb: 3, borderRadius: 3, fontWeight: 600 }}>
              {t.successBooking}
            </Alert>
          )}

          {actionError && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
              {actionError}
            </Alert>
          )}

          {!doctor.availableSlots || doctor.availableSlots.length === 0 ? (
            <Typography
              color="text.secondary"
              sx={{ py: 3, textAlign: "center", fontWeight: 500 }}
            >
              {t.noSlots}
            </Typography>
          ) : (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: 2,
                mb: 4,
              }}
            >
              {doctor.availableSlots.map((slot) => {
                const isSelected = selectedSlot === slot;
                return (
                  <Button
                    key={slot}
                    fullWidth
                    variant={isSelected ? "contained" : "outlined"}
                    color="primary"
                    disabled={!canBook || bookingSuccess || bookingLoading}
                    onClick={() => setSelectedSlot(slot)}
                    startIcon={<TimeIcon />}
                    sx={{
                      py: 1.5,
                      fontWeight: 700,
                      borderRadius: 3,
                      textTransform: "none",
                      borderWidth: "1.5px",
                      "&:hover": { borderWidth: "1.5px" },
                    }}
                  >
                    {slot}
                  </Button>
                );
              })}
            </Box>
          )}

          <Button
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            disabled={!canBook || !selectedSlot || bookingSuccess || bookingLoading}
            onClick={handleBookAppointment}
            sx={{
              py: 1.8,
              fontWeight: 700,
              borderRadius: 3,
              fontSize: "1rem",
              textTransform: "none",
            }}
          >
            {bookingLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              t.confirmBooking
            )}
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default DoctorProfile;
