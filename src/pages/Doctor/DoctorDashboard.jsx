// import { useState, useEffect, useMemo, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import {
//   patients,
//   appointments as initialAppointments,
//   specialties,
// } from "../../utils/data.js";
// import {
//   Typography,
//   Chip,
//   Box,
//   CircularProgress,
//   Avatar,
//   Divider,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   IconButton,
//   Tooltip,
//   InputBase,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
// } from "@mui/material";
// import { alpha } from "@mui/material/styles";
// import {
//   EventAvailable as EventAvailableIcon,
//   AssignmentTurnedIn as CompletedIcon,
//   EventBusy as CancelledIcon,
//   People as PeopleIcon,
//   Search as SearchIcon,
//   DashboardRounded as DashboardIcon,
//   CalendarMonthRounded as CalendarIcon,
//   PersonRounded as ProfileIcon,
//   EditNoteRounded as EditIcon,
//   MailOutlined as MailIcon,
//   MoreHoriz as MoreIcon,
//   Check as CheckIcon,
//   Close as CloseIcon,
//   ChevronRight,
//   ChevronLeft,
//   WorkOutlineOutlined as WorkOutline,
//   MonetizationOnOutlined as FeesIcon,
//   ArrowForward,
//   ArrowBack,
// } from "@mui/icons-material";
// import DashboardShell, { Panel, StatCard } from "../../components/Dashboard/DashboardShell";
// import MonthCalendar from "../../components/Dashboard/MonthCalendar";
// import {
//   isScheduled,
//   statusMeta,
//   focusDate,
//   COMPLETED_STATUS,
//   CANCELLED_STATUS,
// } from "../../utils/appointmentHelpers";

// const DoctorDashboard = () => {
//   const { user, language } = useAuth();
//   const navigate = useNavigate();
//   const isRtl = language === "ar";
//   const tableRef = useRef(null);

//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [openProfile, setOpenProfile] = useState(false);
//   const [search, setSearch] = useState("");

//   const t = {
//     en: {
//       search: "Search patient...",
//       role: "Medical Practitioner",
//       welcome: "Welcome back,",
//       statPatients: "Total Patients",
//       statScheduled: "Active",
//       statCompleted: "Completed",
//       statCancelled: "Cancelled",
//       latest: "Latest Patients Data",
//       colNo: "No",
//       colDate: "Date",
//       colPatient: "Patient",
//       colTime: "Time",
//       colStatus: "Status",
//       colActions: "Actions",
//       complete: "Conclude",
//       cancel: "Dismiss",
//       upcoming: "Upcoming Appointments",
//       none: "No upcoming appointments",
//       seeAll: "See all",
//       editProfile: "Edit profile",
//       years: "Years",
//       egp: "EGP",
//       navDashboard: "Dashboard",
//       navAppointments: "Appointments",
//       navProfile: "My profile",
//       navEdit: "Edit profile",
//       dialogTitle: "Doctor Profile",
//       specialty: "Specialty",
//       experience: "Experience",
//       fees: "Fees",
//       slots: "Available Slots",
//       noBio: "No biography added yet.",
//     },
//     ar: {
//       search: "ابحث عن مريض...",
//       role: "طبيب ممارس",
//       welcome: "مرحباً بك مجدداً،",
//       statPatients: "إجمالي المرضى",
//       statScheduled: "نشط",
//       statCompleted: "مكتمل",
//       statCancelled: "ملغي",
//       latest: "أحدث بيانات المرضى",
//       colNo: "م",
//       colDate: "التاريخ",
//       colPatient: "المريض",
//       colTime: "الوقت",
//       colStatus: "الحالة",
//       colActions: "إجراءات",
//       complete: "إنهاء",
//       cancel: "إلغاء",
//       upcoming: "المواعيد القادمة",
//       none: "لا توجد مواعيد قادمة",
//       seeAll: "عرض الكل",
//       editProfile: "تعديل الملف",
//       years: "سنوات",
//       egp: "جنيه",
//       navDashboard: "الرئيسية",
//       navAppointments: "المواعيد",
//       navProfile: "ملفي الشخصي",
//       navEdit: "تعديل الملف",
//       dialogTitle: "الملف الشخصي للطبيب",
//       specialty: "التخصص",
//       experience: "الخبرة",
//       fees: "قيمة الكشف",
//       slots: "المواعيد المتاحة",
//       noBio: "لا توجد نبذة تعريفية بعد.",
//     },
//   }[language];

