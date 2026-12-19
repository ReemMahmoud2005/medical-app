// import { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   Box,
//   Container,
//   Typography,
//   Button,
//   Paper,
//   Avatar,
//   IconButton,
//   TextField,
//   MenuItem,
//   useMediaQuery,
// } from "@mui/material";
// import { alpha, useTheme } from "@mui/material/styles";
// import {
//   ArrowForward,
//   ArrowBack,
//   ChevronLeft,
//   ChevronRight,
//   CalendarMonth,
//   PlayArrow,
//   VerifiedUser,
//   Groups,
//   Favorite,
//   FavoriteBorder,
//   LocalHospital,
//   MedicalServices,
//   EventAvailable,
//   WorkOutlineOutlined,
//   CleanHands,
//   ChildCare,
//   Accessibility,
//   Psychology,
//   Hearing,
//   Visibility,
//   Medication,
//   PregnantWoman,
// } from "@mui/icons-material";
// import useAuth from "../../hooks/useAuth";
// import * as data from "../../utils/data.js";

// /* ------------------------------------------------------------------ */
// /*  صور الصفحة – غيّريها بصورك الخاصة (أو حطي صور في src/assets)       */
// /* ------------------------------------------------------------------ */
// const HERO_IMAGE =
//   "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900&auto=format&fit=crop&q=70";
// const CLINIC_IMAGE =
//   "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=70";
// const STAFF_IMAGE =
//   "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=70";

// /* أيقونات التخصصات (بدل أسماء الـ Material font اللي في data.js) */
// const specialtyIcons = {
//   1: Favorite,
//   2: CleanHands,
//   3: ChildCare,
//   4: Accessibility,
//   5: Psychology,
//   6: Hearing,
//   7: Visibility,
//   8: Psychology,
//   9: Medication,
//   10: PregnantWoman,
// };

// const specialtyDesc = {
//   en: {
//     1: "Heart Health & Wellness",
//     2: "Skin & Hair Care",
//     3: "Children's Health",
//     4: "Bone & Joint Care",
//     5: "Brain & Nerves",
//     6: "Ear, Nose & Throat",
//     7: "Eye Care & Vision",
//     8: "Mental Wellbeing",
//     9: "Teeth & Oral Care",
//     10: "Women's Health",
//   },
//   ar: {
//     1: "صحة القلب والعافية",
//     2: "العناية بالبشرة والشعر",
//     3: "صحة الأطفال",
//     4: "العظام والمفاصل",
//     5: "المخ والأعصاب",
//     6: "الأنف والأذن والحنجرة",
//     7: "العناية بالعيون",
//     8: "الصحة النفسية",
//     9: "الأسنان والفم",
//     10: "صحة المرأة",
//   },
// };

// const translations = {
//   en: {
//     eyebrow: "YOUR HEALTH, OUR PRIORITY",
//     heroTitle1: "Quality Healthcare for a ",
//     heroTitle2: "Healthier Life",
//     heroText:
//       "We provide comprehensive medical services with compassion, expertise and modern technology to keep you and your family healthy.",
//     book: "Book Appointment",
//     video: "Watch Our Video",
//     trust1: "Trusted Care",
//     trust1b: "Since 2010",
//     trust2: "Expert Doctors",
//     trust2b: "& Specialists",
//     trust3: "Modern Facilities",
//     trust3b: "& Advanced Technology",
//     badge1: "Your Health Matters",
//     clinicTitle: "Our Clinic",
//     clinicSub: "Modern & Comfortable",
//     clinicText:
//       "Experience a welcoming environment with state-of-the-art facilities and caring staff.",
//     clinicBtn: "Learn More",
//     servicesCardTitle: "Our Services",
//     servicesCardSub: "Comprehensive Care",
//     servicesCardText:
//       "From preventive care to specialized treatments, we offer a full range of medical services.",
//     servicesBtn: "Explore Services",
//     apptTitle: "Easy Appointments",
//     apptSub: "Book in Minutes",
//     apptText:
//       "Schedule your visit online, choose your doctor and get the care you need — quickly and easily.",
//     apptBtn: "Book Now",
//     docsTitle1: "Meet Our",
//     docsTitle2: "Expert Doctors",
//     docsText:
//       "Our team of experienced and compassionate doctors is here to provide you with the best possible care, every step of the way.",
//     viewProfile: "View Profile",
//     experience: "Years Experience",
//     svcTitle1: "Comprehensive ",
//     svcTitle2: "Medical Services",
//     svcText:
//       "We offer a wide range of healthcare services tailored to your needs — from routine checkups to advanced treatments.",
//     badge2: "Better Care, Brighter Tomorrow",
//     bookTitle: "Book Your Appointment",
//     bookText:
//       "Take the first step towards better health. Schedule your appointment today and let us care for you.",
//     fullName: "Full Name",
//     fullNamePh: "Enter your name",
//     phone: "Phone Number",
//     phonePh: "Enter your phone",
//     dept: "Select Department",
//     deptPh: "Choose department",
//     date: "Preferred Date",
//     required: "Required",
//   },
//   ar: {
//     eyebrow: "صحتك أولويتنا",
//     heroTitle1: "رعاية صحية متميزة من أجل ",
//     heroTitle2: "حياة أكثر صحة",
//     heroText:
//       "نقدم خدمات طبية متكاملة بالرحمة والخبرة وأحدث التقنيات لنحافظ على صحتك وصحة عائلتك.",
//     book: "احجز موعد",
//     video: "شاهد الفيديو",
//     trust1: "رعاية موثوقة",
//     trust1b: "منذ 2010",
//     trust2: "أطباء خبراء",
//     trust2b: "وأخصائيون",
//     trust3: "مرافق حديثة",
//     trust3b: "وتقنيات متقدمة",
//     badge1: "صحتك تهمنا",
//     clinicTitle: "عيادتنا",
//     clinicSub: "حديثة ومريحة",
//     clinicText:
//       "اختبر بيئة مرحّبة بأحدث التجهيزات وفريق يهتم بك.",
//     clinicBtn: "اعرف المزيد",
//     servicesCardTitle: "خدماتنا",
//     servicesCardSub: "رعاية شاملة",
//     servicesCardText:
//       "من الرعاية الوقائية إلى العلاجات المتخصصة، نقدم مجموعة كاملة من الخدمات الطبية.",
//     servicesBtn: "استكشف الخدمات",
//     apptTitle: "حجز سهل",
//     apptSub: "احجز في دقائق",
//     apptText:
//       "حدد موعد زيارتك أونلاين، اختر طبيبك واحصل على الرعاية التي تحتاجها بسرعة وسهولة.",
//     apptBtn: "احجز الآن",
//     docsTitle1: "تعرف على",
//     docsTitle2: "أطبائنا الخبراء",
//     docsText:
//       "فريقنا من الأطباء ذوي الخبرة والإنسانية هنا ليقدم لك أفضل رعاية ممكنة في كل خطوة.",
//     viewProfile: "عرض الملف",
//     experience: "سنوات خبرة",
//     svcTitle1: "خدمات ",
//     svcTitle2: "طبية متكاملة",
//     svcText:
//       "نقدم مجموعة واسعة من الخدمات الصحية المصممة لاحتياجاتك — من الفحوصات الدورية إلى العلاجات المتقدمة.",
//     badge2: "رعاية أفضل، غد أجمل",
//     bookTitle: "احجز موعدك",
//     bookText:
//       "ابدأ أول خطوة نحو صحة أفضل. احجز موعدك اليوم ودعنا نعتني بك.",
//     fullName: "الاسم بالكامل",
//     fullNamePh: "اكتب اسمك",
//     phone: "رقم الهاتف",
//     phonePh: "اكتب رقم هاتفك",
//     dept: "اختر القسم",
//     deptPh: "اختر القسم",
//     date: "التاريخ المفضل",
//     required: "مطلوب",
//   },
// };

