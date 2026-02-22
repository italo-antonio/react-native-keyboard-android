import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { PostForm } from './modules/PostForm';
import { AnimatedKeyboard } from './modules/AnimatedKeyboard';

function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreansets = useSafeAreaInsets();

  return (
    <AnimatedKeyboard includeBottomInset={false}>
      <PostForm insets={safeAreansets} />;
    </AnimatedKeyboard>
  );
}

export default App;
