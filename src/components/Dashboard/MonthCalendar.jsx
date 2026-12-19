import { useMemo, useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { ArrowBack, ArrowForward } from "@mui/icons-material";
import useAuth from "../../hooks/useAuth";
import { dateKey } from "../../utils/appointmentHelpers";

/**
 * تقويم شهري.
 * markedDates: مصفوفة تواريخ بصيغة YYYY-MM-DD بتظهر عليها نقطة
 * initialDate: التاريخ اللي التقويم يفتح عليه
 */
const MonthCalendar = ({ markedDates = [], initialDate = new Date(), variant = "dark" }) => {
  const { language } = useAuth();
  const isRtl = language === "ar";
  const [cursor, setCursor] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );

  const locale = isRtl ? "ar-EG" : "en-US";
  const monthTitle = cursor.toLocaleDateString(locale, { month: "long", year: "numeric" });

  // أسماء الأيام تبدأ من الأحد
  const weekdays = useMemo(() => {
    const base = new Date(2023, 0, 1); // Sunday
    return Array.from({ length: 7 }, (_, i) =>
      new Date(base.getFullYear(), 0, base.getDate() + i).toLocaleDateString(locale, { weekday: "short" }),
    );
  }, [locale]);

  const cells = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const startOffset = first.getDay();
    const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
    const arr = Array(startOffset).fill(null);
    for (let d = 1; d <= daysInMonth; d++) arr.push(new Date(cursor.getFullYear(), cursor.getMonth(), d));
    return arr;
  }, [cursor]);

  const marked = new Set(markedDates);
  const todayKey = dateKey(new Date());
  const accent = variant === "blue" ? "#0b66e4" : "#30343f";
  const Prev = isRtl ? ArrowForward : ArrowBack;
  const Next = isRtl ? ArrowBack : ArrowForward;
  const shift = (n) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
        <Typography variant="h6" fontWeight={800}>
          {monthTitle}
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton size="small" onClick={() => shift(-1)} sx={{ border: "1px solid", borderColor: "divider" }}>
            <Prev fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => shift(1)} sx={{ bgcolor: accent, color: "#fff", "&:hover": { bgcolor: accent, opacity: 0.85 } }}>
            <Next fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center", rowGap: 0.4 }}>
        {weekdays.map((w) => (
          <Typography key={w} variant="caption" fontWeight={800} sx={{ pb: 0.8 }}>
            {w}
          </Typography>
        ))}
        {cells.map((d, i) => {
          if (!d) return <Box key={`e${i}`} />;
          const k = dateKey(d);
          const isMarked = marked.has(k);
          const isToday = k === todayKey;
          return (
            <Box key={k} sx={{ display: "flex", justifyContent: "center" }}>
              <Box
                sx={{
                  position: "relative",
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.82rem",
                  fontWeight: isMarked || isToday ? 800 : 500,
                  color: isMarked ? "#fff" : isToday ? accent : "text.secondary",
                  bgcolor: isMarked ? accent : "transparent",
                  border: isToday && !isMarked ? `1.5px solid ${accent}` : "none",
                  boxShadow: isMarked ? `0 4px 12px ${alpha(accent, 0.35)}` : "none",
                }}
              >
                {d.getDate()}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default MonthCalendar;
