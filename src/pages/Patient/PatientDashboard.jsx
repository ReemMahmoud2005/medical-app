// import { useState, useEffect, useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import {
//   specialties,
//   doctors,
//   patients,
//   appointments as initialAppointments,
// } from "../../utils/data.js";
// import {
//   Typography,
//   Button,
//   Chip,
//   Box,
//   CircularProgress,
//   Alert,
//   Avatar,
//   IconButton,
//   TextField,
//   MenuItem,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
// } from "@mui/material";
// import { alpha } from "@mui/material/styles";
// import {
//   GridViewRounded as DashboardIcon,
//   EventNoteRounded as AppointmentsIcon,
//   AssignmentIndRounded as RecordIcon,
//   SearchRounded as SearchIcon,
//   HourglassEmpty as PendingIcon,
//   CheckCircle as CheckCircleIcon,
//   EventAvailable as TotalIcon,
//   Cancel as CancelIcon,
//   Close as CloseIcon,
//   Add as AddIcon,
//   ArrowBack,
//   ArrowForward,
//   KeyboardArrowDown,
// } from "@mui/icons-material";
// import DashboardShell, { Panel, StatCard } from "../../components/Dashboard/DashboardShell";
// import MonthCalendar from "../../components/Dashboard/MonthCalendar";
// import WeekCalendar from "../../components/Dashboard/WeekCalendar";
// import {
//   isScheduled,
//   isCompleted,
//   statusMeta,
//   focusDate,
//   SCHEDULED_STATUS,
//   CANCELLED_STATUS,
// } from "../../utils/appointmentHelpers";

// const PatientDashboard = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const { user, language } = useAuth();
//   const isRtl = language === "ar";

//   const [view, setView] = useState("overview"); // overview | appointments | record
//   const [myAppointments, setMyAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [successMsg, setSuccessMsg] = useState("");
//   const [currentPatient, setCurrentPatient] = useState(null);
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
//   const [bookingDate, setBookingDate] = useState("");
//   const [bookingTime, setBookingTime] = useState("10:00 AM");
//   const [appointmentFilter, setAppointmentFilter] = useState("all");

//   const t = {
//     en: {
//       portal: "Patient Portal",
//       welcome: "Welcome,",
//       history: "Appointments history",
//       newBooking: "Book Appointment",
//       navOverview: "Dashboard",
//       navAppointments: "My appointments",
//       navRecord: "Medical record",
//       navExplore: "Find a doctor",
//       statActive: "Upcoming Visits",
//       statDone: "Concluded",
//       statTotal: "Total Appointments",
//       phone: "Phone Number",
//       email: "Email",
//       status: "Account Standing",
//       activeStatus: "Verified / Active",
//       doctors: "Doctors",
//       book: "Book",
//       promoTitle: "Need a consultation?",
//       promoText: "Browse all specialists and book in minutes.",
//       colDoctor: "Practitioner",
//       colSpecialty: "Specialty",
//       colDate: "Date",
//       colTime: "Time Slot",
//       colStatus: "Status",
//       colAction: "Action",
//       btnCancelApp: "Cancel",
//       noAppointments: "No medical consultations recorded in your folder.",
//       profileTitle: "Personal Electronic Health Record",
//       fullName: "Full Name",
//       confirmBookTitle: "Confirm Consultation Setup",
//       bookingWith: "You are configuring a consultation file with:",
//       dateLabel: "Preferred Date",
//       timeLabel: "Time Window",
//       btnConfirm: "Confirm Booking",
//       btnClose: "Dismiss",
//       successBook: "Appointment created successfully!",
//       successCancel: "Appointment cancelled successfully!",
//       loadError: "Error loading patient data",
//     },
//     ar: {
//       portal: "بوابة المريض",
//       welcome: "مرحباً بك،",
//       history: "سجل المواعيد",
//       newBooking: "احجز موعد",
//       navOverview: "الرئيسية",
//       navAppointments: "جدول مواعيدي",
//       navRecord: "الملف الطبي",
//       navExplore: "ابحث عن طبيب",
//       statActive: "مواعيد قادمة",
//       statDone: "زيارات مكتملة",
//       statTotal: "إجمالي المواعيد",
//       phone: "رقم الهاتف",
//       email: "البريد الإلكتروني",
//       status: "حالة الحساب",
//       activeStatus: "نشط ومعتمد",
//       doctors: "الأطباء",
//       book: "احجز",
//       promoTitle: "محتاج استشارة؟",
//       promoText: "تصفح كل الأخصائيين واحجز في دقائق.",
//       colDoctor: "الطبيب المعالج",
//       colSpecialty: "التخصص",
//       colDate: "التاريخ",
//       colTime: "الوقت",
//       colStatus: "حالة الموعد",
//       colAction: "إجراء",
//       btnCancelApp: "إلغاء",
//       noAppointments: "لا توجد أي حجوزات طبية مسجلة في ملفك حالياً.",
//       profileTitle: "الملف الصحي الشامل للمريض",
//       fullName: "الاسم الكامل",
//       confirmBookTitle: "تأكيد تفاصيل الحجز الطبي",
//       bookingWith: "أنت تقوم بحجز جلسة فحص لدى الطبيب:",
//       dateLabel: "تاريخ الفحص المفضّل",
//       timeLabel: "النافذة الزمنية",
//       btnConfirm: "تأكيد الحجز الفوري",
//       btnClose: "إغلاق",
//       successBook: "تم تسجيل الحجز بنجاح ومزامنته مع جدول الطبيب!",
//       successCancel: "تم إلغاء الموعد المختار بنجاح.",
//       loadError: "حدث خطأ أثناء تحميل بيانات المريض",
//     },
//   }[language];