// const HEADER_OFFSET = 88;

// /* ------------------------------------------------------------------ */
// /*  مكونات صغيرة                                                       */
// /* ------------------------------------------------------------------ */
// const IconCircle = ({ icon: Icon, size = 48 }) => (
//   <Box
//     sx={{
//       width: size,
//       height: size,
//       borderRadius: "50%",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       color: "primary.main",
//       bgcolor: (th) => alpha(th.palette.primary.main, 0.12),
//       flexShrink: 0,
//     }}
//   >
//     <Icon />
//   </Box>
// );

// const FloatingBadge = ({ text, sx }) => (
//   <Paper
//     elevation={4}
//     sx={{
//       position: "absolute",
//       display: "flex",
//       alignItems: "center",
//       gap: 1,
//       px: 2,
//       py: 1.2,
//       borderRadius: 3,
//       zIndex: 2,
//       ...sx,
//     }}
//   >
//     <FavoriteBorder color="primary" />
//     <Typography variant="body2" fontWeight={700} sx={{ maxWidth: 110 }}>
//       {text}
//     </Typography>
//   </Paper>
// );

// /* ------------------------------------------------------------------ */
// /*  الصفحة                                                             */
// /* ------------------------------------------------------------------ */
// const Home = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const theme = useTheme();
//   const { language, isRtl, mode, isAuthenticated, userRole } = useAuth();
//   const t = translations[language];
//   const Arrow = isRtl ? ArrowBack : ArrowForward;
//   const Prev = isRtl ? ChevronRight : ChevronLeft;
//   const Next = isRtl ? ChevronLeft : ChevronRight;

//   const isLg = useMediaQuery(theme.breakpoints.up("lg"));
//   const isMd = useMediaQuery(theme.breakpoints.up("md"));
//   const isSm = useMediaQuery(theme.breakpoints.up("sm"));
//   const visibleCount = isLg ? 4 : isMd ? 3 : isSm ? 2 : 1;

//   /* السكرول لو جاي من رابط فيه #section */
//   useEffect(() => {
//     if (!location.hash) return;
//     const el = document.getElementById(location.hash.slice(1));
//     if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
//   }, [location.hash]);

//   /* الدكاترة */
//   const doctors = data.doctors.filter((d) => !d.blocked);
//   const [start, setStart] = useState(0);
//   const count = Math.min(visibleCount, doctors.length);
//   const shownDoctors = Array.from(
//     { length: count },
//     (_, i) => doctors[(start + i) % doctors.length],
//   );
//   const next = () => setStart((s) => (s + 1) % doctors.length);
//   const prev = () => setStart((s) => (s - 1 + doctors.length) % doctors.length);

//   const specialtyName = (id) =>
//     data.specialties.find((s) => s.id === id)?.name[language] || "";
//   const years = (exp) => {
//     const n = parseInt(exp, 10);
//     return Number.isNaN(n) ? exp : `${n} ${language === "ar" ? "سنوات خبرة" : "Years Experience"}`;
//   };

//   /* الحجز */
//   const goBook = (state) => {
//     if (!isAuthenticated) return navigate("/login");
//     if (userRole === "doctor") return navigate("/doctor-dashboard");
//     if (userRole === "admin") return navigate("/admin-dashboard");
//     navigate("/search", { state });
//   };
//   const scrollTo = (id) =>
//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

//   const [form, setForm] = useState({ name: "", phone: "", specialty: "", date: "" });
//   const [errors, setErrors] = useState({});
//   const change = (k) => (e) => {
//     setForm({ ...form, [k]: e.target.value });
//     setErrors({ ...errors, [k]: false });
//   };
//   const submit = () => {
//     const errs = {};
//     ["name", "phone", "specialty", "date"].forEach((k) => {
//       if (!String(form[k]).trim()) errs[k] = true;
//     });
//     setErrors(errs);
//     if (Object.keys(errs).length) return;
//     goBook({ specialtyId: form.specialty, ...form });
//   };

//   const light = mode === "light";
//   const softBlue = alpha(theme.palette.primary.main, light ? 0.06 : 0.12);
//   const cardSx = {
//     borderRadius: 3,
//     border: "1px solid",
//     borderColor: "divider",
//     boxShadow: light ? "0 8px 30px rgba(11,102,228,0.07)" : "none",
//   };
//   const pillBtn = {
//     alignSelf: "flex-start",
//     borderRadius: 50,
//     textTransform: "none",
//     fontWeight: 600,
//     bgcolor: (th) => alpha(th.palette.primary.main, 0.08),
//   };
//   const sectionSx = { scrollMarginTop: HEADER_OFFSET };

