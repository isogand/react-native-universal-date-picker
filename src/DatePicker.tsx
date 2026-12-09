import { useContext, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaInsetsContext } from "react-native-safe-area-context";

import { CalendarMonth } from "./components/CalendarMonth";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { MonthYearPicker } from "./components/MonthYearPicker";
import { RangeSummary } from "./components/RangeSummary";
import { DARK_COLORS, DEFAULT_COLORS, DEFAULT_LABELS } from "./constants";
import { styles } from "./styles";
import {
  CalendarType,
  type DatePickerColors,
  type DatePickerLabels,
  type DatePickerLocale,
  type DatePickerProps,
  type DateRangeValue,
  type MonthRef,
} from "./types";
import { useSheetAnimation } from "./useSheetAnimation";
import {
  formatDate,
  getMonthFromDate,
  getMonthFromIndex,
  getMonthIndex,
  getMonthTitle,
  getNextRange,
  getToday,
  isOutOfRange,
  isRtlLayout,
  startOfDay,
} from "./utils";

const CONTENT_MIN_BOTTOM_PADDING = 28;
const BOTTOM_INSET_EXTRA_SPACE = 12;

/** Both modes share one internal shape: single mode only uses `startDate`. */
const toRangeValue = (props: DatePickerProps): DateRangeValue =>
  props.mode === "range"
    ? props.value
    : { startDate: props.value, endDate: null };