//   useEffect(() => {
//     setAppointments(initialAppointments.filter((app) => app.doctorId === user?.id));
//     setLoading(false);
//   }, [user]);

//   const getSpecialtyName = (specId) => {
//     const spec = specialties.find((s) => s.id === specId);
//     return spec ? (isRtl ? spec.name.ar : spec.name.en) : "";
//   };

//   const getPatientName = (patientId) => {
//     const patient = patients.find((p) => p.id === patientId);
//     if (!patient) return "Unknown";
//     const name =
//       typeof patient.name === "object"
//         ? isRtl
//           ? patient.name.ar
//           : patient.name.en
//         : patient.name;
//     return String(name).replace(/\s*\(\d+\)$/, "").trim();
//   };

//   const getDoctorName = () =>
//     typeof user?.name === "object" ? (isRtl ? user.name.ar : user.name.en) : user?.name || "";

//   const getBio = () => {
//     if (!user?.bio) return t.noBio;
//     return typeof user.bio === "object" ? (isRtl ? user.bio.ar : user.bio.en) : user.bio;
//   };

//   /* نفس الوظيفة القديمة + بنحدّث المصدر المشترك عشان المريض يشوف التغيير */
//   const handleStatusChange = (id, newStatusObj) => {
//     const source = initialAppointments.find((a) => a.id === id);
//     if (source) source.status = newStatusObj;
//     setAppointments((prev) =>
//       prev.map((app) => (app.id === id ? { ...app, status: newStatusObj } : app)),
//     );
//   };

//   const stats = useMemo(
//     () => ({
//       patients: new Set(appointments.map((a) => a.patientId)).size,
//       scheduled: appointments.filter((a) => statusMeta(a).key === "scheduled").length,
//       completed: appointments.filter((a) => statusMeta(a).key === "completed").length,
//       cancelled: appointments.filter((a) => statusMeta(a).key === "cancelled").length,
//     }),
//     [appointments],
//   );

//   const sorted = useMemo(
//     () => [...appointments].sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`)),
//     [appointments],
//   );

//   const rows = sorted.filter((a) =>
//     getPatientName(a.patientId).toLowerCase().includes(search.toLowerCase().trim()),
//   );

//   const upcoming = useMemo(
//     () =>
//       appointments
//         .filter(isScheduled)
//         .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
//         .slice(0, 3),
//     [appointments],
//   );

//   const scrollToTable = () => tableRef.current?.scrollIntoView({ behavior: "smooth" });
//   const Arrow = isRtl ? ArrowBack : ArrowForward;
//   const Chev = isRtl ? ChevronLeft : ChevronRight;

//   const navItems = [
//     { key: "dash", label: t.navDashboard, icon: <DashboardIcon />, onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
//     { key: "apps", label: t.navAppointments, icon: <CalendarIcon />, onClick: scrollToTable },
//     { key: "profile", label: t.navProfile, icon: <ProfileIcon />, onClick: () => setOpenProfile(true) },
//     { key: "edit", label: t.navEdit, icon: <EditIcon />, onClick: () => navigate("/doctor-profile-edit") },
//   ];

//   if (loading) {
//     return (
//       <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   const chips = [
//     { label: user?.rating ? `★ ${user.rating}` : "", color: "#0ea5e9" },
//     { label: user?.experience ? `${parseInt(user.experience, 10) || user.experience} ${t.years}` : "", color: "#10b981" },
//     { label: user?.fees ? `${user.fees} ${t.egp}` : "", color: "#f97316" },
//   ].filter((c) => c.label);

//   return (
//     <DashboardShell variant="dark" items={navItems} activeKey="dash">
//       {/* ---------- شريط البحث + المستخدم ---------- */}
//       <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 3 }}>
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             gap: 1,
//             px: 2,
//             py: 0.6,
//             flexGrow: 1,
//             maxWidth: 440,
//             border: "1px solid",
//             borderColor: "divider",
//             borderRadius: 3,
//           }}
//         >
//           <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} />
//           <InputBase
//             fullWidth
//             placeholder={t.search}
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             sx={{ fontSize: "0.9rem" }}
//           />
//         </Box>
//         <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer" }} onClick={() => setOpenProfile(true)}>
//           <Avatar src={user?.image} sx={{ width: 42, height: 42 }} />
//           <Box sx={{ display: { xs: "none", sm: "block" } }}>
//             <Typography variant="body2" fontWeight={800} sx={{ lineHeight: 1.2 }}>
//               {getDoctorName()}
//             </Typography>
//             <Typography variant="caption" color="text.secondary">
//               {t.role}
//             </Typography>
//           </Box>
//         </Box>
//       </Box>