//   const featureCards = [
//     { icon: LocalHospital, title: t.clinicTitle, sub: t.clinicSub, text: t.clinicText, btn: t.clinicBtn, onClick: () => scrollTo("services") },
//     { icon: MedicalServices, title: t.servicesCardTitle, sub: t.servicesCardSub, text: t.servicesCardText, btn: t.servicesBtn, onClick: () => scrollTo("services") },
//     { icon: EventAvailable, title: t.apptTitle, sub: t.apptSub, text: t.apptText, btn: t.apptBtn, onClick: () => scrollTo("contact") },
//   ];

//   const trust = [
//     { icon: VerifiedUser, a: t.trust1, b: t.trust1b },
//     { icon: Groups, a: t.trust2, b: t.trust2b },
//     { icon: Favorite, a: t.trust3, b: t.trust3b },
//   ];

//   return (
//     <Box>
//       {/* ================= HERO ================= */}
//       <Box
//         id="home"
//         sx={{
//           ...sectionSx,
//           overflow: "hidden",
//           background: light
//             ? "linear-gradient(135deg,#e6f2ff 0%,#f7fbff 60%,#ffffff 100%)"
//             : "linear-gradient(135deg,#0f2447 0%,#0f172a 70%)",
//         }}
//       >
//         <Container maxWidth="lg">
//           <Box
//             sx={{
//               display: "grid",
//               gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
//               alignItems: "center",
//               gap: 4,
//               py: { xs: 6, md: 8 },
//             }}
//           >
//             <Box>
//               <Typography
//                 variant="overline"
//                 sx={{ color: "primary.main", fontWeight: 700, letterSpacing: 1.5 }}
//               >
//                 {t.eyebrow}
//               </Typography>
//               <Typography
//                 component="h1"
//                 sx={{
//                   fontWeight: 800,
//                   lineHeight: 1.25,
//                   fontSize: { xs: "2rem", md: "2.9rem" },
//                   my: 1.5,
//                 }}
//               >
//                 {t.heroTitle1}
//                 <Box component="span" sx={{ color: "primary.main" }}>
//                   {t.heroTitle2}
//                 </Box>
//               </Typography>
//               <Typography color="text.secondary" sx={{ maxWidth: 460, mb: 3, lineHeight: 1.9 }}>
//                 {t.heroText}
//               </Typography>

//               <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 4 }}>
//                 <Button
//                   variant="contained"
//                   size="large"
//                   startIcon={<CalendarMonth />}
//                   endIcon={<Arrow />}
//                   onClick={() => goBook()}
//                 >
//                   {t.book}
//                 </Button>
//                 <Button
//                   variant="outlined"
//                   size="large"
//                   startIcon={<PlayArrow />}
//                   onClick={() => scrollTo("about")}
//                   sx={{ bgcolor: "background.paper" }}
//                 >
//                   {t.video}
//                 </Button>
//               </Box>

//               <Box sx={{ display: "flex", gap: { xs: 2, md: 4 }, flexWrap: "wrap" }}>
//                 {trust.map(({ icon: Icon, a, b }) => (
//                   <Box key={a} sx={{ display: "flex", gap: 1, alignItems: "center" }}>
//                     <Icon color="primary" />
//                     <Box>
//                       <Typography variant="caption" fontWeight={700} display="block">
//                         {a}
//                       </Typography>
//                       <Typography variant="caption" color="text.secondary">
//                         {b}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 ))}
//               </Box>
//             </Box>

//             {/* صورة الهيرو */}
//             <Box sx={{ position: "relative", height: { xs: 320, md: 440 } }}>
//               <Box
//                 sx={{
//                   position: "absolute",
//                   inset: "4% 4% 0 8%",
//                   bgcolor: (th) => alpha(th.palette.primary.light, 0.3),
//                   borderRadius: "45% 55% 40% 60% / 50% 45% 55% 50%",
//                 }}
//               />
//               <Box
//                 sx={{
//                   position: "absolute",
//                   bottom: "6%",
//                   right: "-2%",
//                   width: 120,
//                   height: 120,
//                   borderRadius: "50%",
//                   bgcolor: (th) => alpha(th.palette.primary.light, 0.35),
//                 }}
//               />
//               <Box
//                 component="img"
//                 src={HERO_IMAGE}
//                 alt="Doctor"
//                 onError={(e) => (e.currentTarget.style.display = "none")}
//                 sx={{
//                   position: "absolute",
//                   inset: "0 10% 0 14%",
//                   width: "76%",
//                   height: "100%",
//                   objectFit: "cover",
//                   borderRadius: "45% 55% 40% 60% / 38% 40% 14% 14%",
//                 }}
//               />
//               <FloatingBadge text={t.badge1} sx={{ top: 24, right: { xs: 0, md: -8 } }} />
//             </Box>
//           </Box>
//         </Container>
//       </Box>

//       {/* ================= ABOUT / FEATURE CARDS ================= */}
//       <Container maxWidth="lg" id="about" sx={{ ...sectionSx, py: { xs: 5, md: 7 } }}>
//         <Box
//           sx={{
//             display: "grid",
//             gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1.15fr 1fr 1fr 1fr" },
//             gap: 2.5,
//           }}
//         >
//           <Box
//             component="img"
//             src={CLINIC_IMAGE}
//             alt="Clinic"
//             onError={(e) => (e.currentTarget.style.visibility = "hidden")}
//             sx={{
//               width: "100%",
//               height: "100%",
//               minHeight: 240,
//               objectFit: "cover",
//               borderRadius: 3,
//               bgcolor: softBlue,
//             }}
//           />
//           {featureCards.map(({ icon, title, sub, text, btn, onClick }) => (
//             <Paper key={title} elevation={0} sx={{ ...cardSx, p: 3, display: "flex", flexDirection: "column", gap: 1.2 }}>
//               <IconCircle icon={icon} />
//               <Typography variant="h6" fontWeight={800}>
//                 {title}
//               </Typography>
//               <Typography variant="body2" fontWeight={700} color="primary">
//                 {sub}
//               </Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, lineHeight: 1.8 }}>
//                 {text}
//               </Typography>
//               <Button size="small" endIcon={<Arrow />} onClick={onClick} sx={pillBtn}>
//                 {btn}
//               </Button>
//             </Paper>
//           ))}
//         </Box>
//       </Container>