//   useEffect(() => {
//     try {
//       setLoading(true);
//       let target = null;
//       if (id) target = patients.find((p) => p.id === parseInt(id));
//       if (!target && user?.email) target = patients.find((p) => p.email === user.email);
//       if (!target) target = patients[0];

//       setCurrentPatient(target);
//       if (target?.id) {
//         setMyAppointments(initialAppointments.filter((app) => app.patientId === target.id));
//       }
//       setError("");
//     } catch (err) {
//       setError(t.loadError);
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   }, [user, id, t.loadError]);

//   const filteredAppointments = useMemo(() => {
//     if (appointmentFilter === "upcoming") return myAppointments.filter(isScheduled);
//     if (appointmentFilter === "completed") return myAppointments.filter(isCompleted);
//     return myAppointments;
//   }, [myAppointments, appointmentFilter]);

//   const stats = useMemo(
//     () => ({
//       scheduled: myAppointments.filter(isScheduled).length,
//       completed: myAppointments.filter(isCompleted).length,
//       total: myAppointments.length,
//     }),
//     [myAppointments],
//   );

//   const getSpecialtyName = (specId) => {
//     const spec = specialties.find((s) => s.id === specId);
//     return spec ? (isRtl ? spec.name.ar : spec.name.en) : "";
//   };

//   const getDoctorName = (docId) => {
//     const doc = doctors.find((d) => d.id === docId);
//     if (!doc) return `Dr. #${docId}`;
//     return typeof doc.name === "object" ? (isRtl ? doc.name.ar : doc.name.en) : doc.name;
//   };

//   const getDoctorSpecialty = (docId) =>
//     getSpecialtyName(doctors.find((d) => d.id === docId)?.specialtyId);

//   const getPatientName = () => {
//     if (!currentPatient?.name) return "";
//     return typeof currentPatient.name === "object"
//       ? isRtl
//         ? currentPatient.name.ar
//         : currentPatient.name.en
//       : currentPatient.name;
//   };

//   const goView = (v, filter = "all") => {
//     setAppointmentFilter(filter);
//     setView(v);
//   };

//   const handleOpenBooking = (doctor) => {
//     setSelectedDoctor(doctor);
//     const tomorrow = new Date();
//     tomorrow.setDate(tomorrow.getDate() + 1);
//     setBookingDate(tomorrow.toISOString().split("T")[0]);
//     setBookingDialogOpen(true);
//   };

//   const handleConfirmBooking = () => {
//     const maxId = initialAppointments.reduce((max, app) => (app.id > max ? app.id : max), 0);
//     const newAppointment = {
//       id: maxId + 1,
//       doctorId: selectedDoctor.id,
//       patientId: currentPatient?.id || user.id,
//       date: bookingDate,
//       time: bookingTime,
//       status: SCHEDULED_STATUS,
//     };
//     initialAppointments.push(newAppointment);
//     setMyAppointments((prev) => [...prev, newAppointment]);
//     setBookingDialogOpen(false);
//     setSuccessMsg(t.successBook);
//     setTimeout(() => setSuccessMsg(""), 4000);
//   };

//   const handleCancelAppointment = (appId) => {
//     const source = initialAppointments.find((a) => a.id === appId);
//     if (source) source.status = CANCELLED_STATUS;
//     setMyAppointments((prev) =>
//       prev.map((app) => (app.id === appId ? { ...app, status: CANCELLED_STATUS } : app)),
//     );
//     setSuccessMsg(t.successCancel);
//     setTimeout(() => setSuccessMsg(""), 4000);
//   };

//   const Arrow = isRtl ? ArrowBack : ArrowForward;
//   const patientName = getPatientName();
//   const activeDoctors = doctors.filter((d) => !d.blocked).slice(0, 4);

//   const navItems = [
//     { key: "overview", label: t.navOverview, icon: <DashboardIcon />, onClick: () => goView("overview") },
//     { key: "appointments", label: t.navAppointments, icon: <AppointmentsIcon />, onClick: () => goView("appointments") },
//     { key: "record", label: t.navRecord, icon: <RecordIcon />, onClick: () => goView("record") },
//     { key: "explore", label: t.navExplore, icon: <SearchIcon />, onClick: () => navigate("/search") },
//   ];

//   if (loading) {
//     return (
//       <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
//         <CircularProgress size={60} />
//       </Box>
//     );
//   }

//   const infoItems = [
//     { label: t.phone, value: currentPatient?.phone || "—" },
//     { label: t.email, value: currentPatient?.email || user?.email || "—" },
//     { label: t.status, value: t.activeStatus },
//     { label: t.statTotal, value: stats.total },
//   ];

