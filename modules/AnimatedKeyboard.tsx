import { PropsWithChildren } from 'react';
import { Animated, StyleSheet } from 'react-native';

import { useKeyboardHeight } from './useKeyboardHeight';

interface Props extends PropsWithChildren {
  includeBottomInset?: boolean;
}

export function AnimatedKeyboard({
  includeBottomInset = true,
  children,
}: Props) {
  const height = useKeyboardHeight({ includeBottomInset: includeBottomInset });

  return (
    <Animated.View style={[styles.flex, { paddingBottom: height }]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