//       {/* ================= DOCTORS ================= */}
//       <Container maxWidth="lg" id="doctors" sx={{ ...sectionSx, pb: { xs: 5, md: 7 } }}>
//         <Box
//           sx={{
//             display: "grid",
//             gridTemplateColumns: { xs: "1fr", md: "240px 1fr" },
//             gap: 3,
//             alignItems: "center",
//           }}
//         >
//           <Box>
//             <Typography variant="h4" fontWeight={800} sx={{ lineHeight: 1.3 }}>
//               {t.docsTitle1}
//               <br />
//               <Box component="span" sx={{ color: "primary.main" }}>
//                 {t.docsTitle2}
//               </Box>
//             </Typography>
//             <Typography color="text.secondary" sx={{ my: 2, lineHeight: 1.9 }}>
//               {t.docsText}
//             </Typography>
//             <Box sx={{ display: "flex", gap: 1 }}>
//               <IconButton onClick={prev} sx={{ border: "1px solid", borderColor: "divider" }}>
//                 <Prev />
//               </IconButton>
//               <IconButton onClick={next} sx={{ border: "1px solid", borderColor: "divider" }}>
//                 <Next />
//               </IconButton>
//             </Box>
//           </Box>

//           <Box
//             sx={{
//               display: "grid",
//               gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
//               gap: 2,
//             }}
//           >
//             {shownDoctors.map((d) => (
//               <Paper
//                 key={d.id}
//                 elevation={0}
//                 sx={{ ...cardSx, p: 2.5, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 0.8 }}
//               >
//                 <Avatar
//                   src={d.image}
//                   alt={d.name[language]}
//                   sx={{ width: 104, height: 104, mb: 1, bgcolor: softBlue, border: "4px solid", borderColor: softBlue }}
//                 />
//                 <Typography fontWeight={800} noWrap sx={{ maxWidth: "100%" }}>
//                   {d.name[language]}
//                 </Typography>
//                 <Typography variant="body2" color="primary" fontWeight={600}>
//                   {specialtyName(d.specialtyId)}
//                 </Typography>
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary" }}>
//                   <WorkOutlineOutlined sx={{ fontSize: 16 }} />
//                   <Typography variant="caption">{years(d.experience)}</Typography>
//                 </Box>
//                 <Button
//                   variant="outlined"
//                   size="small"
//                   endIcon={<Arrow />}
//                   onClick={() => navigate(`/doctor/${d.id}`)}
//                   sx={{ mt: 1, width: "100%" }}
//                 >
//                   {t.viewProfile}
//                 </Button>
//               </Paper>
//             ))}
//           </Box>
//         </Box>
//       </Container>

//       {/* ================= SERVICES ================= */}
//       <Container maxWidth="lg" id="services" sx={{ ...sectionSx, pb: { xs: 5, md: 7 } }}>
//         <Box
//           sx={{
//             display: "grid",
//             gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.6fr" },
//             gap: 3,
//           }}
//         >
//           <Box sx={{ position: "relative", minHeight: 300 }}>
//             <Box
//               component="img"
//               src={STAFF_IMAGE}
//               alt="Medical staff"
//               onError={(e) => (e.currentTarget.style.visibility = "hidden")}
//               sx={{
//                 width: "100%",
//                 height: "100%",
//                 objectFit: "cover",
//                 borderRadius: 3,
//                 bgcolor: softBlue,
//                 position: "absolute",
//                 inset: 0,
//               }}
//             />
//             <FloatingBadge text={t.badge2} sx={{ top: 24, right: 16 }} />
//           </Box>

//           <Box sx={{ bgcolor: softBlue, borderRadius: 3, p: { xs: 2.5, md: 4 } }}>
//             <Typography variant="h5" fontWeight={800}>
//               {t.svcTitle1}
//               <Box component="span" sx={{ color: "primary.main" }}>
//                 {t.svcTitle2}
//               </Box>
//             </Typography>
//             <Typography color="text.secondary" sx={{ my: 1.5, lineHeight: 1.9 }}>
//               {t.svcText}
//             </Typography>

//             <Box
//               sx={{
//                 display: "grid",
//                 gridTemplateColumns: { xs: "1fr", sm: "repeat(2,1fr)", lg: "repeat(3,1fr)" },
//                 gap: 2,
//                 mt: 2,
//               }}
//             >
//               {data.specialties.slice(0, 6).map((s) => {
//                 const Icon = specialtyIcons[s.id] || MedicalServices;
//                 return (
//                   <Paper
//                     key={s.id}
//                     elevation={0}
//                     onClick={() => navigate("/search", { state: { specialtyId: s.id } })}
//                     sx={{
//                       ...cardSx,
//                       p: 2,
//                       display: "flex",
//                       alignItems: "center",
//                       gap: 1.5,
//                       cursor: "pointer",
//                       transition: "all .2s",
//                       "&:hover": { borderColor: "primary.main", transform: "translateY(-3px)" },
//                     }}
//                   >
//                     <IconCircle icon={Icon} size={42} />
//                     <Box sx={{ minWidth: 0 }}>
//                       <Typography variant="body2" fontWeight={800} noWrap>
//                         {s.name[language]}
//                       </Typography>
//                       <Typography variant="caption" color="text.secondary" display="block" noWrap>
//                         {specialtyDesc[language][s.id]}
//                       </Typography>
//                     </Box>
//                   </Paper>
//                 );
//               })}
//             </Box>
//           </Box>
//         </Box>
//       </Container>

