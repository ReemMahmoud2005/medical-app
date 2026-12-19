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
