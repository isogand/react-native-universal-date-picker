import { useRef, useState } from "react";
import { Animated, Dimensions, Easing, Platform } from "react-native";

import type { DatePickerPresentation } from "./types";

interface Options {
  presentation: DatePickerPresentation;
  duration: number;
  /** Called once the close animation has finished and the modal is hidden. */
  onHidden?: () => void;
}

const getWindowHeight = () => Dimensions.get("window").height;

/**
 * Owns the modal visibility and its open / close animation:
 * a slide-up for the bottom sheet and a fade for the centered modal.
 */
export function useSheetAnimation({
  presentation,
  duration,
  onHidden,
}: Options) {
  const isSheet = presentation === "bottom-sheet";

  const [visible, setVisible] = useState(false);
  const [translateY] = useState(() => new Animated.Value(0));
  const [opacity] = useState(() => new Animated.Value(0));

  const visibleRef = useRef(false);
  const closingRef = useRef(false);

  const animateTo = (value: Animated.Value, toValue: number) =>
    Animated.timing(value, {
      toValue,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== "web",
    });

  /** Returns `false` when the picker is already open or closing. */
  const open = (prepare?: () => void): boolean => {
    if (visibleRef.current || closingRef.current) return false;

    visibleRef.current = true;

    translateY.setValue(isSheet ? getWindowHeight() : 0);
    opacity.setValue(0);

    prepare?.();
    setVisible(true);

    requestAnimationFrame(() => {
      if (isSheet) {
        animateTo(translateY, 0).start();
      } else {
        animateTo(opacity, 1).start();
      }
    });

    return true;
  };

  const close = () => {
    if (!visibleRef.current || closingRef.current) return;

    closingRef.current = true;

    const animation = isSheet
      ? animateTo(translateY, getWindowHeight())
      : animateTo(opacity, 0);

    animation.start(({ finished }) => {
      if (finished) {
        visibleRef.current = false;
        setVisible(false);
        onHidden?.();
      }

      closingRef.current = false;
    });
  };

  return {
    visible,
    translateY,
    opacity,
    open,
    close,
    isClosing: () => closingRef.current,
  };
}