//       {/* ---------- كارت الدكتور + التقويم ---------- */}
//       <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.7fr 1fr" }, gap: 2.5, mb: 2.5 }}>
//         <Panel sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2.5 }}>
//           <Box
//             component="img"
//             src={user?.image}
//             alt={getDoctorName()}
//             onError={(e) => (e.currentTarget.style.visibility = "hidden")}
//             sx={{
//               width: { xs: "100%", sm: 230 },
//               height: { xs: 220, sm: 230 },
//               borderRadius: 3,
//               objectFit: "cover",
//               bgcolor: (th) => alpha(th.palette.text.primary, 0.06),
//               flexShrink: 0,
//             }}
//           />
//           <Box sx={{ flexGrow: 1, minWidth: 0 }}>
//             <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1 }}>
//               <Box>
//                 <Typography variant="caption" color="primary" fontWeight={700}>
//                   {t.welcome}
//                 </Typography>
//                 <Typography variant="h5" fontWeight={800}>
//                   {getDoctorName()}
//                 </Typography>
//                 <Typography color="text.secondary" variant="body2">
//                   {getSpecialtyName(user?.specialtyId)}
//                 </Typography>
//               </Box>
//               <IconButton onClick={() => setOpenProfile(true)} sx={{ border: "1px solid", borderColor: "divider" }}>
//                 <MoreIcon />
//               </IconButton>
//             </Box>

//             <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", my: 1.5 }}>
//               {chips.map((c) => (
//                 <Chip
//                   key={c.label}
//                   size="small"
//                   label={c.label}
//                   sx={{ fontWeight: 700, color: c.color, bgcolor: alpha(c.color, 0.12), borderRadius: 3 }}
//                 />
//               ))}
//             </Box>

//             <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9, mb: 2 }}>
//               {getBio()}
//             </Typography>

//             <Box sx={{ display: "flex", gap: 1 }}>
//               <Tooltip title={user?.email || ""}>
//                 <IconButton component="a" href={`mailto:${user?.email}`} sx={{ border: "1px solid", borderColor: "divider" }}>
//                   <MailIcon fontSize="small" />
//                 </IconButton>
//               </Tooltip>
//               <Tooltip title={t.editProfile}>
//                 <IconButton onClick={() => navigate("/doctor-profile-edit")} sx={{ border: "1px solid", borderColor: "divider" }}>
//                   <EditIcon fontSize="small" />
//                 </IconButton>
//               </Tooltip>
//             </Box>
//           </Box>
//         </Panel>

//         <Panel>
//           <MonthCalendar
//             variant="dark"
//             markedDates={appointments.filter(isScheduled).map((a) => a.date)}
//             initialDate={focusDate(appointments)}
//           />
//         </Panel>
//       </Box>

//       {/* ---------- الإحصائيات ---------- */}
//       <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2, mb: 2.5 }}>
//         <StatCard icon={<PeopleIcon />} label={t.statPatients} value={stats.patients} />
//         <StatCard icon={<EventAvailableIcon />} label={t.statScheduled} value={stats.scheduled} />
//         <StatCard icon={<CompletedIcon />} label={t.statCompleted} value={stats.completed} />
//         <StatCard icon={<CancelledIcon />} label={t.statCancelled} value={stats.cancelled} />
//       </Box>