//   return (
//     <DashboardShell variant="blue" items={navItems} activeKey={view}>
//       {/* ---------- الشريط العلوي ---------- */}
//       <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2, mb: 3 }}>
//         <Typography variant="h5" fontWeight={800}>
//           {t.portal}
//         </Typography>
//         <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//           <Button
//             color="primary"
//             endIcon={<KeyboardArrowDown />}
//             onClick={() => goView("appointments")}
//             sx={{ display: { xs: "none", sm: "inline-flex" } }}
//           >
//             {t.history}
//           </Button>
//           <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/search")}>
//             {t.newBooking}
//           </Button>
//           <Avatar src={currentPatient?.image} sx={{ bgcolor: "primary.main" }}>
//             {patientName.charAt(0) || "P"}
//           </Avatar>
//         </Box>
//       </Box>

//       {successMsg && (
//         <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMsg("")}>
//           {successMsg}
//         </Alert>
//       )}
//       {error && (
//         <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
//           {error}
//         </Alert>
//       )}

//       {/* ---------- كارت المريض + البيانات ---------- */}
//       <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "300px 1fr" }, gap: 2.5, mb: 2.5 }}>
//         <Box
//           sx={{
//             p: 2.5,
//             borderRadius: 4,
//             color: "#fff",
//             background: "linear-gradient(135deg,#2f8cf5,#0b66e4)",
//             display: "flex",
//             alignItems: "center",
//             gap: 2,
//           }}
//         >
//           <Avatar src={currentPatient?.image} sx={{ width: 64, height: 64, bgcolor: "rgba(255,255,255,0.25)", fontSize: "1.6rem" }}>
//             {patientName.charAt(0) || "P"}
//           </Avatar>
//           <Box sx={{ minWidth: 0 }}>
//             <Typography variant="caption" sx={{ opacity: 0.85 }}>
//               {t.welcome}
//             </Typography>
//             <Typography variant="h6" fontWeight={800} sx={{ lineHeight: 1.25 }}>
//               {patientName}
//             </Typography>
//           </Box>
//         </Box>

//         <Panel sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2 }}>
//           {infoItems.map((it) => (
//             <Box key={it.label} sx={{ minWidth: 0 }}>
//               <Typography variant="caption" color="text.secondary">
//                 {it.label}
//               </Typography>
//               <Typography variant="body2" fontWeight={800} noWrap title={String(it.value)}>
//                 {it.value}
//               </Typography>
//             </Box>
//           ))}
//         </Panel>
//       </Box>

//       {/* ---------- الإحصائيات (بتفلتر المواعيد زي الأول) ---------- */}
//       <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2, mb: 2.5 }}>
//         <StatCard icon={<PendingIcon />} label={t.statActive} value={stats.scheduled} onClick={() => goView("appointments", "upcoming")} />
//         <StatCard icon={<CheckCircleIcon />} label={t.statDone} value={stats.completed} onClick={() => goView("appointments", "completed")} />
//         <StatCard icon={<TotalIcon />} label={t.statTotal} value={stats.total} onClick={() => goView("appointments", "all")} />
//       </Box>

//       {/* ================= Overview ================= */}
//       {view === "overview" && (
//         <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.9fr 1fr" }, gap: 2.5 }}>
//           <Panel sx={{ minWidth: 0 }}>
//             <WeekCalendar
//               appointments={myAppointments}
//               getTitle={(app) => getDoctorName(app.doctorId)}
//               initialDate={focusDate(myAppointments)}
//             />
//           </Panel>

//           <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
//             <Panel>
//               <MonthCalendar
//                 variant="blue"
//                 markedDates={myAppointments.filter(isScheduled).map((a) => a.date)}
//                 initialDate={focusDate(myAppointments)}
//               />
//             </Panel>

//             <Panel>
//               <Typography fontWeight={800} sx={{ mb: 1.5 }}>
//                 {t.doctors}
//               </Typography>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
//                 {activeDoctors.map((d) => (
//                   <Box key={d.id} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
//                     <Avatar src={d.image} variant="rounded" sx={{ width: 42, height: 42, bgcolor: (th) => alpha(th.palette.primary.main, 0.15) }} />
//                     <Box sx={{ flexGrow: 1, minWidth: 0 }}>
//                       <Typography variant="body2" fontWeight={800} noWrap>
//                         {typeof d.name === "object" ? (isRtl ? d.name.ar : d.name.en) : d.name}
//                       </Typography>
//                       <Typography variant="caption" color="text.secondary" noWrap display="block">
//                         {getSpecialtyName(d.specialtyId)}
//                       </Typography>
//                     </Box>
//                     <Button size="small" variant="outlined" onClick={() => handleOpenBooking(d)}>
//                       {t.book}
//                     </Button>
//                   </Box>
//                 ))}
//               </Box>
//             </Panel>

//             <Box
//               sx={{
//                 p: 2.5,
//                 borderRadius: 4,
//                 bgcolor: (th) => alpha(th.palette.primary.main, 0.1),
//               }}
//             >
//               <Typography fontWeight={800} color="primary">
//                 {t.promoTitle}
//               </Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
//                 {t.promoText}
//               </Typography>
//               <Button variant="contained" endIcon={<Arrow />} onClick={() => navigate("/search")}>
//                 {t.navExplore}
//               </Button>
//             </Box>
//           </Box>
//         </Box>
//       )}

