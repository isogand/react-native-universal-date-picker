import type { StyleProp, TextStyle, ViewStyle } from "react-native";

export enum CalendarType {
  Gregorian = "Gregorian",
  Jalaali = "Jalaali",
}

export type DatePickerMode = "single" | "range";
export type DatePickerPresentation = "modal" | "bottom-sheet";
export type DayShape = "circle" | "square";
export type DatePickerTheme = "light" | "dark" | "system";
export type DatePickerLocale = "fa" | "en";

export interface DateRangeValue {
  startDate: Date | null;
  endDate: Date | null;
}

/** A month in the active calendar. `month` is 1-based. */
export interface MonthRef {
  year: number;
  month: number;
}

export interface DatePickerColors {
  primary: string;
  primaryText: string;
  rangeBackground: string;
  text: string;
  mutedText: string;
  border: string;
  surface: string;
  background: string;
  disabled: string;
  overlay: string;
}

export interface DatePickerLabels {
  placeholder: string;
  departure: string;
  return: string;
  /** When `confirm` or `cancel` is set, the footer is shown and selections are committed on confirm. */
  confirm?: string;
  cancel?: string;
  chooseReturn: string;
  previousMonth: string;
  nextMonth: string;
}

export interface GridStyle {
  borderColor?: string;
  borderWidth?: number;
}

export interface DatePickerCustomStyles {
  input?: {
    container?: StyleProp<ViewStyle>;
    text?: StyleProp<TextStyle>;
    icon?: StyleProp<TextStyle>;
  };

  header?: {
    container?: StyleProp<ViewStyle>;
    title?: StyleProp<TextStyle>;
    navigationButton?: StyleProp<ViewStyle>;
    navigationText?: StyleProp<TextStyle>;
    navigationArrow?: StyleProp<TextStyle>;
    dropdownArrow?: StyleProp<TextStyle>;
  };

  monthTitle?: StyleProp<TextStyle>;

  weekdays?: {
    container?: StyleProp<ViewStyle>;
    cell?: StyleProp<ViewStyle>;
    text?: StyleProp<TextStyle>;
  };

  days?: {
    container?: StyleProp<ViewStyle>;
    cell?: StyleProp<ViewStyle>;
    text?: StyleProp<TextStyle>;
    disabledText?: StyleProp<TextStyle>;
    selectedText?: StyleProp<TextStyle>;
  };

  monthYear?: {
    container?: StyleProp<ViewStyle>;
    yearNavigation?: StyleProp<ViewStyle>;
    yearNavigationText?: StyleProp<TextStyle>;
    yearText?: StyleProp<TextStyle>;
    monthItem?: StyleProp<ViewStyle>;
    monthText?: StyleProp<TextStyle>;
    selectedMonth?: StyleProp<ViewStyle>;
    selectedMonthText?: StyleProp<TextStyle>;
  };

  rangeInfo?: {
    container?: StyleProp<ViewStyle>;
    label?: StyleProp<TextStyle>;
    value?: StyleProp<TextStyle>;
  };

  footer?: {
    container?: StyleProp<ViewStyle>;
    button?: StyleProp<ViewStyle>;
    buttonText?: StyleProp<TextStyle>;
    cancelButton?: StyleProp<ViewStyle>;
    cancelText?: StyleProp<TextStyle>;
  };
}

export interface DatePickerCommonProps {
  calendarType?: CalendarType;
  presentation?: DatePickerPresentation;
  theme?: DatePickerTheme;

  minDate?: Date;
  maxDate?: Date;
  /** Return `true` to disable a specific day (holidays, booked days, weekends...). */
  isDateDisabled?: (date: Date) => boolean;

  allowPastDates?: boolean;
  allowFutureDates?: boolean;

  visibleMonths?: number;

  locale?: DatePickerLocale;

  disabled?: boolean;
  placeholder?: string;

  showNavigationLabels?: boolean;

  closeAnimationDuration?: number;

  dayShape?: DayShape;

  labels?: Partial<DatePickerLabels>;
  colors?: Partial<DatePickerColors>;

  styles?: DatePickerCustomStyles;

  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<ViewStyle>;
  modalStyle?: StyleProp<ViewStyle>;

  showGrid?: boolean;
  gridStyle?: GridStyle;

  /**
   * Extra space at the bottom of the sheet for the system navigation bar.
   * Defaults to the bottom inset from `react-native-safe-area-context`.
   */
  bottomInset?: number;

  /** Called when the picker starts opening. */
  onOpen?: () => void;
  /** Called after the picker has finished closing. */
  onClose?: () => void;

  testID?: string;
}

export interface SingleDatePickerProps extends DatePickerCommonProps {
  mode?: "single";
  value: Date | null;
  onChange: (value: Date | null) => void;
}

export interface RangeDatePickerProps extends DatePickerCommonProps {
  mode: "range";
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
}

export type DatePickerProps = SingleDatePickerProps | RangeDatePickerProps;
