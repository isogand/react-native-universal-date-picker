import { Pressable, StyleSheet, Text, View, type ViewStyle } from "react-native";

import { styles } from "../styles";
import type {
  DatePickerColors,
  DatePickerCustomStyles,
  DayShape,
} from "../types";

interface DayCellProps {
  label: string;
  disabled: boolean;
  selected: boolean;
  isToday: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  isRTL: boolean;
  dayShape: DayShape;
  colors: DatePickerColors;
  customStyles?: DatePickerCustomStyles;
  gridCellStyle: ViewStyle;
  onPress: () => void;
}

/** The highlight of a range's first / last day only fills the half facing the rest of the range. */
const getHalfHighlightStyle = (
  isStart: boolean,
  isEnd: boolean,
  isRTL: boolean,
): ViewStyle | undefined => {
  if (isStart) {
    return {
      width: "50%",
      left: isRTL ? 0 : undefined,
      right: isRTL ? undefined : 0,
    };
  }

  if (isEnd) {
    return {
      width: "50%",
      left: isRTL ? undefined : 0,
      right: isRTL ? 0 : undefined,
    };
  }

  return undefined;
};

/** Rounds the outer edge of the range's first / last day highlight. */
const getEndpointRadiusStyle = (
  isStart: boolean,
  isEnd: boolean,
  isRTL: boolean,
  radius: number,
): ViewStyle => {
  const side = isStart
    ? isRTL
      ? "right"
      : "left"
    : isEnd
      ? isRTL
        ? "left"
        : "right"
      : null;

  if (side === "right") {
    return { borderTopRightRadius: radius, borderBottomRightRadius: radius };
  }

  if (side === "left") {
    return { borderTopLeftRadius: radius, borderBottomLeftRadius: radius };
  }

  return {};
};

export function DayCell({
  label,
  disabled,
  selected,
  isToday,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isRTL,
  dayShape,
  colors,
  customStyles,
  gridCellStyle,
  onPress,
}: DayCellProps) {
  const isCircle = dayShape === "circle";

  // A one-day range has nothing to highlight between its endpoints.
  const showRangeHighlight = isInRange && !(isRangeStart && isRangeEnd);

  const textColor = disabled
    ? colors.disabled
    : selected
      ? colors.primaryText
      : colors.text;

  return (
    <View style={[styles.dayCell, customStyles?.days?.cell, gridCellStyle]}>
      {showRangeHighlight && (
        <View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            {
              height: 36,
              top: 3,
              backgroundColor: colors.rangeBackground,
            },
            getHalfHighlightStyle(isRangeStart, isRangeEnd, isRTL),
            getEndpointRadiusStyle(
              isRangeStart,
              isRangeEnd,
              isRTL,
              isCircle ? 21 : 0,
            ),
          ]}
        />
      )}

      <Pressable
        disabled={disabled}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ disabled, selected }}
        style={[
          styles.dayButton,
          { borderRadius: isCircle ? 100 : 0 },
          isToday &&
            !selected && {
              borderWidth: 1,
              borderColor: colors.primary,
            },
          selected && { backgroundColor: colors.primary },
        ]}
      >
        <Text
          style={[
            styles.dayText,
            { color: textColor },
            customStyles?.days?.text,
            disabled && customStyles?.days?.disabledText,
            selected && customStyles?.days?.selectedText,
          ]}
        >
          {label}
        </Text>
      </Pressable>
    </View>
  );
}