//       {/* ---------- الجدول + المواعيد القادمة ---------- */}
//       <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.7fr 1fr" }, gap: 2.5 }}>
//         <Panel ref={tableRef} sx={{ overflowX: "auto" }}>
//           <Typography fontWeight={800} sx={{ mb: 1 }}>
//             {t.latest}
//           </Typography>
//           <Table size="small" sx={{ minWidth: 520 }}>
//             <TableHead>
//               <TableRow>
//                 {[t.colNo, t.colDate, t.colPatient, t.colTime, t.colStatus, t.colActions].map((h) => (
//                   <TableCell key={h} sx={{ color: "text.secondary", fontSize: "0.72rem", borderBottom: "none" }}>
//                     {h}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {rows.map((app, i) => {
//                 const meta = statusMeta(app, language);
//                 const active = meta.key === "scheduled";
//                 return (
//                   <TableRow key={app.id} hover>
//                     <TableCell sx={{ color: "text.secondary" }}>{String(i + 1).padStart(2, "0")}</TableCell>
//                     <TableCell sx={{ color: "text.secondary" }}>{app.date}</TableCell>
//                     <TableCell sx={{ fontWeight: 700 }}>{getPatientName(app.patientId)}</TableCell>
//                     <TableCell sx={{ color: "text.secondary" }}>{app.time}</TableCell>
//                     <TableCell>
//                       <Chip size="small" label={meta.label} color={meta.color} variant="outlined" sx={{ fontWeight: 700 }} />
//                     </TableCell>
//                     <TableCell>
//                       <Tooltip title={t.complete}>
//                         <span>
//                           <IconButton size="small" color="success" disabled={!active} onClick={() => handleStatusChange(app.id, COMPLETED_STATUS)}>
//                             <CheckIcon fontSize="small" />
//                           </IconButton>
//                         </span>
//                       </Tooltip>
//                       <Tooltip title={t.cancel}>
//                         <span>
//                           <IconButton size="small" color="error" disabled={!active} onClick={() => handleStatusChange(app.id, CANCELLED_STATUS)}>
//                             <CloseIcon fontSize="small" />
//                           </IconButton>
//                         </span>
//                       </Tooltip>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })}
//               {rows.length === 0 && (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center" sx={{ py: 4, color: "text.secondary" }}>
//                     {t.none}
//                   </TableCell>
//                 </TableRow>
//               )}
//             </TableBody>
//           </Table>
//         </Panel>

//         <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//           <Typography fontWeight={800}>{t.upcoming}</Typography>
//           {upcoming.length === 0 && (
//             <Panel>
//               <Typography color="text.secondary" variant="body2">
//                 {t.none}
//               </Typography>
//             </Panel>
//           )}
//           {upcoming.map((app, i) => {
//             const dark = i === 0;
//             return (
//               <Panel
//                 key={app.id}
//                 sx={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 1.5,
//                   p: 2,
//                   bgcolor: dark ? "#30343f" : "background.paper",
//                   color: dark ? "#fff" : "text.primary",
//                   borderColor: dark ? "#30343f" : "divider",
//                   boxShadow: dark ? "0 12px 28px rgba(48,52,63,0.35)" : "none",
//                 }}
//               >
//                 <Box
//                   sx={{
//                     width: 44,
//                     height: 44,
//                     borderRadius: 2.5,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     bgcolor: dark ? "#fff" : (th) => alpha(th.palette.text.primary, 0.06),
//                     color: dark ? "#30343f" : "text.primary",
//                     flexShrink: 0,
//                   }}
//                 >
//                   <EventAvailableIcon />
//                 </Box>
//                 <Box sx={{ flexGrow: 1, minWidth: 0 }}>
//                   <Typography fontWeight={800} noWrap>
//                     {getPatientName(app.patientId)}
//                   </Typography>
//                   <Typography variant="caption" sx={{ opacity: 0.75 }} display="block">
//                     {app.date} · {app.time}
//                   </Typography>
//                 </Box>
//                 <IconButton
//                   size="small"
//                   onClick={scrollToTable}
//                   sx={{ bgcolor: dark ? "#fff" : "transparent", color: dark ? "#30343f" : "text.primary", border: dark ? "none" : "1px solid", borderColor: "divider" }}
//                 >
//                   <Chev fontSize="small" />
//                 </IconButton>
//               </Panel>
//             );
//           })}
//           <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//             <Button variant="outlined" color="inherit" startIcon={<EditIcon />} onClick={() => navigate("/doctor-profile-edit")} sx={{ borderColor: "divider" }}>
//               {t.editProfile}
//             </Button>
//             <Button color="inherit" endIcon={<Arrow />} onClick={scrollToTable}>
//               {t.seeAll}
//             </Button>
//           </Box>
//         </Box>
//       </Box>

