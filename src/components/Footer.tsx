import { Pressable, Text, View } from "react-native";

import { styles } from "../styles";
import type { DatePickerColors, DatePickerCustomStyles } from "../types";

interface FooterProps {
  confirmLabel?: string;
  cancelLabel?: string;
  confirmDisabled: boolean;
  isRTL: boolean;
  colors: DatePickerColors;
  customStyles?: DatePickerCustomStyles;
  onConfirm: () => void;
  onCancel: () => void;
}

export function Footer({
  confirmLabel,
  cancelLabel,
  confirmDisabled,
  isRTL,
  colors,
  customStyles,
  onConfirm,
  onCancel,
}: FooterProps) {
  return (
    <View
      style={[
        styles.footer,
        { flexDirection: isRTL ? "row-reverse" : "row" },
        customStyles?.footer?.container,
      ]}
    >
      {confirmLabel !== undefined && (
        <Pressable
          disabled={confirmDisabled}
          onPress={onConfirm}
          accessibilityRole="button"
          style={[
            styles.footerButton,
            {
              backgroundColor: confirmDisabled
                ? colors.disabled
                : colors.primary,
              borderColor: "transparent",
            },
            customStyles?.footer?.button,
          ]}
        >
          <Text
            style={[
              styles.footerButtonText,
              { color: colors.primaryText },
              customStyles?.footer?.buttonText,
            ]}
          >
            {confirmLabel}
          </Text>
        </Pressable>
      )}

      {cancelLabel !== undefined && (
        <Pressable
          onPress={onCancel}
          accessibilityRole="button"
          style={[
            styles.footerButton,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
            },
            customStyles?.footer?.button,
            customStyles?.footer?.cancelButton,
          ]}
        >
          <Text
            style={[
              styles.footerButtonText,
              { color: colors.text },
              customStyles?.footer?.buttonText,
              customStyles?.footer?.cancelText,
            ]}
          >
            {cancelLabel}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