//       {/* ================= Appointments ================= */}
//       {view === "appointments" && (
//         <Panel sx={{ overflowX: "auto" }}>
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5, flexWrap: "wrap" }}>
//             <Typography fontWeight={800}>{t.navAppointments}</Typography>
//             {appointmentFilter === "upcoming" && (
//               <Chip size="small" color="primary" label={`${t.statActive} (${filteredAppointments.length})`} onDelete={() => setAppointmentFilter("all")} />
//             )}
//             {appointmentFilter === "completed" && (
//               <Chip size="small" color="success" label={`${t.statDone} (${filteredAppointments.length})`} onDelete={() => setAppointmentFilter("all")} />
//             )}
//             {appointmentFilter === "all" && <Chip size="small" color="warning" label={`${t.statTotal} (${filteredAppointments.length})`} />}
//           </Box>

//           <Table size="small" sx={{ minWidth: 560 }}>
//             <TableHead>
//               <TableRow>
//                 {[t.colDoctor, t.colSpecialty, t.colDate, t.colTime, t.colStatus, t.colAction].map((h) => (
//                   <TableCell key={h} sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
//                     {h}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {filteredAppointments.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center" sx={{ py: 5, color: "text.secondary" }}>
//                     {t.noAppointments}
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 filteredAppointments.map((app) => {
//                   const meta = statusMeta(app, language);
//                   return (
//                     <TableRow key={app.id} hover>
//                       <TableCell sx={{ fontWeight: 700 }}>{getDoctorName(app.doctorId)}</TableCell>
//                       <TableCell sx={{ color: "text.secondary" }}>{getDoctorSpecialty(app.doctorId)}</TableCell>
//                       <TableCell>{app.date}</TableCell>
//                       <TableCell>{app.time}</TableCell>
//                       <TableCell>
//                         <Chip size="small" label={meta.label} color={meta.color} variant="outlined" sx={{ fontWeight: 700 }} />
//                       </TableCell>
//                       <TableCell>
//                         <Button
//                           size="small"
//                           color="error"
//                           variant="outlined"
//                           disabled={meta.key !== "scheduled"}
//                           startIcon={<CancelIcon />}
//                           onClick={() => handleCancelAppointment(app.id)}
//                         >
//                           {t.btnCancelApp}
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   );
//                 })
//               )}
//             </TableBody>
//           </Table>
//         </Panel>
//       )}

//       {/* ================= Medical record ================= */}
//       {view === "record" && (
//         <Panel sx={{ p: { xs: 2.5, md: 4 } }}>
//           <Typography variant="h6" fontWeight={800} sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}>
//             <RecordIcon color="primary" /> {t.profileTitle}
//           </Typography>
//           <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 3 }}>
//             <Box>
//               <Typography variant="body2" color="text.secondary" fontWeight={600}>
//                 {t.fullName}
//               </Typography>
//               <Typography fontWeight={800}>{patientName}</Typography>
//             </Box>
//             <Box>
//               <Typography variant="body2" color="text.secondary" fontWeight={600}>
//                 {t.email}
//               </Typography>
//               <Typography fontWeight={800}>{currentPatient?.email || user?.email}</Typography>
//             </Box>
//             <Box>
//               <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 0.5 }}>
//                 {t.status}
//               </Typography>
//               <Chip label={t.activeStatus} color="success" size="small" icon={<CheckCircleIcon />} sx={{ fontWeight: 700 }} />
//             </Box>
//             {currentPatient?.phone && (
//               <Box>
//                 <Typography variant="body2" color="text.secondary" fontWeight={600}>
//                   {t.phone}
//                 </Typography>
//                 <Typography fontWeight={800}>{currentPatient.phone}</Typography>
//               </Box>
//             )}
//           </Box>
//         </Panel>
//       )}

//       {/* ================= Booking dialog ================= */}
//       <Dialog
//         open={bookingDialogOpen}
//         onClose={() => setBookingDialogOpen(false)}
//         PaperProps={{ sx: { borderRadius: 4, p: 1, maxWidth: 400 } }}
//       >
//         <DialogTitle sx={{ fontWeight: 800, pb: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           {t.confirmBookTitle}
//           <IconButton onClick={() => setBookingDialogOpen(false)}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
//             {t.bookingWith}
//             <Box component="span" sx={{ fontWeight: "bold", color: "text.primary", display: "block", mt: 0.5, fontSize: "16px" }}>
//               {selectedDoctor && getDoctorName(selectedDoctor.id)}
//             </Box>
//           </Typography>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//             <TextField
//               fullWidth
//               type="date"
//               label={t.dateLabel}
//               value={bookingDate}
//               onChange={(e) => setBookingDate(e.target.value)}
//               InputLabelProps={{ shrink: true }}
//             />
//             <TextField fullWidth select label={t.timeLabel} value={bookingTime} onChange={(e) => setBookingTime(e.target.value)}>
//               {["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "04:00 PM"].map((s) => (
//                 <MenuItem key={s} value={s}>
//                   {s}
//                 </MenuItem>
//               ))}
//             </TextField>
//           </Box>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 2 }}>
//           <Button onClick={() => setBookingDialogOpen(false)} color="inherit" sx={{ fontWeight: 700 }}>
//             {t.btnClose}
//           </Button>
//           <Button onClick={handleConfirmBooking} variant="contained" sx={{ fontWeight: 700 }}>
//             {t.btnConfirm}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </DashboardShell>
//   );
// };

// export default PatientDashboard;

import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getPatient } from "../../api/patients";
import { getAppointments } from "../../api/appointments";
import useAppointmentsStore from "../../store/useAppointmentsStore";
import useDoctorsStore from "../../store/useDoctorsStore";
import {
  Typography,
  Button,
  Chip,
  Box,
  Alert,
  Avatar,
  Skeleton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tooltip,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import {
  GridViewRounded as DashboardIcon,
  EventNoteRounded as AppointmentsIcon,
  AssignmentIndRounded as RecordIcon,
  SearchRounded as SearchIcon,
  HourglassEmpty as PendingIcon,
  CheckCircle as CheckCircleIcon,
  EventAvailable as TotalIcon,
  Cancel as CancelIcon,
  EditCalendar as RescheduleIcon,
  DeleteOutlined as DeleteIcon,
  Add as AddIcon,
  ArrowBack,
  ArrowForward,
  KeyboardArrowDown,
} from "@mui/icons-material";
import DashboardShell, { Panel, StatCard } from "../../components/Dashboard/DashboardShell";
import MonthCalendar from "../../components/Dashboard/MonthCalendar";
import WeekCalendar from "../../components/Dashboard/WeekCalendar";
import RescheduleDialog from "../../components/Appointments/RescheduleDialog";
import {
  isScheduled,
  isCompleted,
  isCancelled,
  statusMeta,
  focusDate,
  timeToHour,
  SCHEDULED_STATUS,
  CANCELLED_STATUS,
} from "../../utils/appointmentHelpers";

const PatientDashboard = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user, language } = useAuth();
  const isRtl = language === "ar";

  const {
    appointments,
    loading: apptLoading,
    error: apptError,
    fetchAppointments,
    editAppointment,
    removeAppointment,
  } = useAppointmentsStore();
  const { doctors, specialties, fetchDirectory } = useDoctorsStore();

  const targetId = id ? Number(id) : user?.id;

  const [patient, setPatient] = useState(null);
  const [patientLoading, setPatientLoading] = useState(true);
  const [patientError, setPatientError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [view, setView] = useState("overview"); // overview | appointments | record
  const [appointmentFilter, setAppointmentFilter] = useState("all");
  const [successMsg, setSuccessMsg] = useState("");
  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [confirm, setConfirm] = useState(null); // { type: "cancel" | "delete", appointment }
  const [rescheduleTarget, setRescheduleTarget] = useState(null);

  const t = {
    en: {
      portal: "Patient Portal",
      welcome: "Welcome,",
      history: "Appointments history",
      newBooking: "Book Appointment",
      navOverview: "Dashboard",
      navAppointments: "My appointments",
      navRecord: "Medical record",
      navExplore: "Find a doctor",
      statActive: "Upcoming Visits",
      statDone: "Concluded",
      statTotal: "Total Appointments",
      phone: "Phone Number",
      email: "Email",
      status: "Account Standing",
      activeStatus: "Verified / Active",
      doctors: "Doctors",
      book: "Book",
      promoTitle: "Need a consultation?",
      promoText: "Browse all specialists and book in minutes.",
      colDoctor: "Practitioner",
      colSpecialty: "Specialty",
      colDate: "Date",
      colTime: "Time Slot",
      colStatus: "Status",
      colAction: "Actions",
      reschedule: "Reschedule",
      cancelApp: "Cancel appointment",
      deleteApp: "Delete",
      noAppointments: "No medical consultations recorded in your folder.",
      profileTitle: "Personal Electronic Health Record",
      fullName: "Full Name",
      successCancel: "Appointment cancelled successfully.",
      successDelete: "Appointment deleted successfully.",
      successReschedule: "Appointment rescheduled successfully.",
      slotBusy: "This doctor already has an appointment at that time. Please choose another time.",
      actionFailed: "Something went wrong. Please try again.",
      loadError: "We couldn't load your data.",
      retry: "Try again",
      confirmCancelTitle: "Cancel this appointment?",
      confirmCancelText: "The appointment will be marked as cancelled.",
      confirmDeleteTitle: "Delete this appointment?",
      confirmDeleteText: "This will permanently remove it from your history.",
      yes: "Yes, continue",
      no: "No, go back",
    },
    ar: {
      portal: "بوابة المريض",
      welcome: "مرحباً بك،",
      history: "سجل المواعيد",
      newBooking: "احجز موعد",
      navOverview: "الرئيسية",
      navAppointments: "جدول مواعيدي",
      navRecord: "الملف الطبي",
      navExplore: "ابحث عن طبيب",
      statActive: "مواعيد قادمة",
      statDone: "زيارات مكتملة",
      statTotal: "إجمالي المواعيد",
      phone: "رقم الهاتف",
      email: "البريد الإلكتروني",
      status: "حالة الحساب",
      activeStatus: "نشط ومعتمد",
      doctors: "الأطباء",
      book: "احجز",
      promoTitle: "محتاج استشارة؟",
      promoText: "تصفح كل الأخصائيين واحجز في دقائق.",
      colDoctor: "الطبيب المعالج",
      colSpecialty: "التخصص",
      colDate: "التاريخ",
      colTime: "الوقت",
      colStatus: "حالة الموعد",
      colAction: "إجراءات",
      reschedule: "تعديل الميعاد",
      cancelApp: "إلغاء الموعد",
      deleteApp: "حذف",
      noAppointments: "لا توجد أي حجوزات طبية مسجلة في ملفك حالياً.",
      profileTitle: "الملف الصحي الشامل للمريض",
      fullName: "الاسم الكامل",
      successCancel: "تم إلغاء الموعد بنجاح.",
      successDelete: "تم حذف الموعد بنجاح.",
      successReschedule: "تم تعديل الموعد بنجاح.",
      slotBusy: "لدى الطبيب موعد آخر في هذا الوقت. برجاء اختيار وقت مختلف.",
      actionFailed: "حدث خطأ ما، برجاء المحاولة مرة أخرى.",
      loadError: "تعذّر تحميل بياناتك.",
      retry: "إعادة المحاولة",
      confirmCancelTitle: "إلغاء هذا الموعد؟",
      confirmCancelText: "سيتم تسجيل الموعد كملغي.",
      confirmDeleteTitle: "حذف هذا الموعد؟",
      confirmDeleteText: "سيتم حذفه نهائياً من سجلك.",
      yes: "نعم، متابعة",
      no: "لا، رجوع",
    },
  }[language];

  /* ---------- تحميل البيانات من الـ API ---------- */
  useEffect(() => {
    fetchDirectory();
  }, [fetchDirectory]);

  useEffect(() => {
    if (!targetId) return;
    let active = true;
    setPatientLoading(true);
    setPatientError("");
    getPatient(targetId)
      .then((p) => active && setPatient(p))
      .catch((err) => active && setPatientError(err.userMessage || "error"))
      .finally(() => active && setPatientLoading(false));
    fetchAppointments({ patientId: targetId });
    return () => {
      active = false;
    };
  }, [targetId, reloadKey, fetchAppointments]);

  /* ---------- Helpers ---------- */
  const getSpecialtyName = (specId) => {
    const spec = specialties.find((s) => s.id === specId);
    return spec ? (isRtl ? spec.name.ar : spec.name.en) : "";
  };
  const findDoctor = (docId) => doctors.find((d) => d.id === docId);
  const getDoctorName = (docId) => {
    const doc = findDoctor(docId);
    if (!doc) return `Dr. #${docId}`;
    return typeof doc.name === "object" ? (isRtl ? doc.name.ar : doc.name.en) : doc.name;
  };
  const getDoctorSpecialty = (docId) => getSpecialtyName(findDoctor(docId)?.specialtyId);

  const patientName = patient?.name
    ? typeof patient.name === "object"
      ? isRtl
        ? patient.name.ar
        : patient.name.en
      : patient.name
    : "";

  const sortedAppointments = useMemo(
    () =>
      [...appointments].sort((a, b) =>
        a.date === b.date
          ? timeToHour(b.time) - timeToHour(a.time)
          : String(b.date).localeCompare(String(a.date)),
      ),
    [appointments],
  );

  const filteredAppointments = useMemo(() => {
    if (appointmentFilter === "upcoming") return sortedAppointments.filter(isScheduled);
    if (appointmentFilter === "completed") return sortedAppointments.filter(isCompleted);
    return sortedAppointments;
  }, [sortedAppointments, appointmentFilter]);

  const stats = {
    scheduled: appointments.filter(isScheduled).length,
    completed: appointments.filter(isCompleted).length,
    total: appointments.length,
  };

  const goView = (v, filter = "all") => {
    setAppointmentFilter(filter);
    setView(v);
  };

  const flash = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  /* ---------- Cancel / Delete ---------- */
  const handleConfirm = async () => {
    const { type, appointment } = confirm;
    setConfirm(null);
    setBusyId(appointment.id);
    setActionError("");
    try {
      if (type === "cancel") {
        await editAppointment(appointment.id, { status: CANCELLED_STATUS });
        flash(t.successCancel);
      } else {
        await removeAppointment(appointment.id);
        flash(t.successDelete);
      }
    } catch (err) {
      setActionError(err.userMessage || t.actionFailed);
    } finally {
      setBusyId(null);
    }
  };

  /* ---------- Reschedule ---------- */
  const handleReschedule = async (values) => {
    const app = rescheduleTarget;
    // نتأكد إن الدكتور مش عنده موعد تاني في نفس الوقت
    const sameSlot = await getAppointments({
      doctorId: app.doctorId,
      date: values.date,
      time: values.time,
    });
    if (sameSlot.some((a) => a.id !== app.id && !isCancelled(a))) {
      throw new Error(t.slotBusy);
    }
    await editAppointment(app.id, {
      date: values.date,
      time: values.time,
      status: SCHEDULED_STATUS,
    });
    flash(t.successReschedule);
  };

  const Arrow = isRtl ? ArrowBack : ArrowForward;
  const activeDoctors = doctors.filter((d) => !d.blocked).slice(0, 4);

  const navItems = [
    { key: "overview", label: t.navOverview, icon: <DashboardIcon />, onClick: () => goView("overview") },
    { key: "appointments", label: t.navAppointments, icon: <AppointmentsIcon />, onClick: () => goView("appointments") },
    { key: "record", label: t.navRecord, icon: <RecordIcon />, onClick: () => goView("record") },
    { key: "explore", label: t.navExplore, icon: <SearchIcon />, onClick: () => navigate("/search") },
  ];

  /* ---------- Loading / Error ---------- */
  if (patientLoading) {
    return (
      <DashboardShell variant="blue" items={navItems} activeKey={view}>
        <Skeleton variant="rounded" height={70} sx={{ mb: 2.5, borderRadius: 3 }} />
        <Skeleton variant="rounded" height={110} sx={{ mb: 2.5, borderRadius: 3 }} />
        <Skeleton variant="rounded" height={380} sx={{ borderRadius: 3 }} />
      </DashboardShell>
    );
  }

  if (patientError || !patient) {
    return (
      <DashboardShell variant="blue" items={navItems} activeKey={view}>
        <Alert
          severity="error"
          sx={{ borderRadius: 3 }}
          action={
            <Button color="inherit" size="small" onClick={() => setReloadKey((k) => k + 1)}>
              {t.retry}
            </Button>
          }
        >
          {t.loadError}
        </Alert>
      </DashboardShell>
    );
  }

  const infoItems = [
    { label: t.phone, value: patient.phone || "—" },
    { label: t.email, value: patient.email || "—" },
    { label: t.status, value: t.activeStatus },
    { label: t.statTotal, value: stats.total },
  ];

  return (
    <DashboardShell variant="blue" items={navItems} activeKey={view}>
      {/* ---------- الشريط العلوي ---------- */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2, mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>
          {t.portal}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button
            color="primary"
            endIcon={<KeyboardArrowDown />}
            onClick={() => goView("appointments")}
            sx={{ display: { xs: "none", sm: "inline-flex" } }}
          >
            {t.history}
          </Button>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/search")}>
            {t.newBooking}
          </Button>
          <Avatar src={patient.image} sx={{ bgcolor: "primary.main" }}>
            {patientName.charAt(0) || "P"}
          </Avatar>
        </Box>
      </Box>

      {successMsg && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMsg("")}>
          {successMsg}
        </Alert>
      )}
      {actionError && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setActionError("")}>
          {actionError}
        </Alert>
      )}
      {apptError && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          action={
            <Button color="inherit" size="small" onClick={() => setReloadKey((k) => k + 1)}>
              {t.retry}
            </Button>
          }
        >
          {t.loadError} {apptError}
        </Alert>
      )}

      {/* ---------- كارت المريض + البيانات ---------- */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "300px 1fr" }, gap: 2.5, mb: 2.5 }}>
        <Box
          sx={{
            p: 2.5,
            borderRadius: 4,
            color: "#fff",
            background: "linear-gradient(135deg,#2f8cf5,#0b66e4)",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar src={patient.image} sx={{ width: 64, height: 64, bgcolor: "rgba(255,255,255,0.25)", fontSize: "1.6rem" }}>
            {patientName.charAt(0) || "P"}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="caption" sx={{ opacity: 0.85 }}>
              {t.welcome}
            </Typography>
            <Typography variant="h6" fontWeight={800} sx={{ lineHeight: 1.25 }}>
              {patientName}
            </Typography>
          </Box>
        </Box>

        <Panel sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2 }}>
          {infoItems.map((it) => (
            <Box key={it.label} sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="text.secondary">
                {it.label}
              </Typography>
              <Typography variant="body2" fontWeight={800} noWrap title={String(it.value)}>
                {it.value}
              </Typography>
            </Box>
          ))}
        </Panel>
      </Box>

      {/* ---------- الإحصائيات ---------- */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2, mb: 2.5 }}>
        <StatCard icon={<PendingIcon />} label={t.statActive} value={stats.scheduled} onClick={() => goView("appointments", "upcoming")} />
        <StatCard icon={<CheckCircleIcon />} label={t.statDone} value={stats.completed} onClick={() => goView("appointments", "completed")} />
        <StatCard icon={<TotalIcon />} label={t.statTotal} value={stats.total} onClick={() => goView("appointments", "all")} />
      </Box>

      {/* ================= Overview ================= */}
      {view === "overview" && (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.9fr 1fr" }, gap: 2.5 }}>
          <Panel sx={{ minWidth: 0 }}>
            {apptLoading ? (
              <Skeleton variant="rounded" height={360} />
            ) : (
              <WeekCalendar
                appointments={appointments}
                getTitle={(app) => getDoctorName(app.doctorId)}
                initialDate={focusDate(appointments)}
              />
            )}
          </Panel>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <Panel>
              <MonthCalendar
                variant="blue"
                markedDates={appointments.filter(isScheduled).map((a) => a.date)}
                initialDate={focusDate(appointments)}
              />
            </Panel>

            <Panel>
              <Typography fontWeight={800} sx={{ mb: 1.5 }}>
                {t.doctors}
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {activeDoctors.map((d) => (
                  <Box key={d.id} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar src={d.image} variant="rounded" sx={{ width: 42, height: 42, bgcolor: (th) => alpha(th.palette.primary.main, 0.15) }} />
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography variant="body2" fontWeight={800} noWrap>
                        {typeof d.name === "object" ? (isRtl ? d.name.ar : d.name.en) : d.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap display="block">
                        {getSpecialtyName(d.specialtyId)}
                      </Typography>
                    </Box>
                    <Button size="small" variant="outlined" onClick={() => navigate(`/doctor/${d.id}`)}>
                      {t.book}
                    </Button>
                  </Box>
                ))}
              </Box>
            </Panel>

            <Box sx={{ p: 2.5, borderRadius: 4, bgcolor: (th) => alpha(th.palette.primary.main, 0.1) }}>
              <Typography fontWeight={800} color="primary">
                {t.promoTitle}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                {t.promoText}
              </Typography>
              <Button variant="contained" endIcon={<Arrow />} onClick={() => navigate("/search")}>
                {t.navExplore}
              </Button>
            </Box>
          </Box>
        </Box>
      )}

      {/* ================= Appointments ================= */}
      {view === "appointments" && (
        <Panel sx={{ overflowX: "auto" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5, flexWrap: "wrap" }}>
            <Typography fontWeight={800}>{t.navAppointments}</Typography>
            {appointmentFilter === "upcoming" && (
              <Chip size="small" color="primary" label={`${t.statActive} (${filteredAppointments.length})`} onDelete={() => setAppointmentFilter("all")} />
            )}
            {appointmentFilter === "completed" && (
              <Chip size="small" color="success" label={`${t.statDone} (${filteredAppointments.length})`} onDelete={() => setAppointmentFilter("all")} />
            )}
            {appointmentFilter === "all" && <Chip size="small" color="warning" label={`${t.statTotal} (${filteredAppointments.length})`} />}
          </Box>

          {apptLoading ? (
            <Box sx={{ display: "grid", gap: 1 }}>
              {[1, 2, 3, 4].map((n) => (
                <Skeleton key={n} variant="rounded" height={44} />
              ))}
            </Box>
          ) : (
            <Table size="small" sx={{ minWidth: 640 }}>
              <TableHead>
                <TableRow>
                  {[t.colDoctor, t.colSpecialty, t.colDate, t.colTime, t.colStatus, t.colAction].map((h) => (
                    <TableCell key={h} sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAppointments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 5, color: "text.secondary" }}>
                      {t.noAppointments}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAppointments.map((app) => {
                    const meta = statusMeta(app, language);
                    const busy = busyId === app.id;
                    return (
                      <TableRow key={app.id} hover>
                        <TableCell sx={{ fontWeight: 700 }}>{getDoctorName(app.doctorId)}</TableCell>
                        <TableCell sx={{ color: "text.secondary" }}>{getDoctorSpecialty(app.doctorId)}</TableCell>
                        <TableCell>{app.date}</TableCell>
                        <TableCell>{app.time}</TableCell>
                        <TableCell>
                          <Chip size="small" label={meta.label} color={meta.color} variant="outlined" sx={{ fontWeight: 700 }} />
                        </TableCell>
                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          {busy ? (
                            <CircularProgress size={20} />
                          ) : (
                            <>
                              {meta.key === "scheduled" && (
                                <>
                                  <Tooltip title={t.reschedule}>
                                    <IconButton size="small" color="primary" onClick={() => setRescheduleTarget(app)}>
                                      <RescheduleIcon fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title={t.cancelApp}>
                                    <IconButton size="small" color="warning" onClick={() => setConfirm({ type: "cancel", appointment: app })}>
                                      <CancelIcon fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                </>
                              )}
                              {meta.key === "cancelled" && (
                                <Tooltip title={t.deleteApp}>
                                  <IconButton size="small" color="error" onClick={() => setConfirm({ type: "delete", appointment: app })}>
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          )}
        </Panel>
      )}

      {/* ================= Medical record ================= */}
      {view === "record" && (
        <Panel sx={{ p: { xs: 2.5, md: 4 } }}>
          <Typography variant="h6" fontWeight={800} sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}>
            <RecordIcon color="primary" /> {t.profileTitle}
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 3 }}>
            <Box>
              <Typography variant="body2" color="text.secondary" fontWeight={600}>
                {t.fullName}
              </Typography>
              <Typography fontWeight={800}>{patientName}</Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary" fontWeight={600}>
                {t.email}
              </Typography>
              <Typography fontWeight={800}>{patient.email}</Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 0.5 }}>
                {t.status}
              </Typography>
              <Chip label={t.activeStatus} color="success" size="small" icon={<CheckCircleIcon />} sx={{ fontWeight: 700 }} />
            </Box>
            {patient.phone && (
              <Box>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  {t.phone}
                </Typography>
                <Typography fontWeight={800}>{patient.phone}</Typography>
              </Box>
            )}
          </Box>
        </Panel>
      )}

      {/* ================= Reschedule dialog ================= */}
      <RescheduleDialog
        open={Boolean(rescheduleTarget)}
        appointment={rescheduleTarget}
        doctorName={rescheduleTarget ? getDoctorName(rescheduleTarget.doctorId) : ""}
        onClose={() => setRescheduleTarget(null)}
        onSubmit={handleReschedule}
      />

      {/* ================= Confirm dialog (Cancel / Delete) ================= */}
      <Dialog open={Boolean(confirm)} onClose={() => setConfirm(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>
          {confirm?.type === "delete" ? t.confirmDeleteTitle : t.confirmCancelTitle}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {confirm?.type === "delete" ? t.confirmDeleteText : t.confirmCancelText}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={() => setConfirm(null)}>
            {t.no}
          </Button>
          <Button variant="contained" color={confirm?.type === "delete" ? "error" : "warning"} onClick={handleConfirm}>
            {t.yes}
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardShell>
  );
};

export default PatientDashboard;
