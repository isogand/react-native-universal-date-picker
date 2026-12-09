import { Pressable, Text, View } from "react-native";

import { styles } from "../styles";
import type {
  CalendarType,
  DatePickerColors,
  DatePickerCustomStyles,
  DatePickerLocale,
  MonthRef,
} from "../types";
import { getMonthNames, isRtlLayout, localizeDigits } from "../utils";

interface MonthYearPickerProps {
  year: number;
  currentMonth: MonthRef;
  calendarType: CalendarType;
  locale: DatePickerLocale;
  colors: DatePickerColors;
  customStyles?: DatePickerCustomStyles;
  isMonthDisabled: (month: number) => boolean;
  onChangeYear: (amount: number) => void;
  onSelectMonth: (month: number) => void;
}

export function MonthYearPicker({
  year,
  currentMonth,
  calendarType,
  locale,
  colors,
  customStyles,
  isMonthDisabled,
  onChangeYear,
  onSelectMonth,
}: MonthYearPickerProps) {
  const rowDirection = isRtlLayout(calendarType, locale)
    ? "row-reverse"
    : "row";

  const yearNavigationButton = (amount: number, arrow: string) => (
    <Pressable onPress={() => onChangeYear(amount)} accessibilityRole="button">
      <Text
        style={[
          styles.yearNavigationText,
          { color: colors.primary },
          customStyles?.monthYear?.yearNavigationText,
        ]}
      >
        {arrow}
      </Text>
    </Pressable>
  );

  return (
    <View
      style={[styles.monthYearContainer, customStyles?.monthYear?.container]}
    >
      <View
        style={[
          styles.yearNavigation,
          { flexDirection: rowDirection },
          customStyles?.monthYear?.yearNavigation,
        ]}
      >
        {yearNavigationButton(-1, "‹")}

        <Text
          style={[
            styles.yearText,
            { color: colors.text },
            customStyles?.monthYear?.yearText,
          ]}
        >
          {localizeDigits(year, calendarType, locale)}
        </Text>

        {yearNavigationButton(1, "›")}
      </View>

      <View style={[styles.monthGrid, { flexDirection: rowDirection }]}>
        {getMonthNames(calendarType).map((name, index) => {
          const month = index + 1;
          const disabled = isMonthDisabled(month);
          const selected =
            currentMonth.year === year && currentMonth.month === month;

          return (
            <Pressable
              key={name}
              disabled={disabled}
              onPress={() => onSelectMonth(month)}
              style={[
                styles.monthItem,
                customStyles?.monthYear?.monthItem,
                selected && { backgroundColor: colors.primary },
                selected && customStyles?.monthYear?.selectedMonth,
              ]}
            >
              <Text
                style={[
                  styles.monthText,
                  {
                    color: disabled
                      ? colors.disabled
                      : selected
                        ? colors.primaryText
                        : colors.text,
                  },
                  customStyles?.monthYear?.monthText,
                  selected && customStyles?.monthYear?.selectedMonthText,
                ]}
              >
                {name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
