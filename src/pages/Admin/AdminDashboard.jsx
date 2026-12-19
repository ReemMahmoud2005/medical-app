import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { doctors, patients, admins, specialties, appointments } from "../../utils/data.js";
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  Button,
  Chip,
  Box,
  CircularProgress,
  Alert,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  Divider,
  Tabs,
  Tab,
  IconButton,
  Tooltip,
  InputBase,
  Badge,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from "@mui/material";
import { alpha } from "@mui/material/styles";

import BlockIcon from "@mui/icons-material/Block";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import PeopleIcon from "@mui/icons-material/PeopleAltOutlined";
import HospitalIcon from "@mui/icons-material/LocalHospitalOutlined";
import PatientIcon from "@mui/icons-material/AccessibleOutlined";
import AdminIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import EventNoteIcon from "@mui/icons-material/EventNote";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DashboardIcon from "@mui/icons-material/DashboardRounded";
import EditNoteIcon from "@mui/icons-material/EditNoteRounded";
import DashboardShell, { Panel, StatCard } from "../../components/Dashboard/DashboardShell";
import MonthCalendar from "../../components/Dashboard/MonthCalendar";
import { isScheduled, focusDate } from "../../utils/appointmentHelpers";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { language, user } = useAuth();

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [currentTab, setCurrentTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [selectedUserDetails, setSelectedUserDetails] = useState(null);

  const t = {
    en: {
      title: "ROOT ADMINISTRATOR",
      subtitle: "Superuser Command Console",
      description:
        "Control Tower & Administration - Full systemic authority over platform identities, authentications, and credentials.",
      welcomePrefix: "Welcome Practitioner,",
      statTotal: "Total Directory Size",
      statDoctors: "Medical Practitioners",
      statPatients: "Registered Patients",
      statAdmins: "System Administrators",
      colName: "User Identity",
      colEmail: "Electronic Mail",
      colRole: "Privilege Level",
      colStatus: "Access Status",
      colActions: "Administrative Actions",
      roleAdmin: "Admin",
      roleDoctor: "Doctor",
      rolePatient: "Patient",
      btnBlock: "Block",
      btnActivate: "Activate",
      searchPlaceholder: "Search",
      profileTitle: "User Profile",
      experience: "Experience",
      phone: "Phone",
      blocked: "Blocked",
      active: "Active",
      all: "ALL ACCOUNTS",
      doctorsTab: "MEDICAL PRACTITIONERS",
      patientsTab: "REGISTERED PATIENTS",
      adminsTab: "SYSTEM ADMINISTRATORS",
      successActivate: "User activated successfully",
      successBlock: "User blocked successfully",
      errorAction: "An error occurred. Please try again.",
      systemProtected: "System Protected",
      viewDoctor: "View Doctor Dashboard",
      viewPatient: "View Patient Dashboard",
      specialties: "Specialties",
      upcomingAppointments: "Upcoming Appointments",
      noAppointments: "No upcoming appointments",
      viewDetails: "View Details",
    },
    ar: {
      title: "المشرف العام",
      subtitle: "وحدة تحكم المشرف",
      description:
        "برج التحكم والإدارة - صلاحية كاملة على هويات المنصة والمصادقات والبيانات الاعتمادية.",
      welcomePrefix: "مرحباً أيها الممارس،",
      statTotal: "إجمالي الدليل",
      statDoctors: "الممارسين الطبيين",
      statPatients: "المرضى المسجلين",
      statAdmins: "مدراء النظام",
      colName: "هوية المستخدم",
      colEmail: "البريد الإلكتروني",
      colRole: "مستوى الصلاحية",
      colStatus: "حالة الوصول",
      colActions: "إجراءات إدارية",
      roleAdmin: "مسؤول",
      roleDoctor: "طبيب",
      rolePatient: "مريض",
      btnBlock: "تعطيل",
      btnActivate: "تفعيل",
      searchPlaceholder: "بحث",
      profileTitle: "الملف الشخصي",
      experience: "الخبرة",
      phone: "الهاتف",
      blocked: "محظور",
      active: "نشط",
      all: "جميع الحسابات",
      doctorsTab: "الممارسين الطبيين",
      patientsTab: "المرضى المسجلين",
      adminsTab: "مدراء النظام",
      successActivate: "تم تفعيل المستخدم بنجاح",
      successBlock: "تم تعطيل المستخدم بنجاح",
      errorAction: "حدث خطأ. يرجى المحاولة مرة أخرى.",
      systemProtected: "محمي من النظام",
      viewDoctor: "عرض لوحة تحكم الطبيب",
      viewPatient: "عرض لوحة تحكم المريض",
      specialties: "التخصصات",
      upcomingAppointments: "المواعيد القادمة",
      noAppointments: "لا توجد مواعيد قادمة",
      viewDetails: "عرض التفاصيل",
    },
  }[language];

  const getDoctorSpecialties = (doctor) => {
    const specs = [];
    if (doctor.specialtyId) {
      const found = specialties.find((s) => s.id === doctor.specialtyId);
      if (found) specs.push(found);
    }
    if (doctor.specialtyIds && Array.isArray(doctor.specialtyIds)) {
      doctor.specialtyIds.forEach((id) => {
        const found = specialties.find((s) => s.id === id);
        if (found && !specs.find((s) => s.id === found.id)) {
          specs.push(found);
        }
      });
    }
    return specs;
  };

  const getSpecialtyName = (spec) => {
    if (!spec) return "";
    return language === "ar" ? spec.name?.ar : spec.name?.en;
  };

  const getPatientUpcomingAppointments = (patientId) => {
    return appointments
      .filter((a) => a.patientId === patientId && isScheduled(a))
      .slice(0, 3);
  };

  const getDoctorName = (docId) => {
    const doc = doctors.find((d) => d.id === docId);
    if (!doc) return `Dr. #${docId}`;
    return typeof doc.name === "object"
      ? language === "ar"
        ? doc.name.ar
        : doc.name.en
      : doc.name;
  };

  useEffect(() => {
    const loadUsers = () => {
      try {
        setLoading(true);

        const allUsers = [
          ...doctors.map((d) => ({ ...d, role: "doctor" })),
          ...patients.map((p) => ({ ...p, role: "patient" })),
          ...admins.map((a) => ({ ...a, role: "admin" })),
        ];

        setUsers(allUsers);
        setFilteredUsers(allUsers);

        if (user?.email) {
          const adminUser = admins.find((a) => a.email === user.email);
          if (adminUser) {
            setCurrentAdmin(adminUser);
          } else {
            setCurrentAdmin(admins[0]);
          }
        } else {
          setCurrentAdmin(admins[0]);
        }

        setError(null);
      } catch (err) {
        setError(t.errorAction);
        console.error("Error loading users:", err);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [t.errorAction, user?.email]);

  useEffect(() => {
    let result = users;

    const roles = ["all", "doctor", "patient", "admin"];
    if (currentTab !== 0) {
      result = result.filter((u) => u.role === roles[currentTab]);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter((u) => {
        let userName;
        if (typeof u.name === "string") {
          userName = u.name;
        } else if (u.name && typeof u.name === "object") {
          userName = u.name.en || u.name.ar || "";
        } else {
          userName = "";
        }

        const email = u.email || "";
        return (
          userName.toLowerCase().includes(term) ||
          email.toLowerCase().includes(term)
        );
      });
    }

    setFilteredUsers(result);
  }, [users, currentTab, searchTerm]);

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
    setSearchTerm("");
  };

  const toggleUserStatus = async (id) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));

      const updatedUsers = users.map((u) =>
        u.id === id ? { ...u, blocked: !u.blocked } : u,
      );

      setUsers(updatedUsers);

      const userUpdated = updatedUsers.find((u) => u.id === id);
      setSuccessMessage(
        userUpdated.blocked ? t.successBlock : t.successActivate,
      );

      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      setError(t.errorAction);
      setTimeout(() => setError(null), 3000);
      console.error("Error toggling user status:", err);
    }
  };

  const stats = useMemo(
    () => ({
      total: users.length,
      doctors: users.filter((u) => u.role === "doctor").length,
      patients: users.filter((u) => u.role === "patient").length,
      admins: users.filter((u) => u.role === "admin").length,
      blocked: users.filter((u) => u.blocked).length,
      active: users.filter((u) => !u.blocked).length,
    }),
    [users],
  );

  const tabCounts = useMemo(
    () => ({
      all: users.length,
      doctor: users.filter((u) => u.role === "doctor").length,
      patient: users.filter((u) => u.role === "patient").length,
      admin: users.filter((u) => u.role === "admin").length,
    }),
    [users],
  );

  const getUserName = (user) => {
    if (!user || !user.name) return "";
    if (typeof user.name === "string") return user.name;
    if (typeof user.name === "object") {
      return user.name.en || user.name.ar || "";
    }
    return "";
  };

  const handleViewUserDetails = (user) => {
    setSelectedUserDetails(user);
    setSelectedUser(user);
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  const isRtl = language === "ar";
  const adminName = currentAdmin?.name || "Admin";

  const navItems = [
    { key: 0, label: t.all, icon: <DashboardIcon />, onClick: () => handleTabChange(null, 0) },
    { key: 1, label: t.doctorsTab, icon: <HospitalIcon />, onClick: () => handleTabChange(null, 1) },
    { key: 2, label: t.patientsTab, icon: <PatientIcon />, onClick: () => handleTabChange(null, 2) },
    { key: 3, label: t.adminsTab, icon: <AdminIcon />, onClick: () => handleTabChange(null, 3) },
    { key: "edit", label: isRtl ? "تعديل الملف" : "Edit profile", icon: <EditNoteIcon />, onClick: () => navigate("/admin-profile-edit") },
  ];

  const th = { color: "text.secondary", fontSize: "0.72rem", borderBottom: "none" };

  return (
    <DashboardShell variant="dark" items={navItems} activeKey={currentTab}>
      {/* ---------- شريط البحث + الأدمن ---------- */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 2,
            py: 0.6,
            flexGrow: 1,
            maxWidth: 440,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
          }}
        >
          <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} />
          <InputBase
            fullWidth
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ fontSize: "0.9rem" }}
          />
          {searchTerm && (
            <IconButton size="small" onClick={() => setSearchTerm("")}>
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar src={currentAdmin?.image} sx={{ width: 42, height: 42, bgcolor: "#30343f" }}>
            {adminName.charAt(0)}
          </Avatar>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography variant="body2" fontWeight={800} sx={{ lineHeight: 1.2 }}>
              {adminName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {t.roleAdmin}
            </Typography>
          </Box>
        </Box>
      </Box>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage(null)}>
          {successMessage}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* ---------- كارت الأدمن + التقويم ---------- */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.7fr 1fr" }, gap: 2.5, mb: 2.5 }}>
        <Panel sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2.5 }}>
          <Box
            sx={{
              width: { xs: "100%", sm: 200 },
              height: { xs: 160, sm: 200 },
              borderRadius: 3,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "4rem",
              fontWeight: 800,
              background: "linear-gradient(135deg,#30343f,#4b5263)",
            }}
          >
            {currentAdmin?.image ? (
              <Box component="img" src={currentAdmin.image} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 3 }} />
            ) : (
              adminName.charAt(0)
            )}
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="caption" color="primary" fontWeight={700}>
              {t.welcomePrefix}
            </Typography>
            <Typography variant="h5" fontWeight={800}>
              {adminName}
            </Typography>
            <Typography color="text.secondary" variant="body2">
              {t.subtitle}
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", my: 1.5 }}>
              {[
                { label: t.title, color: "#0ea5e9" },
                { label: `${stats.active} ${t.active}`, color: "#10b981" },
                { label: `${stats.blocked} ${t.blocked}`, color: "#f97316" },
              ].map((c) => (
                <Chip key={c.label} size="small" label={c.label} sx={{ fontWeight: 700, color: c.color, bgcolor: alpha(c.color, 0.12) }} />
              ))}
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9 }}>
              {t.description}
            </Typography>
          </Box>
        </Panel>

        <Panel>
          <MonthCalendar
            variant="dark"
            markedDates={appointments.filter(isScheduled).map((a) => a.date)}
            initialDate={focusDate(appointments)}
          />
        </Panel>
      </Box>

      {/* ---------- الإحصائيات (بتفتح التابات) ---------- */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2, mb: 2.5 }}>
        <StatCard icon={<PeopleIcon />} label={t.statTotal} value={stats.total} active={currentTab === 0} onClick={() => handleTabChange(null, 0)} />
        <StatCard icon={<HospitalIcon />} label={t.statDoctors} value={stats.doctors} active={currentTab === 1} onClick={() => handleTabChange(null, 1)} />
        <StatCard icon={<PatientIcon />} label={t.statPatients} value={stats.patients} active={currentTab === 2} onClick={() => handleTabChange(null, 2)} />
        <StatCard icon={<AdminIcon />} label={t.statAdmins} value={stats.admins} active={currentTab === 3} onClick={() => handleTabChange(null, 3)} />
      </Box>

      {/* ---------- جدول المستخدمين ---------- */}
      <Panel sx={{ overflowX: "auto" }}>
        <Tabs
          value={currentTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ mb: 1, "& .MuiTab-root": { fontWeight: 700, fontSize: "0.78rem" } }}
        >
          <Tab label={`${t.all} (${tabCounts.all})`} />
          <Tab label={`${t.doctorsTab} (${tabCounts.doctor})`} />
          <Tab label={`${t.patientsTab} (${tabCounts.patient})`} />
          <Tab label={`${t.adminsTab} (${tabCounts.admin})`} />
        </Tabs>

        {filteredUsers.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 6 }}>
            <Typography color="text.secondary">
              {searchTerm ? "No users match your search" : "No users in this category"}
            </Typography>
          </Box>
        ) : (
          <Table size="small" sx={{ minWidth: 640 }}>
            <TableHead>
              <TableRow>
                <TableCell sx={th}>{t.colName}</TableCell>
                <TableCell sx={th}>{t.colEmail}</TableCell>
                <TableCell sx={th}>{t.colRole}</TableCell>
                <TableCell sx={th}>{t.colStatus}</TableCell>
                <TableCell sx={th} align="center">{t.colActions}</TableCell>
                <TableCell sx={th} align="center">{t.viewDetails}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map((u) => (
                <TableRow key={`${u.role}-${u.id}`} hover sx={{ "&:last-child td": { border: 0 } }}>
                  <TableCell onClick={() => handleViewUserDetails(u)} sx={{ cursor: "pointer" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Badge color={u.blocked ? "error" : "success"} variant="dot" anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                        <Avatar src={u.image || ""} alt={getUserName(u)} sx={{ width: 34, height: 34 }}>
                          {getUserName(u).charAt(0) || "U"}
                        </Avatar>
                      </Badge>
                      <Typography variant="body2" fontWeight={700}>
                        {getUserName(u)}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>{u.email}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={u.role === "doctor" ? t.roleDoctor : u.role === "patient" ? t.rolePatient : t.roleAdmin}
                      color={u.role === "doctor" ? "success" : u.role === "patient" ? "warning" : "info"}
                      variant="outlined"
                      sx={{ fontWeight: 700 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={u.blocked ? t.blocked : t.active}
                      color={u.blocked ? "error" : "success"}
                      icon={u.blocked ? <BlockIcon /> : <CheckCircleOutlineIcon />}
                    />
                  </TableCell>
                  <TableCell align="center">
                    {u.role !== "admin" ? (
                      <Tooltip title={u.blocked ? t.btnActivate : t.btnBlock}>
                        <Button
                          variant="contained"
                          color={u.blocked ? "success" : "error"}
                          size="small"
                          onClick={() => toggleUserStatus(u.id)}
                          sx={{ minWidth: 80, fontSize: "0.7rem" }}
                        >
                          {u.blocked ? t.btnActivate : t.btnBlock}
                        </Button>
                      </Tooltip>
                    ) : (
                      <Chip size="small" label={t.systemProtected} color="info" sx={{ opacity: 0.8, fontStyle: "italic" }} />
                    )}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="outlined"
                      color="inherit"
                      size="small"
                      disabled={u.role === "admin"}
                      onClick={() => {
                        if (u.role === "doctor") navigate(`/doctor/${u.id}`);
                        else if (u.role === "patient") navigate(`/patient/${u.id}`);
                      }}
                      sx={{ minWidth: 70, fontSize: "0.7rem", borderColor: "divider" }}
                    >
                      {u.role === "admin" ? "-" : "View"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {filteredUsers.length} of {users.length} users
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Chip label={`🟢 ${stats.active} ${t.active}`} color="success" size="small" variant="outlined" />
            <Chip label={`🔴 ${stats.blocked} ${t.blocked}`} color="error" size="small" variant="outlined" />
          </Box>
        </Box>
      </Panel>

      <Dialog
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4 } }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {t.profileTitle}
          <IconButton onClick={() => setSelectedUser(null)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ py: 4 }}>
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Avatar
              src={selectedUser?.image}
              sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
            >
              {getUserName(selectedUser).charAt(0) || "U"}
            </Avatar>
            <Typography variant="h5" fontWeight="bold">
              {getUserName(selectedUser)}
            </Typography>
            <Typography color="text.secondary" gutterBottom>
              {selectedUser?.email}
            </Typography>
            <Chip
              label={
                selectedUser?.role === "doctor"
                  ? t.roleDoctor
                  : selectedUser?.role === "patient"
                    ? t.rolePatient
                    : t.roleAdmin
              }
              color={
                selectedUser?.role === "doctor"
                  ? "success"
                  : selectedUser?.role === "patient"
                    ? "warning"
                    : "info"
              }
              size="small"
              sx={{ fontWeight: 600, mt: 1 }}
            />
          </Box>

          <Divider sx={{ my: 2 }} />

          {selectedUser?.role === "doctor" && (
            <>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                  <MedicalServicesIcon sx={{ mr: 1, fontSize: 18 }} />
                  {t.specialties}
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {getDoctorSpecialties(selectedUser).map((spec, idx) => (
                    <Chip
                      key={idx}
                      label={getSpecialtyName(spec)}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                  {getDoctorSpecialties(selectedUser).length === 0 && (
                    <Typography variant="body2" color="text.secondary">
                      {language === "ar" ? "لا توجد تخصصات" : "No specialties"}
                    </Typography>
                  )}
                </Box>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", px: 2, mb: 1 }}>
                <Typography color="text.secondary">{t.experience}:</Typography>
                <Typography fontWeight={600}>{selectedUser.experience || "N/A"}</Typography>
              </Box>
              <Button
                fullWidth
                variant="contained"
                startIcon={<ArrowForwardIcon />}
                onClick={() => {
                  setSelectedUser(null);
                  navigate(`/doctor/${selectedUser.id}`);
                }}
                sx={{ mt: 2, fontWeight: 700, borderRadius: 2 }}
              >
                {t.viewDoctor}
              </Button>
            </>
          )}

          {selectedUser?.role === "patient" && (
            <>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                  <EventNoteIcon sx={{ mr: 1, fontSize: 18 }} />
                  {t.upcomingAppointments}
                </Typography>
                {(() => {
                  const upcoming = getPatientUpcomingAppointments(selectedUser.id);
                  if (upcoming.length === 0) {
                    return (
                      <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 1 }}>
                        {t.noAppointments}
                      </Typography>
                    );
                  }
                  return (
                    <List dense>
                      {upcoming.map((app) => (
                        <ListItem key={app.id} sx={{ px: 0 }}>
                          <ListItemAvatar>
                            <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.light" }}>
                              <EventNoteIcon sx={{ fontSize: 16 }} />
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={getDoctorName(app.doctorId)}
                            secondary={`${app.date} - ${app.time}`}
                            primaryTypographyProps={{ fontWeight: 600, fontSize: "0.9rem" }}
                            secondaryTypographyProps={{ fontSize: "0.8rem" }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  );
                })()}
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", px: 2, mb: 1 }}>
                <Typography color="text.secondary">{t.phone}:</Typography>
                <Typography fontWeight={600}>{selectedUser.phone || "N/A"}</Typography>
              </Box>
              <Button
                fullWidth
                variant="contained"
                startIcon={<ArrowForwardIcon />}
                onClick={() => {
                  setSelectedUser(null);
                  navigate("/patient-dashboard");
                }}
                sx={{ mt: 2, fontWeight: 700, borderRadius: 2 }}
              >
                {t.viewPatient}
              </Button>
            </>
          )}

          {selectedUser?.role === "admin" && (
            <Box sx={{ textAlign: "center", py: 2 }}>
              <Chip
                label={t.systemProtected}
                color="info"
                sx={{ fontWeight: 600 }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                {language === "ar" ? "هذا حساب إداري محمي" : "This is a protected admin account"}
              </Typography>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </DashboardShell>
  );
};

export default AdminDashboard;