//       {/* ---------- بروفايل الدكتور (نفس الـ Dialog القديم) ---------- */}
//       <Dialog open={openProfile} onClose={() => setOpenProfile(false)} maxWidth="xs" fullWidth>
//         <DialogTitle sx={{ textAlign: "center", fontWeight: 800 }}>{t.dialogTitle}</DialogTitle>
//         <DialogContent>
//           <Box sx={{ textAlign: "center", p: 2, display: "flex", flexDirection: "column", alignItems: "center" }}>
//             <Avatar src={user?.image} sx={{ width: 100, height: 100, mb: 2 }} />
//             <Typography variant="h6" fontWeight="bold">
//               {getDoctorName()}
//             </Typography>
//             <Typography color="text.secondary" sx={{ mb: 2 }}>
//               {user?.email}
//             </Typography>
//             <Divider sx={{ width: "100%", mb: 2 }} />
//             <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2, width: "100%" }}>
//               <Typography>
//                 <strong>{t.specialty}:</strong> {getSpecialtyName(user?.specialtyId)}
//               </Typography>
//               <Typography sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
//                 <WorkOutline fontSize="small" /> <strong>{t.experience}:</strong> {user?.experience}
//               </Typography>
//               <Typography sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
//                 <FeesIcon fontSize="small" /> <strong>{t.fees}:</strong> {user?.fees} {t.egp}
//               </Typography>
//             </Box>
//             <Box sx={{ mt: 3, width: "100%" }}>
//               <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
//                 {t.slots}
//               </Typography>
//               <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "center" }}>
//                 {user?.availableSlots?.map((slot, index) => (
//                   <Chip key={index} label={slot} color="primary" variant="outlined" />
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         </DialogContent>
//       </Dialog>
//     </DashboardShell>
//   );
// };

// export default DoctorDashboard;

import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  patients,
  appointments as initialAppointments,
  specialties,
} from "../../utils/data.js";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Button,
  Chip,
  Box,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Avatar,
  TableHead,
  Divider,
  useTheme,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";
import {
  EventAvailable as EventAvailableIcon,
  History as HistoryIcon,
  AssignmentTurnedIn as AssignmentTurnedInIcon,
  BadgeOutlined as BadgeIcon,
} from "@mui/icons-material";

