import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Alert,
  Typography,
  IconButton,
  Box,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import useAuth from "../../hooks/useAuth";
import { dateKey } from "../../utils/appointmentHelpers";

export const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const translations = {
  en: {
    title: "Reschedule Appointment",
    with: "Appointment with",
    date: "New date",
    time: "New time",
    dateRequired: "Please choose a date",
    datePast: "The date can't be in the past",
    timeRequired: "Please choose a time",
    same: "Please choose a different date or time",
    save: "Save changes",
    cancel: "Close",
  },
  ar: {
    title: "تعديل موعد الحجز",
    with: "الموعد مع",
    date: "التاريخ الجديد",
    time: "الوقت الجديد",
    dateRequired: "من فضلك اختاري التاريخ",
    datePast: "لا يمكن اختيار تاريخ في الماضي",
    timeRequired: "من فضلك اختاري الوقت",
    same: "من فضلك اختاري تاريخاً أو وقتاً مختلفاً",
    save: "حفظ التعديل",
    cancel: "إغلاق",
  },
};

const RescheduleDialog = ({ open, appointment, doctorName, onClose, onSubmit }) => {
  const { language } = useAuth();
  const t = translations[language];
  const today = dateKey(new Date());
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { date: "", time: "" } });

  // كل مرة نفتح النافذة على موعد، نظبط القيم
  useEffect(() => {
    if (open && appointment) {
      reset({
        date: "",
        time: TIME_SLOTS.includes(appointment.time) ? appointment.time : "",
      });
      setServerError("");
    }
  }, [open, appointment, reset]);

  const submit = async (values) => {
    setServerError("");
    if (values.date === appointment.date && values.time === appointment.time) {
      setServerError(t.same);
      return;
    }
    try {
      await onSubmit(values);
      onClose();
    } catch (err) {
      setServerError(err.userMessage || err.message);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={isSubmitting ? undefined : onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{ paper: { sx: { borderRadius: 4, p: 1 } } }}
    >
      <form onSubmit={handleSubmit(submit)} noValidate>
        <DialogTitle sx={{ fontWeight: 800, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {t.title}
          <IconButton onClick={onClose} disabled={isSubmitting}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
            {t.with}{" "}
            <Box component="span" sx={{ fontWeight: 800, color: "text.primary" }}>
              {doctorName}
            </Box>
            {appointment && (
              <Box component="span" sx={{ display: "block", mt: 0.5 }}>
                {appointment.date} · {appointment.time}
              </Box>
            )}
          </Typography>

          {serverError && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {serverError}
            </Alert>
          )}

          <Box sx={{ display: "grid", gap: 2.5 }}>
            <TextField
              type="date"
              label={t.date}
              fullWidth
              slotProps={{
                inputLabel: { shrink: true },
                htmlInput: { min: today },
              }}
              error={!!errors.date}
              helperText={errors.date?.message}
              {...register("date", {
                required: t.dateRequired,
                validate: (v) => v >= today || t.datePast,
              })}
            />

            <Controller
              name="time"
              control={control}
              rules={{ required: t.timeRequired }}
              render={({ field }) => (
                <TextField
                  select
                  label={t.time}
                  fullWidth
                  error={!!errors.time}
                  helperText={errors.time?.message}
                  {...field}
                >
                  {TIME_SLOTS.map((slot) => (
                    <MenuItem key={slot} value={slot}>
                      {slot}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={isSubmitting} sx={{ fontWeight: 700 }}>
            {t.cancel}
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ fontWeight: 700, minWidth: 120 }}>
            {isSubmitting ? <CircularProgress size={22} color="inherit" /> : t.save}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default RescheduleDialog;