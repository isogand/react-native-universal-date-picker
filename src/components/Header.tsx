import { Pressable, Text, View } from "react-native";

import { styles } from "../styles";
import type { DatePickerColors, DatePickerCustomStyles } from "../types";

const ARROWS = { previous: "‹", next: "›" } as const;

interface NavigationButtonProps {
  direction: keyof typeof ARROWS;
  label: string;
  showLabel: boolean;
  disabled: boolean;
  colors: DatePickerColors;
  customStyles?: DatePickerCustomStyles;
  onPress: () => void;
}

function NavigationButton({
  direction,
  label,
  showLabel,
  disabled,
  colors,
  customStyles,
  onPress,
}: NavigationButtonProps) {
  const isPrevious = direction === "previous";
  const color = disabled ? colors.disabled : colors.text;

  const arrow = (
    <Text
      style={[
        styles.navigationArrow,
        { color },
        customStyles?.header?.navigationArrow,
      ]}
    >
      {ARROWS[direction]}
    </Text>
  );

  const text = showLabel ? (
    <Text
      numberOfLines={1}
      style={[
        styles.navigationText,
        { color },
        customStyles?.header?.navigationText,
      ]}
    >
      {label}
    </Text>
  ) : null;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[
        styles.navigationButton,
        isPrevious
          ? styles.previousNavigationButton
          : styles.nextNavigationButton,
        customStyles?.header?.navigationButton,
      ]}
    >
      <View
        style={[
          styles.navigationButtonContent,
          isPrevious
            ? styles.previousNavigationContent
            : styles.nextNavigationContent,
        ]}
      >
        {isPrevious ? arrow : text}
        {isPrevious ? text : arrow}
      </View>
    </Pressable>
  );
}

interface HeaderProps {
  title: string;
  previousLabel: string;
  nextLabel: string;
  canGoPrevious: boolean;
  canGoNext: boolean;
  showNavigationLabels: boolean;
  colors: DatePickerColors;
  customStyles?: DatePickerCustomStyles;
  onPrevious: () => void;
  onNext: () => void;
  onTitlePress: () => void;
}

export function Header({
  title,
  previousLabel,
  nextLabel,
  canGoPrevious,
  canGoNext,
  showNavigationLabels,
  colors,
  customStyles,
  onPrevious,
  onNext,
  onTitlePress,
}: HeaderProps) {
  return (
    <View style={[styles.header, customStyles?.header?.container]}>
      <NavigationButton
        direction="previous"
        label={previousLabel}
        showLabel={showNavigationLabels}
        disabled={!canGoPrevious}
        colors={colors}
        customStyles={customStyles}
        onPress={onPrevious}
      />

      <Pressable
        onPress={onTitlePress}
        accessibilityRole="button"
        style={styles.headerTitle}
      >
        <Text
          numberOfLines={1}
          style={[
            styles.headerTitleText,
            { color: colors.text },
            customStyles?.header?.title,
          ]}
        >
          {title}
        </Text>

        <Text
          style={[
            styles.dropdownArrow,
            { color: colors.mutedText },
            customStyles?.header?.dropdownArrow,
          ]}
        >
          ▾
        </Text>
      </Pressable>

      <NavigationButton
        direction="next"
        label={nextLabel}
        showLabel={showNavigationLabels}
        disabled={!canGoNext}
        colors={colors}
        customStyles={customStyles}
        onPress={onNext}
      />
    </View>
  );
}
