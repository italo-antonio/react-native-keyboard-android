import { useCallback, useEffect, useRef } from 'react';
import {
  KeyboardEvent,
  Animated,
  Keyboard,
  Easing,
  Platform,
  KeyboardEventName,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const iOSPlatform = Platform.OS === 'ios';
const showEvent: KeyboardEventName = iOSPlatform
  ? 'keyboardWillShow'
  : 'keyboardDidShow';
const hideEvent: KeyboardEventName = iOSPlatform
  ? 'keyboardWillHide'
  : 'keyboardDidHide';
const ANIMATION_DURATION = 220;
const ANDROID_KEYBOARD_HIDE_THRESHOLD = 50;

interface Props {
  includeBottomInset: boolean;
}

export function useKeyboardHeight({ includeBottomInset }: Props) {
  const { bottom: insetBottom } = useSafeAreaInsets();
  const bottom = useRef(new Animated.Value(0)).current;

  const animateTo = useCallback(
    (value: number) => {
      Animated.timing(bottom, {
        toValue: value,
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        easing: Easing.out(Easing.cubic),
      }).start();
    },
    [bottom],
  );

  useEffect(() => {
    const resolveShowHeight = (e: KeyboardEvent) => {
      const kHeight = e?.endCoordinates?.height ?? 0;
      if (!kHeight) return 0;

      if (iOSPlatform) return kHeight;

      return kHeight + (includeBottomInset ? insetBottom : 0);
    };

    const resolveHideHeight = (e: KeyboardEvent) => {
      if (iOSPlatform) return 0;

      const kHeight = e?.endCoordinates?.height ?? 0;
      if (kHeight > 0 && kHeight < ANDROID_KEYBOARD_HIDE_THRESHOLD) return 0;

      return kHeight;
    };

    const showListener = Keyboard.addListener(showEvent, e => {
      animateTo(resolveShowHeight(e));
    });
    const hideListener = Keyboard.addListener(hideEvent, e => {
      animateTo(resolveHideHeight(e));
    });

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, [includeBottomInset, insetBottom, animateTo]);

  return bottom;
}