export default function DatePicker(props: DatePickerProps) {
  const {
    calendarType = CalendarType.Jalaali,
    presentation = "bottom-sheet",
    theme = "system",

    minDate,
    maxDate,
    isDateDisabled,
    allowPastDates = false,
    allowFutureDates = true,

    visibleMonths = 1,
    locale = "fa",

    disabled = false,
    placeholder,
    showNavigationLabels = true,
    closeAnimationDuration = 220,
    dayShape = "circle",

    labels: customLabels,
    colors: customColors,
    styles: customStyles,

    containerStyle,
    inputStyle,
    modalStyle,

    showGrid = false,
    gridStyle,

    bottomInset,

    onOpen,
    onClose,
    testID,
  } = props;

  const isRange = props.mode === "range";
  const isSheet = presentation === "bottom-sheet";
  const isRTL = isRtlLayout(calendarType, locale);

  // Theme, colors and labels
  const systemTheme = useColorScheme();
  const activeTheme =
    theme === "system" ? (systemTheme === "dark" ? "dark" : "light") : theme;

  const colors: DatePickerColors = {
    ...(activeTheme === "dark" ? DARK_COLORS : DEFAULT_COLORS),
    ...customColors,
  };

  const labels: DatePickerLabels = {
    ...DEFAULT_LABELS[locale],
    ...customLabels,
  };

  // The sheet is drawn under the system navigation bar, so it needs the bottom inset as extra padding.
  const safeAreaInsets = useContext(SafeAreaInsetsContext);
  const contentBottomPadding = isSheet
    ? Math.max(
        CONTENT_MIN_BOTTOM_PADDING,
        (bottomInset ?? safeAreaInsets?.bottom ?? 0) + BOTTOM_INSET_EXTRA_SPACE,
      )
    : CONTENT_MIN_BOTTOM_PADDING;

  // Without confirm / cancel labels a selection is committed immediately.
  const hasFooterButtons =
    labels.confirm !== undefined || labels.cancel !== undefined;

  // State
  const committed = toRangeValue(props);

  const [today, setToday] = useState(getToday);
  const [draft, setDraft] = useState<DateRangeValue>(committed);
  const [currentMonth, setCurrentMonth] = useState<MonthRef>(() =>
    getMonthFromDate(committed.startDate ?? today, calendarType),
  );
  const [showMonthYearPicker, setShowMonthYearPicker] = useState(false);
  const [pickerYear, setPickerYear] = useState(currentMonth.year);

  const { visible, translateY, opacity, open, close, isClosing } =
    useSheetAnimation({
      presentation,
      duration: closeAnimationDuration,
      onHidden: onClose,
    });

  // Date restrictions
  const minimumAllowedDate = minDate
    ? startOfDay(minDate)
    : allowPastDates
      ? undefined
      : today;

  const maximumAllowedDate = maxDate
    ? startOfDay(maxDate)
    : allowFutureDates
      ? undefined
      : today;

  const toMonthIndex = (date: Date): number => {
    const { year, month } = getMonthFromDate(date, calendarType);

    return getMonthIndex(year, month);
  };

  const minimumMonthIndex = minimumAllowedDate
    ? toMonthIndex(minimumAllowedDate)
    : -Infinity;

  const maximumMonthIndex = maximumAllowedDate
    ? toMonthIndex(maximumAllowedDate)
    : Infinity;

  const isDisabledDate = (date: Date): boolean =>
    isOutOfRange(date, minimumAllowedDate, maximumAllowedDate) ||
    Boolean(isDateDisabled?.(date));

  const isMonthOutOfRange = (year: number, month: number): boolean => {
    const index = getMonthIndex(year, month);

    return index < minimumMonthIndex || index > maximumMonthIndex;
  };

  // Month navigation
  const currentMonthIndex = getMonthIndex(
    currentMonth.year,
    currentMonth.month,
  );

  const canMoveMonth = (amount: number): boolean => {
    const nextIndex = currentMonthIndex + amount;

    return nextIndex >= minimumMonthIndex && nextIndex <= maximumMonthIndex;
  };

  const handleMoveMonth = (amount: number) => {
    if (canMoveMonth(amount)) {
      setCurrentMonth(getMonthFromIndex(currentMonthIndex + amount));
    }
  };

  const displayedMonths: MonthRef[] = [];

  for (let i = 0; i < Math.max(1, visibleMonths); i++) {
    const index = currentMonthIndex + i;

    if (index >= minimumMonthIndex && index <= maximumMonthIndex) {
      displayedMonths.push(getMonthFromIndex(index));
    }
  }

  // Month / year picker
  const openMonthYearPicker = (year: number) => {
    setPickerYear(year);
    setShowMonthYearPicker(true);
  };

  const handleChangeYear = (amount: number) => {
    const nextYear = pickerYear + amount;

    const entirelyOutOfRange =
      getMonthIndex(nextYear, 12) < minimumMonthIndex ||
      getMonthIndex(nextYear, 1) > maximumMonthIndex;

    if (!entirelyOutOfRange) {
      setPickerYear(nextYear);
    }
  };

  const handleSelectMonth = (month: number) => {
    if (isMonthOutOfRange(pickerYear, month)) return;

    setCurrentMonth({ year: pickerYear, month });
    setShowMonthYearPicker(false);
  };

  // Open / close
  const handleOpen = () => {
    if (disabled) return;

    const opened = open(() => {
      const now = getToday();

      setToday(now);
      setCurrentMonth(getMonthFromDate(committed.startDate ?? now, calendarType));
      setShowMonthYearPicker(false);
      setDraft(committed);
    });

    if (opened) onOpen?.();
  };

  // Selection
  const commit = (value: DateRangeValue) => {
    if (props.mode === "range") {
      props.onChange(value);
    } else {
      props.onChange(value.startDate);
    }
  };

  const confirmDisabled = isRange
    ? !draft.startDate || !draft.endDate
    : !draft.startDate;

  const handleDatePress = (date: Date) => {
    if (isClosing() || isDisabledDate(date)) return;

    const next: DateRangeValue = isRange
      ? getNextRange(draft, date)
      : { startDate: date, endDate: null };

    setDraft(next);

    const isComplete = isRange ? !!next.startDate && !!next.endDate : true;

    if (!hasFooterButtons && isComplete) {
      commit(next);
      close();
    }
  };

  const handleConfirm = () => {
    if (confirmDisabled) return;

    commit(draft);
    close();
  };

  const handleCancel = () => {
    setDraft(committed);
    close();
  };

  // Input text
  const inputValue = isRange
    ? formatRangeValue(committed, calendarType, locale)
    : formatDate(committed.startDate, calendarType, locale);

  return (
    <>
      {/* Input */}
      <Pressable
        testID={testID}
        disabled={disabled}
        onPress={handleOpen}
        accessibilityRole="button"
        style={[
          styles.inputContainer,
          {
            borderColor: colors.border,
            backgroundColor: colors.surface,
            opacity: disabled ? 0.5 : 1,
          },
          customStyles?.input?.container,
          containerStyle,
          inputStyle,
        ]}
      >
        <Text
          style={[
            styles.inputText,
            {
              color: inputValue ? colors.text : colors.mutedText,
              textAlign: isRTL ? "right" : "left",
            },
            customStyles?.input?.text,
          ]}
        >
          {inputValue || placeholder || labels.placeholder}
        </Text>
      </Pressable>

      {/* Modal */}
      <Modal
        visible={visible}
        transparent
        animationType="none"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={close}
      >
        <View
          style={[
            styles.overlay,
            {
              backgroundColor: colors.overlay,
              justifyContent: isSheet ? "flex-end" : "center",
              padding: isSheet ? 0 : 20,
            },
          ]}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={close} />

          <Animated.View
            style={[
              styles.animatedContainer,
              { opacity: isSheet ? 1 : opacity },
              isSheet
                ? {
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    transform: [{ translateY }],
                  }
                : { alignSelf: "center" },
            ]}
          >
            <View
              style={[
                styles.content,
                {
                  backgroundColor: colors.surface,
                  paddingBottom: contentBottomPadding,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                  borderBottomLeftRadius: isSheet ? 0 : 20,
                  borderBottomRightRadius: isSheet ? 0 : 20,
                },
                modalStyle,
              ]}
            >
              <Header
                title={getMonthTitle(currentMonth, calendarType, locale)}
                previousLabel={labels.previousMonth}
                nextLabel={labels.nextMonth}
                canGoPrevious={canMoveMonth(-1)}
                canGoNext={canMoveMonth(1)}
                showNavigationLabels={showNavigationLabels}
                colors={colors}
                customStyles={customStyles}
                onPrevious={() => handleMoveMonth(-1)}
                onNext={() => handleMoveMonth(1)}
                onTitlePress={() => {
                  setPickerYear(currentMonth.year);
                  setShowMonthYearPicker(!showMonthYearPicker);
                }}
              />

              {showMonthYearPicker ? (
                <MonthYearPicker
                  year={pickerYear}
                  currentMonth={currentMonth}
                  calendarType={calendarType}
                  locale={locale}
                  colors={colors}
                  customStyles={customStyles}
                  isMonthDisabled={(month) =>
                    isMonthOutOfRange(pickerYear, month)
                  }
                  onChangeYear={handleChangeYear}
                  onSelectMonth={handleSelectMonth}
                />
              ) : (
                <ScrollView
                  style={styles.calendarScroll}
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled
                >
                  {displayedMonths.map((month) => (
                    <CalendarMonth
                      key={`${month.year}-${month.month}`}
                      month={month}
                      calendarType={calendarType}
                      locale={locale}
                      mode={isRange ? "range" : "single"}
                      selection={draft}
                      today={today}
                      dayShape={dayShape}
                      colors={colors}
                      customStyles={customStyles}
                      showTitle={visibleMonths > 1}
                      showGrid={showGrid}
                      gridStyle={gridStyle}
                      isDateDisabled={isDisabledDate}
                      onDatePress={handleDatePress}
                      onTitlePress={() => openMonthYearPicker(month.year)}
                    />
                  ))}
                </ScrollView>
              )}

              {isRange && (
                <RangeSummary
                  draft={draft}
                  labels={labels}
                  calendarType={calendarType}
                  locale={locale}
                  colors={colors}
                  customStyles={customStyles}
                />
              )}

              {hasFooterButtons && (
                <Footer
                  confirmLabel={labels.confirm}
                  cancelLabel={labels.cancel}
                  confirmDisabled={confirmDisabled}
                  isRTL={isRTL}
                  colors={colors}
                  customStyles={customStyles}
                  onConfirm={handleConfirm}
                  onCancel={handleCancel}
                />
              )}
            </View>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
}

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const formatRangeValue = (
  { startDate, endDate }: DateRangeValue,
  calendarType: CalendarType,
  locale: DatePickerLocale,
): string => {
  const start = formatDate(startDate, calendarType, locale);
  const end = formatDate(endDate, calendarType, locale);

  return start || end ? `${start} - ${end}` : "";
};
