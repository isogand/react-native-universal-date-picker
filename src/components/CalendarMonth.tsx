import { useMemo } from "react";
import { Pressable, Text, View, type ViewStyle } from "react-native";

import { styles } from "../styles";
import type {
  CalendarType,
  DatePickerColors,
  DatePickerCustomStyles,
  DatePickerLocale,
  DatePickerMode,
  DateRangeValue,
  DayShape,
  GridStyle,
  MonthRef,
} from "../types";
import {
  buildMonthCells,
  compareDates,
  getDateFromCalendar,
  getMonthTitle,
  getWeekdays,
  isRtlLayout,
  isSameDay,
  localizeDigits,
} from "../utils";
import { DayCell } from "./DayCell";

interface CalendarMonthProps {
  month: MonthRef;
  calendarType: CalendarType;
  locale: DatePickerLocale;
  mode: DatePickerMode;
  /** Current selection. In single mode only `startDate` is used. */
  selection: DateRangeValue;
  today: Date;
  dayShape: DayShape;
  colors: DatePickerColors;
  customStyles?: DatePickerCustomStyles;
  showTitle: boolean;
  showGrid: boolean;
  gridStyle?: GridStyle;
  isDateDisabled: (date: Date) => boolean;
  onDatePress: (date: Date) => void;
  onTitlePress: () => void;
}

const DEFAULT_GRID_BORDER_WIDTH = 0.5;
const DAYS_IN_WEEK = 7;

/** Draws a closed grid: top border on every cell, right border on every cell, left only on the leftmost column, bottom only on the last row. */
const getGridCellStyle = (
  index: number,
  cellCount: number,
  isRTL: boolean,
  borderWidth: number,
  borderColor: string,
): ViewStyle => {
  const column = index % DAYS_IN_WEEK;
  const row = Math.floor(index / DAYS_IN_WEEK);
  const lastRow = Math.floor((cellCount - 1) / DAYS_IN_WEEK);
  const visualColumn = isRTL ? DAYS_IN_WEEK - 1 - column : column;

  return {
    borderTopWidth: borderWidth,
    borderRightWidth: borderWidth,
    borderLeftWidth: visualColumn === 0 ? borderWidth : 0,
    borderBottomWidth: row === lastRow ? borderWidth : 0,
    borderColor,
  };
};

export function CalendarMonth({
  month: { year, month },
  calendarType,
  locale,
  mode,
  selection,
  today,
  dayShape,
  colors,
  customStyles,
  showTitle,
  showGrid,
  gridStyle,
  isDateDisabled,
  onDatePress,
  onTitlePress,
}: CalendarMonthProps) {
  const isRTL = isRtlLayout(calendarType, locale);
  const rowDirection = isRTL ? "row-reverse" : "row";

  const cells = useMemo(
    () => buildMonthCells(year, month, calendarType),
    [year, month, calendarType],
  );

  const borderColor = gridStyle?.borderColor ?? colors.border;
  const borderWidth = gridStyle?.borderWidth ?? DEFAULT_GRID_BORDER_WIDTH;

  const getCellGridStyle = (index: number): ViewStyle =>
    showGrid
      ? getGridCellStyle(index, cells.length, isRTL, borderWidth, borderColor)
      : {};

  const { startDate, endDate } = selection;
  const isRange = mode === "range";

  return (
    <View style={styles.calendarContainer}>
      {showTitle && (
        <Pressable onPress={onTitlePress} style={styles.monthTitle}>
          <Text
            style={[
              styles.monthTitleText,
              { color: colors.text },
              customStyles?.monthTitle,
            ]}
          >
            {getMonthTitle({ year, month }, calendarType, locale)}
          </Text>
        </Pressable>
      )}

      {/* Weekdays */}
      <View
        style={[{ flexDirection: rowDirection }, customStyles?.weekdays?.container]}
      >
        {getWeekdays(calendarType).map((weekday) => (
          <View
            key={weekday}
            style={[styles.dayCell, customStyles?.weekdays?.cell]}
          >
            <Text
              style={[
                styles.weekdayText,
                { color: colors.mutedText },
                customStyles?.weekdays?.text,
              ]}
            >
              {weekday}
            </Text>
          </View>
        ))}
      </View>

      {/* Days */}
      <View
        style={[
          styles.daysGrid,
          { flexDirection: rowDirection },
          customStyles?.days?.container,
        ]}
      >
        {cells.map((day, index) => {
          if (day === null) {
            return (
              <View
                key={`empty-${index}`}
                style={[
                  styles.dayCell,
                  customStyles?.days?.cell,
                  getCellGridStyle(index),
                ]}
              />
            );
          }

          const date = getDateFromCalendar(year, month, day, calendarType);

          const isRangeStart = isRange && isSameDay(startDate, date);
          const isRangeEnd = isRange && isSameDay(endDate, date);
          const selected =
            isRangeStart ||
            isRangeEnd ||
            (!isRange && isSameDay(startDate, date));

          const isInRange =
            isRange &&
            startDate !== null &&
            endDate !== null &&
            compareDates(date, startDate) >= 0 &&
            compareDates(date, endDate) <= 0;

          return (
            <DayCell
              key={`day-${day}`}
              label={localizeDigits(day, calendarType, locale)}
              disabled={isDateDisabled(date)}
              selected={selected}
              isToday={isSameDay(date, today)}
              isRangeStart={isRangeStart}
              isRangeEnd={isRangeEnd}
              isInRange={isInRange}
              isRTL={isRTL}
              dayShape={dayShape}
              colors={colors}
              customStyles={customStyles}
              gridCellStyle={getCellGridStyle(index)}
              onPress={() => onDatePress(date)}
            />
          );
        })}
      </View>
    </View>
  );
}