//       {/* ================= BOOKING ================= */}
//       <Container maxWidth="lg" id="contact" sx={{ ...sectionSx, pb: { xs: 5, md: 8 } }}>
//         <Box
//           sx={{
//             display: "grid",
//             gridTemplateColumns: { xs: "1fr", md: "1fr 1.3fr" },
//             gap: 3,
//             alignItems: "center",
//             p: { xs: 3, md: 4 },
//             borderRadius: 3,
//             color: "#fff",
//             background: "linear-gradient(120deg,#0b66e4 0%,#2f8cf5 60%,#5aa9fb 100%)",
//           }}
//         >
//           <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
//             <Box
//               sx={{
//                 width: 64,
//                 height: 64,
//                 borderRadius: "50%",
//                 bgcolor: "rgba(255,255,255,0.2)",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 flexShrink: 0,
//               }}
//             >
//               <CalendarMonth sx={{ fontSize: 32 }} />
//             </Box>
//             <Box>
//               <Typography variant="h5" fontWeight={800}>
//                 {t.bookTitle}
//               </Typography>
//               <Typography sx={{ opacity: 0.9, mt: 1, lineHeight: 1.8 }}>{t.bookText}</Typography>
//             </Box>
//           </Box>

//           <Paper elevation={6} sx={{ p: 2.5, borderRadius: 3 }}>
//             <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
//               <TextField
//                 size="small"
//                 label={`${t.fullName} *`}
//                 placeholder={t.fullNamePh}
//                 value={form.name}
//                 onChange={change("name")}
//                 error={!!errors.name}
//                 helperText={errors.name ? t.required : ""}
//               />
//               <TextField
//                 size="small"
//                 label={`${t.phone} *`}
//                 placeholder={t.phonePh}
//                 value={form.phone}
//                 onChange={change("phone")}
//                 error={!!errors.phone}
//                 helperText={errors.phone ? t.required : ""}
//               />
//               <TextField
//                 select
//                 size="small"
//                 label={`${t.dept} *`}
//                 value={form.specialty}
//                 onChange={change("specialty")}
//                 error={!!errors.specialty}
//                 helperText={errors.specialty ? t.required : ""}
//               >
//                 {data.specialties.map((s) => (
//                   <MenuItem key={s.id} value={s.id}>
//                     {s.name[language]}
//                   </MenuItem>
//                 ))}
//               </TextField>
//               <TextField
//                 size="small"
//                 type="date"
//                 label={`${t.date} *`}
//                 value={form.date}
//                 onChange={change("date")}
//                 error={!!errors.date}
//                 helperText={errors.date ? t.required : ""}
//                 InputLabelProps={{ shrink: true }}
//               />
//             </Box>
//             <Button
//               fullWidth
//               variant="contained"
//               size="large"
//               startIcon={<CalendarMonth />}
//               onClick={submit}
//               sx={{ mt: 2 }}
//             >
//               {t.book}
//             </Button>
//           </Paper>
//         </Box>
//       </Container>
//     </Box>
//   );
// };

// export default Home;

import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Avatar,
  IconButton,
  TextField,
  MenuItem,
  useMediaQuery,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  ArrowForward,
  ArrowBack,
  ChevronLeft,
  ChevronRight,
  CalendarMonth,
  PlayArrow,
  VerifiedUser,
  Groups,
  Favorite,
  FavoriteBorder,
  LocalHospital,
  MedicalServices,
  EventAvailable,
  WorkOutlineOutlined,
  CleanHands,
  ChildCare,
  Accessibility,
  Psychology,
  Hearing,
  Visibility,
  Medication,
  PregnantWoman,
} from "@mui/icons-material";
import useAuth from "../../hooks/useAuth";
import * as data from "../../utils/data.js";

/* ------------------------------------------------------------------ */
/*  صور الصفحة – غيّريها بصورك الخاصة (أو حطي صور في src/assets)       */
/* ------------------------------------------------------------------ */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900&auto=format&fit=crop&q=70";
const CLINIC_IMAGE =
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=70";
const STAFF_IMAGE =
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=70";

/* أيقونات التخصصات (بدل أسماء الـ Material font اللي في data.js) */
const specialtyIcons = {
  1: Favorite,
  2: CleanHands,
  3: ChildCare,
  4: Accessibility,
  5: Psychology,
  6: Hearing,
  7: Visibility,
  8: Psychology,
  9: Medication,
  10: PregnantWoman,
};

const specialtyDesc = {
  en: {
    1: "Heart Health & Wellness",
    2: "Skin & Hair Care",
    3: "Children's Health",
    4: "Bone & Joint Care",
    5: "Brain & Nerves",
    6: "Ear, Nose & Throat",
    7: "Eye Care & Vision",
    8: "Mental Wellbeing",
    9: "Teeth & Oral Care",
    10: "Women's Health",
  },
  ar: {
    1: "صحة القلب والعافية",
    2: "العناية بالبشرة والشعر",
    3: "صحة الأطفال",
    4: "العظام والمفاصل",
    5: "المخ والأعصاب",
    6: "الأنف والأذن والحنجرة",
    7: "العناية بالعيون",
    8: "الصحة النفسية",
    9: "الأسنان والفم",
    10: "صحة المرأة",
  },
};

