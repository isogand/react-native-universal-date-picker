import type {
  DatePickerColors,
  DatePickerLabels,
  DatePickerLocale,
} from "./types";

export const DEFAULT_COLORS: DatePickerColors = {
  primary: "#2563EB",
  primaryText: "#FFFFFF",
  rangeBackground: "#DBEAFE",
  text: "#1F2937",
  mutedText: "#9CA3AF",
  border: "#E5E7EB",
  surface: "#FFFFFF",
  background: "#F9FAFB",
  disabled: "#D1D5DB",
  overlay: "rgba(0,0,0,0.45)",
};

export const DARK_COLORS: DatePickerColors = {
  primary: "#3B82F6",
  primaryText: "#FFFFFF",
  rangeBackground: "#263B55",
  text: "#F9FAFB",
  mutedText: "#9CA3AF",
  border: "#374151",
  surface: "#1F2937",
  background: "#111827",
  disabled: "#4B5563",
  overlay: "rgba(0,0,0,0.7)",
};

export const DEFAULT_LABELS: Record<DatePickerLocale, DatePickerLabels> = {
  fa: {
    placeholder: "انتخاب تاریخ",
    departure: "تاریخ شروع",
    return: "تاریخ پایان",
    chooseReturn: "تاریخ پایان را انتخاب کنید",
    previousMonth: "ماه قبل",
    nextMonth: "ماه بعد",
  },
  en: {
    placeholder: "Select date",
    departure: "Start date",
    return: "End date",
    chooseReturn: "Select the end date",
    previousMonth: "Previous",
    nextMonth: "Next",
  },
};

export const WEEKDAYS_FA = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
export const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

export const GREGORIAN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
