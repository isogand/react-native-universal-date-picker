# react-native-universal-date-picker

[![npm](https://img.shields.io/npm/v/react-native-universal-date-picker)](https://www.npmjs.com/package/react-native-universal-date-picker)
[![license](https://img.shields.io/npm/l/react-native-universal-date-picker)](./LICENSE)

A customizable date picker for React Native and Expo with first-class support for the **Jalaali (Persian / Shamsi)** calendar, alongside the Gregorian one.

## About

Most React Native date pickers only speak Gregorian. This one was built for apps that need a proper Persian calendar (RTL layout, Persian digits, Persian month and weekday names) and still works just as well for Gregorian, so a single component covers both.

- **One component, two calendars.** Switch between Jalaali and Gregorian with one prop.
- **Single date or date range**, in a bottom sheet or a centered modal.
- **Light, dark or system theme**, with colors, labels and every inner part overridable.
- **Rules for selectable days:** min / max dates, past / future toggles and an `isDateDisabled` callback.
- **Pure JavaScript.** No native modules, so it works with Expo (including Expo Go) and bare React Native.

## Install

```bash
npm install react-native-universal-date-picker react-native-safe-area-context
```

Requires `react-native >= 0.77`. `react-native-safe-area-context` is already included in Expo templates; it keeps the bottom sheet above the system navigation bar on Android.

## How it works

### A controlled component

`DatePicker` is controlled: you own the state and pass it in as `value`, and you get the new value back through `onChange`.

```tsx
import { useState } from "react";
import DatePicker, {
  CalendarType,
  type DateRangeValue,
} from "react-native-universal-date-picker";

export function Example() {
  const [date, setDate] = useState<Date | null>(null);
  const [range, setRange] = useState<DateRangeValue>({
    startDate: null,
    endDate: null,
  });

  return (
    <>
      <DatePicker
        value={date}
        onChange={setDate}
        calendarType={CalendarType.Jalaali}
      />

      <DatePicker mode="range" value={range} onChange={setRange} />
    </>
  );
}
```

- In `single` mode (the default) `value` is `Date | null`.
- In `range` mode `value` is `{ startDate, endDate }`, each a `Date | null`.
- Values are always plain JavaScript `Date` objects (Gregorian, at local midnight), **even in Jalaali mode**, so they can be sent straight to your API. The Jalaali calendar only affects what the user sees and picks.

### Draft, confirm and cancel

While the picker is open it works on a draft copy of the value. When that draft is committed to `onChange` depends on the labels you pass:

- **No `labels.confirm` / `labels.cancel` (default):** the selection is committed and the picker closes as soon as it is complete. For a single date that is one tap; for a range it is the tap on the end date.
- **With `labels.confirm` and/or `labels.cancel`:** a footer is shown. The value is committed only when the user presses confirm. Cancel restores the previous value.
- Tapping the dark area outside the sheet (or the Android back button) closes the picker **without** committing the draft.

### Range selection

The first tap sets the start date and the second tap sets the end date. Tapping a day before the start, or tapping again after a complete range, starts a new range. A range may start and end on the same day. The sheet shows a start / end summary, and the days in between are highlighted.

### Calendars

- **Jalaali** dates are converted with [`jalaali-js`](https://github.com/jalaali/jalaali-js). Month lengths (including leap years), month names and the first weekday of each month all come from the Jalaali calendar. The week starts on Saturday.
- **Gregorian** uses the built-in `Date`. The week starts on Sunday.
- RTL layout and Persian digits are used for the Jalaali calendar with `locale="fa"`. Use `locale="en"` for left-to-right layout and Latin digits.

### Which days can be selected

A day is disabled when it falls outside the allowed range or `isDateDisabled` returns `true`:

- The earliest day is `minDate`, or today when `allowPastDates` is `false` (the default).
- The latest day is `maxDate`, or today when `allowFutureDates` is `false`.
- Month navigation stops at the first and last allowed month, and the month / year picker greys out months outside that range.
- "Today" is recomputed every time the picker opens, so it stays correct if the app stays alive overnight.

### Look and feel

- `presentation` chooses between a bottom sheet (slides up, default) and a centered modal (fades in).
- `theme` picks the light or dark palette (`system` follows the device). `colors` overrides individual colors on top of it.
- `labels` are in Persian or English depending on `locale`; any label can be overridden.
- `styles` lets you override each part separately: `input`, `header`, `monthTitle`, `weekdays`, `days`, `monthYear`, `rangeInfo`, `footer`.
- On Android the sheet is drawn under the system navigation bar, so the bottom safe-area inset is added as padding automatically (override with `bottomInset`).

### Source layout

```
src/
  DatePicker.tsx          main component: state, selection logic, modal
  types.ts                public types and props
  constants.ts            default colors, labels, month and weekday names
  utils.ts                calendar conversion, month cells, formatting, range logic
  useSheetAnimation.ts    open / close animation for the sheet and modal
  styles.ts               default styles
  components/
    Header.tsx            month title and previous / next buttons
    CalendarMonth.tsx     one month grid (weekdays + days)
    DayCell.tsx           a single day, including range highlight
    MonthYearPicker.tsx   quick month / year picker
    RangeSummary.tsx      start / end summary for range mode
    Footer.tsx            confirm / cancel buttons
```

## Examples

The snippets below assume `date` and `range` come from `useState`, as in the quick start.

<table>
<tr>
<td valign="top">

**Single date (Jalaali)**

```tsx
<DatePicker
  value={date}
  onChange={setDate}
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/single.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Gregorian calendar in English**

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  calendarType={CalendarType.Gregorian}
  locale="en"
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/gregorian.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Date range** (committed as soon as the end date is picked)

```tsx
<DatePicker
  mode="range"
  value={range}
  onChange={setRange}
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/range.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Range with confirm / cancel**

```tsx
<DatePicker
  mode="range"
  value={range}
  onChange={setRange}
  labels={{ confirm: "تأیید", cancel: "لغو" }}
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/range-confirm.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Dark theme**

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  theme="dark"
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/dark.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Centered modal**

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  presentation="modal"
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/modal.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Custom colors and square days**

```tsx
<DatePicker
  mode="range"
  value={range}
  onChange={setRange}
  dayShape="square"
  colors={{
    primary: "#7C3AED",
    primaryText: "#FFFFFF",
    rangeBackground: "#EDE9FE",
  }}
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/custom-colors.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Grid lines**

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  showGrid
  gridStyle={{
    borderColor: "#D1D5DB",
    borderWidth: 1,
  }}
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/grid.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Multiple months**

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  visibleMonths={4}
  allowPastDates
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/multi-months.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Min / max dates**

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  minDate={new Date(Date.now() - 10 * 86400000)}
  maxDate={new Date(Date.now() + 30 * 86400000)}
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/min-max.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Disable specific days**

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  isDateDisabled={(day) => day.getDay() === 5}
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/disabled-days.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Month / year picker**

Tap the month title in the header to jump to another month or year. Months outside the allowed range are disabled.

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/month-picker.png" width="220" />
</td>
</tr>
<tr>
<td valign="top">

**Fully styled**

```tsx
<DatePicker
  mode="range"
  value={range}
  onChange={setRange}
  visibleMonths={2}
  allowPastDates
  labels={{ confirm: "تأیید", cancel: "لغو" }}
  colors={{
    primary: "#E11D74",
    rangeBackground: "#FCE7F3",
    text: "#4A044E",
    surface: "#FFFBFE",
  }}
  modalStyle={{
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  }}
  styles={{
    header: {
      container: { backgroundColor: "#FCE7F3", borderRadius: 14 },
    },
    footer: {
      button: { height: 52, borderRadius: 999 },
    },
  }}
/>
```

</td>
<td width="240" align="center">
<img src="https://raw.githubusercontent.com/isogand/react-native-universal-date-picker/main/docs/images/styled.png" width="220" />
</td>
</tr>
</table>

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `value` / `onChange` | `Date \| null` (single) or `{ startDate, endDate }` (range) | required |
| `mode` | `"single" \| "range"` | `"single"` |
| `calendarType` | `CalendarType.Jalaali \| CalendarType.Gregorian` | `Jalaali` |
| `locale` | `"fa" \| "en"` | `"fa"` |
| `presentation` | `"bottom-sheet" \| "modal"` | `"bottom-sheet"` |
| `theme` | `"light" \| "dark" \| "system"` | `"system"` |
| `minDate` / `maxDate` | `Date` | – |
| `allowPastDates` / `allowFutureDates` | `boolean` | `false` / `true` |
| `isDateDisabled` | `(date: Date) => boolean` | – |
| `visibleMonths` | `number` | `1` |
| `dayShape` | `"circle" \| "square"` | `"circle"` |
| `showGrid` / `gridStyle` | `boolean` / `{ borderColor, borderWidth }` | `false` |
| `showNavigationLabels` | `boolean` | `true` |
| `closeAnimationDuration` | `number` (ms) | `220` |
| `placeholder`, `disabled`, `testID` | | |
| `labels` | `Partial<DatePickerLabels>` | Persian / English by `locale` |
| `colors` | `Partial<DatePickerColors>` | light / dark palette |
| `styles` | per-part overrides: `input`, `header`, `monthTitle`, `weekdays`, `days`, `monthYear`, `rangeInfo`, `footer` | – |
| `containerStyle`, `inputStyle`, `modalStyle` | `StyleProp<ViewStyle>` | – |
| `bottomInset` | `number` (extra bottom space for the sheet) | safe-area bottom inset |
| `onOpen`, `onClose` | `() => void` | – |

### Labels

`placeholder`, `startDate`, `endDate`, `chooseEndDate`, `previousMonth`, `nextMonth`, `confirm`, `cancel`.
`startDate` / `endDate` are the start / end captions of the range summary, and `chooseEndDate` is shown until an end date is picked.

### Colors

`primary`, `primaryText`, `rangeBackground`, `text`, `mutedText`, `border`, `surface`, `background`, `disabled`, `overlay`.

## Notes

- On Android the sheet is drawn under the system navigation bar. The picker adds the bottom safe-area inset automatically; if it still looks cramped on some device, set `bottomInset`.
- The Jalaali calendar starts the week on Saturday, the Gregorian one on Sunday.
- RTL layout and Persian digits are used for the Jalaali calendar with `locale="fa"`.

## License

MIT
