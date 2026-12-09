import { jalaaliMonthLength, toGregorian, toJalaali } from "jalaali-js";

import {
  GREGORIAN_MONTHS,
  JALALI_MONTHS,
  WEEKDAYS_EN,
  WEEKDAYS_FA,
} from "./constants";
import {
  CalendarType,
  type DatePickerLocale,
  type DateRangeValue,
  type MonthRef,
} from "./types";

// --------------------------------------------------
// Calendar / locale
// --------------------------------------------------

export const isJalali = (calendarType: CalendarType): boolean =>
  calendarType === CalendarType.Jalaali;

/** RTL layout and Persian digits are used for the Jalaali calendar in the Persian locale. */
export const isRtlLayout = (
  calendarType: CalendarType,
  locale: DatePickerLocale,
): boolean => isJalali(calendarType) && locale === "fa";

export const getMonthNames = (calendarType: CalendarType): string[] =>
  isJalali(calendarType) ? JALALI_MONTHS : GREGORIAN_MONTHS;

export const getWeekdays = (calendarType: CalendarType): string[] =>
  isJalali(calendarType) ? WEEKDAYS_FA : WEEKDAYS_EN;

const toPersianDigits = (value: string): string =>
  value.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

export const localizeDigits = (
  value: string | number,
  calendarType: CalendarType,
  locale: DatePickerLocale,
): string =>
  isRtlLayout(calendarType, locale)
    ? toPersianDigits(String(value))
    : String(value);

// --------------------------------------------------
// Date comparison
// --------------------------------------------------

export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const getToday = (): Date => startOfDay(new Date());

export const compareDates = (a: Date, b: Date): number => {
  const first = startOfDay(a).getTime();
  const second = startOfDay(b).getTime();

  if (first < second) return -1;
  if (first > second) return 1;

  return 0;
};

export const isSameDay = (first: Date | null, second: Date | null): boolean =>
  !!first && !!second && compareDates(first, second) === 0;

export const isOutOfRange = (
  date: Date,
  minDate?: Date,
  maxDate?: Date,
): boolean =>
  (!!minDate && compareDates(date, minDate) < 0) ||
  (!!maxDate && compareDates(date, maxDate) > 0);

// --------------------------------------------------
// Calendar conversion
// --------------------------------------------------

/** Year / month / day of a JS date in the given calendar. `month` is 1-based. */
export const getDateParts = (date: Date, calendarType: CalendarType) => {
  if (isJalali(calendarType)) {
    const { jy, jm, jd } = toJalaali(
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate(),
    );

    return { year: jy, month: jm, day: jd };
  }

  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
  };
};

export const getMonthFromDate = (
  date: Date,
  calendarType: CalendarType,
): MonthRef => {
  const { year, month } = getDateParts(date, calendarType);

  return { year, month };
};

export const getDateFromCalendar = (
  year: number,
  month: number,
  day: number,
  calendarType: CalendarType,
): Date => {
  if (isJalali(calendarType)) {
    const { gy, gm, gd } = toGregorian(year, month, day);

    return new Date(gy, gm - 1, gd);
  }

  return new Date(year, month - 1, day);
};

// --------------------------------------------------
// Months
// --------------------------------------------------

export const getMonthIndex = (year: number, month: number): number =>
  year * 12 + month - 1;

export const getMonthFromIndex = (index: number): MonthRef => ({
  year: Math.floor(index / 12),
  month: (index % 12) + 1,
});

const getMonthDays = (
  year: number,
  month: number,
  calendarType: CalendarType,
): number =>
  isJalali(calendarType)
    ? jalaaliMonthLength(year, month)
    : new Date(year, month, 0).getDate();

/** Number of empty cells before the 1st of the month (Saturday-first for Jalaali). */
const getFirstDayOffset = (
  year: number,
  month: number,
  calendarType: CalendarType,
): number => {
  const firstDayOfWeek = getDateFromCalendar(
    year,
    month,
    1,
    calendarType,
  ).getDay();

  return isJalali(calendarType) ? (firstDayOfWeek + 1) % 7 : firstDayOfWeek;
};

/** Day numbers of a month padded with `null` to full weeks of 7 cells. */
export const buildMonthCells = (
  year: number,
  month: number,
  calendarType: CalendarType,
): Array<number | null> => {
  const offset = getFirstDayOffset(year, month, calendarType);
  const daysInMonth = getMonthDays(year, month, calendarType);

  const cells: Array<number | null> = [
    ...Array<null>(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return cells;
};

// --------------------------------------------------
// Formatting
// --------------------------------------------------

const pad = (value: number): string => String(value).padStart(2, "0");

export const formatDate = (
  date: Date | null,
  calendarType: CalendarType,
  locale: DatePickerLocale,
): string => {
  if (!date || !Number.isFinite(date.getTime())) return "";

  const { year, month, day } = getDateParts(date, calendarType);

  return localizeDigits(
    `${year}/${pad(month)}/${pad(day)}`,
    calendarType,
    locale,
  );
};

export const getMonthTitle = (
  { year, month }: MonthRef,
  calendarType: CalendarType,
  locale: DatePickerLocale,
): string =>
  localizeDigits(
    `${getMonthNames(calendarType)[month - 1]} ${year}`,
    calendarType,
    locale,
  );

// --------------------------------------------------
// Range selection
// --------------------------------------------------

/** First tap sets the start, second tap sets the end; a tap before the start (or after a full range) starts over. */
export const getNextRange = (
  previous: DateRangeValue,
  date: Date,
): DateRangeValue => {
  const { startDate, endDate } = previous;

  if (!startDate || endDate || compareDates(date, startDate) < 0) {
    return { startDate: date, endDate: null };
  }

  return { startDate, endDate: date };
};
