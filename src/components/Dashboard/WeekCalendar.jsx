import { useMemo, useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { ArrowBack, ArrowForward, AccessTime } from "@mui/icons-material";
import useAuth from "../../hooks/useAuth";
import { dateKey, timeToHour, statusKey } from "../../utils/appointmentHelpers";

const START_HOUR = 8;
const END_HOUR = 18; // آخر خط
const ROW_H = 58;

const colorFor = (app) => {
  const k = statusKey(app);
  if (k === "completed") return "#16a34a";
  if (k === "cancelled") return "#dc2626";
  return "#0b66e4";
};

/** جدول أسبوعي زي تصميم المريض. getTitle(app) بترجّع اسم الدكتور */
const WeekCalendar = ({ appointments = [], getTitle, initialDate = new Date() }) => {
  const { language } = useAuth();
  const theme = useTheme();
  const isRtl = language === "ar";
  const locale = isRtl ? "ar-EG" : "en-US";

  const startOfWeek = (d) => {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - x.getDay()); // الأحد
    return x;
  };
  const [weekStart, setWeekStart] = useState(startOfWeek(initialDate));

  const days = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(weekStart);
        d.setDate(d.getDate() + i);
        return d;
      }),
    [weekStart],
  );

  const shiftWeek = (n) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + n * 7);
    setWeekStart(d);
  };

  const hours = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => START_HOUR + i);
  const todayKey = dateKey(new Date());
  const Prev = isRtl ? ArrowForward : ArrowBack;
  const Next = isRtl ? ArrowBack : ArrowForward;
  const rangeLabel = `${days[0].toLocaleDateString(locale, { day: "numeric", month: "short" })} – ${days[6].toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" })}`;
  const lineColor = theme.palette.divider;

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
        <Typography fontWeight={800}>{rangeLabel}</Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton size="small" onClick={() => shiftWeek(-1)} sx={{ bgcolor: alpha("#0b66e4", 0.1), color: "primary.main" }}>
            <Prev fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => shiftWeek(1)} sx={{ bgcolor: alpha("#0b66e4", 0.1), color: "primary.main" }}>
            <Next fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ overflowX: "auto" }}>
        <Box sx={{ minWidth: 680 }}>
          {/* رأس الأيام */}
          <Box sx={{ display: "grid", gridTemplateColumns: "52px repeat(7, minmax(0, 1fr))" }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", color: "text.secondary" }}>
              <AccessTime fontSize="small" />
            </Box>
            {days.map((d) => {
              const isToday = dateKey(d) === todayKey;
              return (
                <Box key={d.toISOString()} sx={{ textAlign: "center", py: 1, color: isToday ? "primary.main" : "text.primary" }}>
                  <Typography fontWeight={800} sx={{ lineHeight: 1.1 }}>
                    {d.getDate()}
                  </Typography>
                  <Typography variant="caption" color={isToday ? "primary" : "text.secondary"}>
                    {d.toLocaleDateString(locale, { weekday: "short" })}
                  </Typography>
                </Box>
              );
            })}
          </Box>

          {/* الشبكة */}
          <Box sx={{ display: "grid", gridTemplateColumns: "52px repeat(7, minmax(0, 1fr))" }}>
            <Box>
              {hours.map((h) => (
                <Box key={h} sx={{ height: ROW_H, pt: 0.2, textAlign: "center" }}>
                  <Typography variant="caption" color="text.secondary">
                    {`${h}:00`}
                  </Typography>
                </Box>
              ))}
            </Box>

            {days.map((d) => {
              const k = dateKey(d);
              const dayApps = appointments.filter((a) => a.date === k);
              const isToday = k === todayKey;
              return (
                <Box
                  key={k}
                  sx={{
                    position: "relative",
                    height: hours.length * ROW_H,
                    borderLeft: `1px solid ${lineColor}`,
                    bgcolor: isToday ? alpha("#0b66e4", 0.05) : "transparent",
                    backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${ROW_H - 1}px, ${lineColor} ${ROW_H - 1}px, ${lineColor} ${ROW_H}px)`,
                  }}
                >
                  {dayApps.map((app) => {
                    const hour = Math.min(Math.max(timeToHour(app.time), START_HOUR), END_HOUR - 1);
                    const c = colorFor(app);
                    return (
                      <Box
                        key={app.id}
                        sx={{
                          position: "absolute",
                          top: (hour - START_HOUR) * ROW_H + 2,
                          left: 3,
                          right: 3,
                          height: ROW_H - 4,
                          p: 0.8,
                          borderRadius: 1.5,
                          borderTop: `3px solid ${c}`,
                          bgcolor: alpha(c, 0.12),
                          overflow: "hidden",
                        }}
                      >
                        <Typography sx={{ fontSize: "0.72rem", fontWeight: 800, lineHeight: 1.2 }} noWrap>
                          {getTitle ? getTitle(app) : ""}
                        </Typography>
                        <Typography sx={{ fontSize: "0.68rem" }} color="text.secondary" noWrap>
                          {app.time}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default WeekCalendar;