const DoctorDashboard = () => {
  const { user, language } = useAuth();
  const theme = useTheme();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openProfile, setOpenProfile] = useState(false);

  const getSpecialtyName = (specId) => {
    const spec = specialties.find((s) => s.id === specId);
    return spec ? (language === "ar" ? spec.name.ar : spec.name.en) : "General";
  };

  const handleStatusChange = (id, newStatusObj) => {
    setAppointments((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status: newStatusObj } : app,
      ),
    );
  };

  const getPatientName = (patientId) => {
    const patient = patients.find((p) => p.id === patientId);
    if (!patient) return "Unknown";
    let name =
      typeof patient.name === "object"
        ? language === "ar"
          ? patient.name.ar
          : patient.name.en
        : patient.name;
    return name
      .toString()
      .replace(/\s*\(\d+\)$/, "")
      .trim();
  };

  const countStatus = (statusEn) => {
    return appointments.filter(
      (app) => app.status.en.toLowerCase() === statusEn.toLowerCase(),
    ).length;
  };

  useEffect(() => {
    const doctorAppointments = initialAppointments.filter(
      (app) => app.doctorId === user?.id,
    );
    setAppointments(doctorAppointments);
    setLoading(false);
  }, [user]);

  const t = {
    en: {
      title: "Doctor Workspace",
      subtitle:
        "Monitor clinical schedule, patient consultations and triage updates",
      statScheduled: "Active",
      statCompleted: "Completed",
      statCancelled: "Cancelled",
      colPatient: "Patient",
      colDate: "Schedule Date",
      colTime: "Time Window",
      colStatus: "Live Status",
      colActions: "Operational Actions",
      btnComplete: "Conclude",
      btnCancel: "Dismiss",
      welcomeBack: "Welcome Practitioner,",
    },
    ar: {
      title: "منصة عمل الطبيب",
      subtitle:
        "متابعة الحالات السريرية، المواعيد النشطة وتحديث الملفات الطبية فورياً",
      statScheduled: "نشط",
      statCompleted: "مكتمل",
      statCancelled: "ملغي",
      colPatient: "المريض",
      colDate: "تاريخ الفحص",
      colTime: "النافذة الزمنية",
      colStatus: "الحالة الآنية",
      colActions: "إجراءات التحكم",
      btnComplete: "إنهاء",
      btnCancel: "إلغاء",
      welcomeBack: "مرحباً بك مجدداً،",
    },
  }[language];

  if (loading) return <CircularProgress />;

  return (
    <Box
      sx={{ minHeight: "100vh", bgcolor: "background.default", pt: 4, pb: 6 }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              cursor: "pointer",
            }}
            onClick={() => setOpenProfile(true)}
          >
            <Avatar
              src={user?.image}
              sx={{ width: 64, height: 64, bgcolor: "primary.main" }}
            >
              <BadgeIcon fontSize="large" />
            </Avatar>
            <Box>
              <Typography
                variant="body2"
                color="primary.main"
                sx={{ fontWeight: "bold" }}
              >
                {t.welcomeBack}
              </Typography>

              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {language === "ar" ? user?.name?.ar : user?.name?.en}
              </Typography>
            </Box>
          </Box>

        </Box>

        <Dialog
          open={openProfile}
          onClose={() => setOpenProfile(false)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle sx={{ textAlign: "center" }}>Doctor Profile</DialogTitle>
          <DialogContent>
            <Box
              sx={{
                textAlign: "center",
                p: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Avatar
                src={user?.image}
                sx={{ width: 100, height: 100, mb: 2 }}
              />
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                {language === "ar" ? user?.name?.ar : user?.name?.en}
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                {user?.email}
              </Typography>
              <Divider sx={{ width: "100%", mb: 2 }} />

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <Typography>
                  <strong>Specialty:</strong>{" "}
                  {getSpecialtyName(user?.specialtyId)}
                </Typography>
                <Typography>
                  <strong>Experience:</strong> {user?.experience}
                </Typography>
                <Typography>
                  <strong>Fees:</strong> {user?.fees} EGP
                </Typography>
              </Box>

              <Box sx={{ mt: 3, width: "100%" }}>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: "bold", mb: 1 }}
                >
                  Available Slots:
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    justifyContent: "center",
                  }}
                >
                  {user?.availableSlots?.map((slot, index) => (
                    <Chip
                      key={index}
                      label={slot}
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          </DialogContent>
        </Dialog>

        <Divider sx={{ mb: 4 }} />

        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            {
              label: t.statScheduled,
              count: countStatus("Scheduled"),
              icon: <EventAvailableIcon />,
              color: "primary.main",
            },
            {
              label: t.statCompleted,
              count: countStatus("Completed"),
              icon: <AssignmentTurnedInIcon />,
              color: "success.main",
            },
            {
              label: t.statCancelled,
              count: countStatus("Cancelled"),
              icon: <HistoryIcon />,
              color: "error.main",
            },
          ].map((stat, i) => (
            <Grid item xs={12} sm={4} key={i}>
              <Card
                sx={{ borderRadius: 4, borderLeft: `5px solid ${stat.color}` }}
              >
                <CardContent
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography color="text.secondary">{stat.label}</Typography>
                    <Typography variant="h3" sx={{ fontWeight: 800 }}>
                      {stat.count}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: "action.hover", color: stat.color }}>
                    {stat.icon}
                  </Avatar>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <TableContainer component={Paper} sx={{ borderRadius: 4 }}>
          <Table>
            <TableHead sx={{ bgcolor: "background.paper" }}>
              <TableRow>
                <TableCell>{t.colPatient}</TableCell>
                <TableCell>{t.colDate}</TableCell>
                <TableCell>{t.colTime}</TableCell>
                <TableCell>{t.colStatus}</TableCell>
                <TableCell>{t.colActions}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {appointments.map((app) => (
                <TableRow key={app.id}>
                  <TableCell>{getPatientName(app.patientId)}</TableCell>
                  <TableCell>{app.date}</TableCell>
                  <TableCell>{app.time}</TableCell>
                  <TableCell>
                    <Chip
                      label={language === "ar" ? app.status.ar : app.status.en}
                      color={app.status.color}
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      disabled={app.status.en !== "Scheduled"}
                      onClick={() =>
                        handleStatusChange(app.id, {
                          en: "Completed",
                          ar: "مكتمل",
                          color: "success",
                        })
                      }
                    >
                      {t.btnComplete}
                    </Button>
                    <Button
                      disabled={app.status.en !== "Scheduled"}
                      onClick={() =>
                        handleStatusChange(app.id, {
                          en: "Cancelled",
                          ar: "ملغي",
                          color: "error",
                        })
                      }
                    >
                      {t.btnCancel}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
};
export default DoctorDashboard;