const translations = {
  en: {
    eyebrow: "YOUR HEALTH, OUR PRIORITY",
    heroTitle1: "Quality Healthcare for a ",
    heroTitle2: "Healthier Life",
    heroText:
      "We provide comprehensive medical services with compassion, expertise and modern technology to keep you and your family healthy.",
    book: "Book Appointment",
    video: "Watch Our Video",
    trust1: "Trusted Care",
    trust1b: "Since 2010",
    trust2: "Expert Doctors",
    trust2b: "& Specialists",
    trust3: "Modern Facilities",
    trust3b: "& Advanced Technology",
    badge1: "Your Health Matters",
    clinicTitle: "Our Clinic",
    clinicSub: "Modern & Comfortable",
    clinicText:
      "Experience a welcoming environment with state-of-the-art facilities and caring staff.",
    clinicBtn: "Learn More",
    servicesCardTitle: "Our Services",
    servicesCardSub: "Comprehensive Care",
    servicesCardText:
      "From preventive care to specialized treatments, we offer a full range of medical services.",
    servicesBtn: "Explore Services",
    apptTitle: "Easy Appointments",
    apptSub: "Book in Minutes",
    apptText:
      "Schedule your visit online, choose your doctor and get the care you need — quickly and easily.",
    apptBtn: "Book Now",
    docsTitle1: "Meet Our",
    docsTitle2: "Expert Doctors",
    docsText:
      "Our team of experienced and compassionate doctors is here to provide you with the best possible care, every step of the way.",
    viewProfile: "View Profile",
    experience: "Years Experience",
    svcTitle1: "Comprehensive ",
    svcTitle2: "Medical Services",
    svcText:
      "We offer a wide range of healthcare services tailored to your needs — from routine checkups to advanced treatments.",
    badge2: "Better Care, Brighter Tomorrow",
    bookTitle: "Book Your Appointment",
    bookText:
      "Take the first step towards better health. Schedule your appointment today and let us care for you.",
    fullName: "Full Name",
    fullNamePh: "Enter your name",
    phone: "Phone Number",
    phonePh: "Enter your phone",
    dept: "Select Department",
    deptPh: "Choose department",
    date: "Preferred Date",
    required: "Required",
  },
  ar: {
    eyebrow: "صحتك أولويتنا",
    heroTitle1: "رعاية صحية متميزة من أجل ",
    heroTitle2: "حياة أكثر صحة",
    heroText:
      "نقدم خدمات طبية متكاملة بالرحمة والخبرة وأحدث التقنيات لنحافظ على صحتك وصحة عائلتك.",
    book: "احجز موعد",
    video: "شاهد الفيديو",
    trust1: "رعاية موثوقة",
    trust1b: "منذ 2010",
    trust2: "أطباء خبراء",
    trust2b: "وأخصائيون",
    trust3: "مرافق حديثة",
    trust3b: "وتقنيات متقدمة",
    badge1: "صحتك تهمنا",
    clinicTitle: "عيادتنا",
    clinicSub: "حديثة ومريحة",
    clinicText:
      "اختبر بيئة مرحّبة بأحدث التجهيزات وفريق يهتم بك.",
    clinicBtn: "اعرف المزيد",
    servicesCardTitle: "خدماتنا",
    servicesCardSub: "رعاية شاملة",
    servicesCardText:
      "من الرعاية الوقائية إلى العلاجات المتخصصة، نقدم مجموعة كاملة من الخدمات الطبية.",
    servicesBtn: "استكشف الخدمات",
    apptTitle: "حجز سهل",
    apptSub: "احجز في دقائق",
    apptText:
      "حدد موعد زيارتك أونلاين، اختر طبيبك واحصل على الرعاية التي تحتاجها بسرعة وسهولة.",
    apptBtn: "احجز الآن",
    docsTitle1: "تعرف على",
    docsTitle2: "أطبائنا الخبراء",
    docsText:
      "فريقنا من الأطباء ذوي الخبرة والإنسانية هنا ليقدم لك أفضل رعاية ممكنة في كل خطوة.",
    viewProfile: "عرض الملف",
    experience: "سنوات خبرة",
    svcTitle1: "خدمات ",
    svcTitle2: "طبية متكاملة",
    svcText:
      "نقدم مجموعة واسعة من الخدمات الصحية المصممة لاحتياجاتك — من الفحوصات الدورية إلى العلاجات المتقدمة.",
    badge2: "رعاية أفضل، غد أجمل",
    bookTitle: "احجز موعدك",
    bookText:
      "ابدأ أول خطوة نحو صحة أفضل. احجز موعدك اليوم ودعنا نعتني بك.",
    fullName: "الاسم بالكامل",
    fullNamePh: "اكتب اسمك",
    phone: "رقم الهاتف",
    phonePh: "اكتب رقم هاتفك",
    dept: "اختر القسم",
    deptPh: "اختر القسم",
    date: "التاريخ المفضل",
    required: "مطلوب",
  },
};

const HEADER_OFFSET = 88;

/* ------------------------------------------------------------------ */
/*  مكونات صغيرة                                                       */
/* ------------------------------------------------------------------ */
const IconCircle = ({ icon: Icon, size = 48 }) => (
  <Box
    sx={{
      width: size,
      height: size,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "primary.main",
      bgcolor: (th) => alpha(th.palette.primary.main, 0.12),
      flexShrink: 0,
    }}
  >
    <Icon />
  </Box>
);

const FloatingBadge = ({ text, sx }) => (
  <Paper
    elevation={4}
    sx={{
      position: "absolute",
      display: "flex",
      alignItems: "center",
      gap: 1,
      px: 2,
      py: 1.2,
      borderRadius: 3,
      zIndex: 2,
      ...sx,
    }}
  >
    <FavoriteBorder color="primary" />
    <Typography variant="body2" fontWeight={700} sx={{ maxWidth: 110 }}>
      {text}
    </Typography>
  </Paper>
);

