/* دوال مساعدة للمواعيد – بتتعامل مع الحالة سواء كانت object أو string */

export const statusKey = (app) => {
  const raw =
    app && typeof app.status === "object" ? app.status?.en : app?.status;
  return String(raw || "").toLowerCase();
};

export const isScheduled = (app) =>
  ["scheduled", "confirmed"].includes(statusKey(app));
export const isCompleted = (app) => statusKey(app) === "completed";
export const isCancelled = (app) => statusKey(app) === "cancelled";

export const statusMeta = (app, language = "en") => {
  const key = statusKey(app);
  if (key === "completed")
    return { key, color: "success", label: language === "ar" ? "مكتمل" : "Completed" };
  if (key === "cancelled")
    return { key, color: "error", label: language === "ar" ? "ملغي" : "Cancelled" };
  return { key: "scheduled", color: "warning", label: language === "ar" ? "قيد الانتظار" : "Scheduled" };
};

export const SCHEDULED_STATUS = { en: "Scheduled", ar: "قيد الانتظار", color: "warning" };
export const COMPLETED_STATUS = { en: "Completed", ar: "مكتمل", color: "success" };
export const CANCELLED_STATUS = { en: "Cancelled", ar: "ملغي", color: "error" };

/* "02:00 PM" -> 14.0  |  "10:30 AM" -> 10.5 */
export const timeToHour = (time = "") => {
  const m = String(time).match(/(\d{1,2}):?(\d{2})?\s*(AM|PM)?/i);
  if (!m) return 9;
  let h = parseInt(m[1], 10);
  const min = parseInt(m[2] || "0", 10);
  const ap = (m[3] || "").toUpperCase();
  if (ap === "PM" && h < 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return h + min / 60;
};

export const dateKey = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

/* أول تاريخ لموعد نشط (عشان التقويم يفتح على شهر فيه مواعيد) */
export const focusDate = (apps) => {
  const upcoming = apps
    .filter(isScheduled)
    .map((a) => a.date)
    .filter(Boolean)
    .sort();
  const base = upcoming[0] ? new Date(`${upcoming[0]}T00:00:00`) : new Date();
  return Number.isNaN(base.getTime()) ? new Date() : base;
};
