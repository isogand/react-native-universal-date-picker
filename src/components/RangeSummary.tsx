import { Text, View } from "react-native";

import { styles } from "../styles";
import type {
  CalendarType,
  DatePickerColors,
  DatePickerCustomStyles,
  DatePickerLabels,
  DatePickerLocale,
  DateRangeValue,
} from "../types";
import { formatDate, isRtlLayout } from "../utils";

interface RangeSummaryProps {
  draft: DateRangeValue;
  labels: DatePickerLabels;
  calendarType: CalendarType;
  locale: DatePickerLocale;
  colors: DatePickerColors;
  customStyles?: DatePickerCustomStyles;
}

export function RangeSummary({
  draft,
  labels,
  calendarType,
  locale,
  colors,
  customStyles,
}: RangeSummaryProps) {
  const renderItem = (label: string, value: string) => (
    <View style={styles.rangeInfoItem}>
      <Text
        style={[
          styles.rangeLabel,
          { color: colors.mutedText },
          customStyles?.rangeInfo?.label,
        ]}
      >
        {label}
      </Text>

      <Text
        style={[
          styles.rangeValue,
          { color: colors.text },
          customStyles?.rangeInfo?.value,
        ]}
      >
        {value}
      </Text>
    </View>
  );

  return (
    <View
      style={[
        styles.rangeInfo,
        {
          backgroundColor: colors.background,
          borderColor: colors.border,
          flexDirection: isRtlLayout(calendarType, locale)
            ? "row-reverse"
            : "row",
        },
        customStyles?.rangeInfo?.container,
      ]}
    >
      {renderItem(
        labels.departure,
        formatDate(draft.startDate, calendarType, locale) || "—",
      )}

      <View
        style={[styles.rangeDivider, { backgroundColor: colors.border }]}
      />

      {renderItem(
        labels.return,
        formatDate(draft.endDate, calendarType, locale) || labels.chooseReturn,
      )}
    </View>
  );
}
