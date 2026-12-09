import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  // Input
  inputContainer: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  inputText: {
    flex: 1,
    fontSize: 14,
  },

  // Modal
  overlay: {
    flex: 1,
  },
  animatedContainer: {
    width: "100%",
    maxHeight: "90%",
  },
  content: {
    width: "100%",
    maxHeight: "100%",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
    alignSelf: "center",
  },

  // Header
  header: {
    flexDirection: "row",
    direction: "ltr",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 4,
  },
  navigationButton: {
    flex: 1,
    minWidth: 0,
    height: 40,
    paddingHorizontal: 2,
    justifyContent: "center",
    direction: "ltr",
  },
  previousNavigationButton: {
    alignItems: "flex-start",
    paddingLeft: 15,
  },
  nextNavigationButton: {
    alignItems: "flex-end",
    paddingRight: 15,
  },
  navigationButtonContent: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    flexWrap: "nowrap",
    direction: "ltr",
  },
  previousNavigationContent: {
    justifyContent: "flex-start",
  },
  nextNavigationContent: {
    justifyContent: "flex-end",
  },
  navigationArrow: {
    fontSize: 17,
    fontWeight: "600",
  },
  navigationText: {
    fontSize: 12,
    fontWeight: "500",
    flexShrink: 1,
  },
  headerTitle: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  headerTitleText: {
    fontSize: 16,
    fontWeight: "700",
    flexShrink: 1,
    textAlign: "center",
  },
  dropdownArrow: {
    fontSize: 14,
  },

  // Calendar
  calendarScroll: {
    flexShrink: 1,
    maxHeight: 430,
  },
  calendarContainer: {
    marginBottom: 12,
  },
  monthTitle: {
    alignItems: "center",
    marginBottom: 14,
  },
  monthTitleText: {
    fontSize: 17,
    fontWeight: "700",
  },
  daysGrid: {
    flexWrap: "wrap",
  },
  dayCell: {
    width: "14.2857%",
    height: 42,
    padding: 0,
    margin: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  weekdayText: {
    fontSize: 12,
    fontWeight: "600",
  },
  dayButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  dayText: {
    fontSize: 14,
    fontWeight: "500",
  },

  // Month / year picker
  monthYearContainer: {
    paddingVertical: 12,
  },
  yearNavigation: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 35,
    marginBottom: 20,
  },
  yearNavigationText: {
    fontSize: 22,
  },
  yearText: {
    fontSize: 18,
    fontWeight: "700",
  },
  monthGrid: {
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  monthItem: {
    width: "30%",
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginBottom: 10,
  },
  monthText: {
    fontSize: 12,
  },

  // Range summary
  rangeInfo: {
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
  },
  rangeInfoItem: {
    flex: 1,
    alignItems: "center",
    gap: 6,
  },
  rangeLabel: {
    fontSize: 11,
  },
  rangeValue: {
    fontSize: 13,
    fontWeight: "600",
  },
  rangeDivider: {
    width: 1,
    height: 32,
    marginHorizontal: 10,
  },

  // Footer
  footer: {
    gap: 10,
    marginTop: 18,
  },
  footerButton: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  footerButtonText: {
    fontSize: 14,
  },
});