/* ------------------------------------------------------------------ */
/*  الصفحة                                                             */
/* ------------------------------------------------------------------ */
const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const { language, isRtl, mode, isAuthenticated, userRole } = useAuth();
  const t = translations[language];
  const Arrow = isRtl ? ArrowBack : ArrowForward;
  const Prev = isRtl ? ChevronRight : ChevronLeft;
  const Next = isRtl ? ChevronLeft : ChevronRight;

  const isLg = useMediaQuery(theme.breakpoints.up("lg"));
  const isMd = useMediaQuery(theme.breakpoints.up("md"));
  const isSm = useMediaQuery(theme.breakpoints.up("sm"));
  const visibleCount = isLg ? 4 : isMd ? 3 : isSm ? 2 : 1;

  /* السكرول لو جاي من رابط فيه #section */
  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
  }, [location.hash]);

  /* الدكاترة */
  const doctors = data.doctors.filter((d) => !d.blocked);
  const [start, setStart] = useState(0);
  const count = Math.min(visibleCount, doctors.length);
  const shownDoctors = Array.from(
    { length: count },
    (_, i) => doctors[(start + i) % doctors.length],
  );
  const next = () => setStart((s) => (s + 1) % doctors.length);
  const prev = () => setStart((s) => (s - 1 + doctors.length) % doctors.length);

  const specialtyName = (id) =>
    data.specialties.find((s) => s.id === id)?.name[language] || "";
  const years = (exp) => {
    const n = parseInt(exp, 10);
    return Number.isNaN(n) ? exp : `${n} ${language === "ar" ? "سنوات خبرة" : "Years Experience"}`;
  };

  /* الحجز */
  const goBook = (state) => {
    if (!isAuthenticated) return navigate("/login");
    if (userRole === "doctor") return navigate("/doctor-dashboard");
    if (userRole === "admin") return navigate("/admin-dashboard");
    navigate("/search", { state });
  };
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const [form, setForm] = useState({ name: "", phone: "", specialty: "", date: "" });
  const [errors, setErrors] = useState({});
  const change = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: false });
  };
  const submit = () => {
    const errs = {};
    ["name", "phone", "specialty", "date"].forEach((k) => {
      if (!String(form[k]).trim()) errs[k] = true;
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;
    goBook({ specialtyId: form.specialty, ...form });
  };

  const light = mode === "light";
  const softBlue = alpha(theme.palette.primary.main, light ? 0.06 : 0.12);
  const cardSx = {
    borderRadius: 3,
    border: "1px solid",
    borderColor: "divider",
    boxShadow: light ? "0 8px 30px rgba(11,102,228,0.07)" : "none",
  };
  const pillBtn = {
    alignSelf: "flex-start",
    borderRadius: 50,
    textTransform: "none",
    fontWeight: 600,
    bgcolor: (th) => alpha(th.palette.primary.main, 0.08),
  };
  const sectionSx = { scrollMarginTop: HEADER_OFFSET };

  const featureCards = [
    { icon: LocalHospital, title: t.clinicTitle, sub: t.clinicSub, text: t.clinicText, btn: t.clinicBtn, onClick: () => scrollTo("services") },
    { icon: MedicalServices, title: t.servicesCardTitle, sub: t.servicesCardSub, text: t.servicesCardText, btn: t.servicesBtn, onClick: () => scrollTo("services") },
    { icon: EventAvailable, title: t.apptTitle, sub: t.apptSub, text: t.apptText, btn: t.apptBtn, onClick: () => scrollTo("contact") },
  ];

  const trust = [
    { icon: VerifiedUser, a: t.trust1, b: t.trust1b },
    { icon: Groups, a: t.trust2, b: t.trust2b },
    { icon: Favorite, a: t.trust3, b: t.trust3b },
  ];

  return (
    <Box>
      {/* ================= HERO ================= */}
      <Box
        id="home"
        sx={{
          ...sectionSx,
          overflow: "hidden",
          background: light
            ? "linear-gradient(135deg,#e6f2ff 0%,#f7fbff 60%,#ffffff 100%)"
            : "linear-gradient(135deg,#0f2447 0%,#0f172a 70%)",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
              alignItems: "center",
              gap: 4,
              py: { xs: 6, md: 8 },
            }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{ color: "primary.main", fontWeight: 700, letterSpacing: 1.5 }}
              >
                {t.eyebrow}
              </Typography>
              <Typography
                component="h1"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.25,
                  fontSize: { xs: "2rem", md: "2.9rem" },
                  my: 1.5,
                }}
              >
                {t.heroTitle1}
                <Box component="span" sx={{ color: "primary.main" }}>
                  {t.heroTitle2}
                </Box>
              </Typography>
              <Typography color="text.secondary" sx={{ maxWidth: 460, mb: 3, lineHeight: 1.9 }}>
                {t.heroText}
              </Typography>

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 4 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<CalendarMonth />}
                  endIcon={<Arrow />}
                  onClick={() => goBook()}
                >
                  {t.book}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<PlayArrow />}
                  onClick={() => scrollTo("about")}
                  sx={{ bgcolor: "background.paper" }}
                >
                  {t.video}
                </Button>
              </Box>

              <Box sx={{ display: "flex", gap: { xs: 2, md: 4 }, flexWrap: "wrap" }}>
                {trust.map(({ icon: Icon, a, b }) => (
                  <Box key={a} sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                    <Icon color="primary" />
                    <Box>
                      <Typography variant="caption" fontWeight={700} display="block">
                        {a}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {b}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* صورة الهيرو */}
            <Box sx={{ position: "relative", height: { xs: 320, md: 440 } }}>
              <Box
                sx={{
                  position: "absolute",
                  inset: "4% 4% 0 8%",
                  bgcolor: (th) => alpha(th.palette.primary.light, 0.3),
                  borderRadius: "45% 55% 40% 60% / 50% 45% 55% 50%",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: "6%",
                  right: "-2%",
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  bgcolor: (th) => alpha(th.palette.primary.light, 0.35),
                }}
              />
              <Box
                component="img"
                src={HERO_IMAGE}
                alt="Doctor"
                onError={(e) => (e.currentTarget.style.display = "none")}
                sx={{
                  position: "absolute",
                  inset: "0 10% 0 14%",
                  width: "76%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "45% 55% 40% 60% / 38% 40% 14% 14%",
                }}
              />
              <FloatingBadge text={t.badge1} sx={{ top: 24, right: { xs: 0, md: -8 } }} />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ================= ABOUT / FEATURE CARDS ================= */}
      <Container maxWidth="lg" id="about" sx={{ ...sectionSx, py: { xs: 5, md: 7 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1.15fr 1fr 1fr 1fr" },
            gap: 2.5,
          }}
        >
          <Box
            component="img"
            src={CLINIC_IMAGE}
            alt="Clinic"
            onError={(e) => (e.currentTarget.style.visibility = "hidden")}
            sx={{
              width: "100%",
              height: "100%",
              minHeight: 240,
              objectFit: "cover",
              borderRadius: 3,
              bgcolor: softBlue,
            }}
          />
          {featureCards.map(({ icon, title, sub, text, btn, onClick }) => (
            <Paper key={title} elevation={0} sx={{ ...cardSx, p: 3, display: "flex", flexDirection: "column", gap: 1.2 }}>
              <IconCircle icon={icon} />
              <Typography variant="h6" fontWeight={800}>
                {title}
              </Typography>
              <Typography variant="body2" fontWeight={700} color="primary">
                {sub}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, lineHeight: 1.8 }}>
                {text}
              </Typography>
              <Button size="small" endIcon={<Arrow />} onClick={onClick} sx={pillBtn}>
                {btn}
              </Button>
            </Paper>
          ))}
        </Box>
      </Container>

      {/* ================= DOCTORS ================= */}
      <Container maxWidth="lg" id="doctors" sx={{ ...sectionSx, pb: { xs: 5, md: 7 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "240px 1fr" },
            gap: 3,
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="h4" fontWeight={800} sx={{ lineHeight: 1.3 }}>
              {t.docsTitle1}
              <br />
              <Box component="span" sx={{ color: "primary.main" }}>
                {t.docsTitle2}
              </Box>
            </Typography>
            <Typography color="text.secondary" sx={{ my: 2, lineHeight: 1.9 }}>
              {t.docsText}
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton onClick={prev} sx={{ border: "1px solid", borderColor: "divider" }}>
                <Prev />
              </IconButton>
              <IconButton onClick={next} sx={{ border: "1px solid", borderColor: "divider" }}>
                <Next />
              </IconButton>
            </Box>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
              gap: 2,
            }}
          >
            {shownDoctors.map((d) => (
              <Paper
                key={d.id}
                elevation={0}
                sx={{ ...cardSx, p: 2.5, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 0.8 }}
              >
                <Avatar
                  src={d.image}
                  alt={d.name[language]}
                  sx={{ width: 104, height: 104, mb: 1, bgcolor: softBlue, border: "4px solid", borderColor: softBlue }}
                />
                <Typography fontWeight={800} noWrap sx={{ maxWidth: "100%" }}>
                  {d.name[language]}
                </Typography>
                <Typography variant="body2" color="primary" fontWeight={600}>
                  {specialtyName(d.specialtyId)}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary" }}>
                  <WorkOutlineOutlined sx={{ fontSize: 16 }} />
                  <Typography variant="caption">{years(d.experience)}</Typography>
                </Box>
                <Button
                  variant="outlined"
                  size="small"
                  endIcon={<Arrow />}
                  onClick={() => navigate(`/doctor/${d.id}`)}
                  sx={{ mt: 1, width: "100%" }}
                >
                  {t.viewProfile}
                </Button>
              </Paper>
            ))}
          </Box>
        </Box>
      </Container>

      {/* ================= SERVICES ================= */}
      <Container maxWidth="lg" id="services" sx={{ ...sectionSx, pb: { xs: 5, md: 7 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.6fr" },
            gap: 3,
          }}
        >
          <Box sx={{ position: "relative", minHeight: 300 }}>
            <Box
              component="img"
              src={STAFF_IMAGE}
              alt="Medical staff"
              onError={(e) => (e.currentTarget.style.visibility = "hidden")}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: 3,
                bgcolor: softBlue,
                position: "absolute",
                inset: 0,
              }}
            />
            <FloatingBadge text={t.badge2} sx={{ top: 24, right: 16 }} />
          </Box>

          <Box sx={{ bgcolor: softBlue, borderRadius: 3, p: { xs: 2.5, md: 4 } }}>
            <Typography variant="h5" fontWeight={800}>
              {t.svcTitle1}
              <Box component="span" sx={{ color: "primary.main" }}>
                {t.svcTitle2}
              </Box>
            </Typography>
            <Typography color="text.secondary" sx={{ my: 1.5, lineHeight: 1.9 }}>
              {t.svcText}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2,1fr)", lg: "repeat(3,1fr)" },
                gap: 2,
                mt: 2,
              }}
            >
              {data.specialties.slice(0, 6).map((s) => {
                const Icon = specialtyIcons[s.id] || MedicalServices;
                return (
                  <Paper
                    key={s.id}
                    elevation={0}
                    onClick={() => navigate("/search", { state: { specialtyId: s.id } })}
                    sx={{
                      ...cardSx,
                      p: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      cursor: "pointer",
                      transition: "all .2s",
                      "&:hover": { borderColor: "primary.main", transform: "translateY(-3px)" },
                    }}
                  >
                    <IconCircle icon={Icon} size={42} />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" fontWeight={800} noWrap>
                        {s.name[language]}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" display="block" noWrap>
                        {specialtyDesc[language][s.id]}
                      </Typography>
                    </Box>
                  </Paper>
                );
              })}
            </Box>
          </Box>
        </Box>
      </Container>

      {/* ================= BOOKING ================= */}
      <Container maxWidth="lg" id="contact" sx={{ ...sectionSx, pb: { xs: 5, md: 8 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1.3fr" },
            gap: 3,
            alignItems: "center",
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            color: "#fff",
            background: "linear-gradient(120deg,#0b66e4 0%,#2f8cf5 60%,#5aa9fb 100%)",
          }}
        >
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                bgcolor: "rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <CalendarMonth sx={{ fontSize: 32 }} />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={800}>
                {t.bookTitle}
              </Typography>
              <Typography sx={{ opacity: 0.9, mt: 1, lineHeight: 1.8 }}>{t.bookText}</Typography>
            </Box>
          </Box>

          <Paper elevation={6} sx={{ p: 2.5, borderRadius: 3 }}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
              <TextField
                size="small"
                label={`${t.fullName} *`}
                placeholder={t.fullNamePh}
                value={form.name}
                onChange={change("name")}
                error={!!errors.name}
                helperText={errors.name ? t.required : ""}
              />
              <TextField
                size="small"
                label={`${t.phone} *`}
                placeholder={t.phonePh}
                value={form.phone}
                onChange={change("phone")}
                error={!!errors.phone}
                helperText={errors.phone ? t.required : ""}
              />
              <TextField
                select
                size="small"
                label={`${t.dept} *`}
                value={form.specialty}
                onChange={change("specialty")}
                error={!!errors.specialty}
                helperText={errors.specialty ? t.required : ""}
              >
                {data.specialties.map((s) => (
                  <MenuItem key={s.id} value={s.id}>
                    {s.name[language]}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                size="small"
                type="date"
                label={`${t.date} *`}
                value={form.date}
                onChange={change("date")}
                error={!!errors.date}
                helperText={errors.date ? t.required : ""}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={<CalendarMonth />}
              onClick={submit}
              sx={{ mt: 2 }}
            >
              {t.book}
            </Button>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;

