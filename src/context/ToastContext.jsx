import { useMemo } from 'react';
import {
  AnimatedToastStack,
  useAnimatedToastStack,
} from '@/components/motion/animated-toast-stack';
import { ToastContext } from '@/context/toast-context';

export function ToastProvider({ children }) {
  const stack = useAnimatedToastStack({
    defaultDuration: 3600,
    limit: 4,
  });

  const value = useMemo(
    () => ({
      showToast: stack.showToast,
      updateToast: stack.updateToast,
      dismissToast: stack.dismissToast,
      clearToasts: stack.clearToasts,
    }),
    [stack.showToast, stack.updateToast, stack.dismissToast, stack.clearToasts],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <AnimatedToastStack
        toasts={stack.toasts}
        onDismiss={stack.dismissToast}
        onPause={stack.pause}
        onResume={stack.resume}
        position="bottom-left"
        placement="fixed"
        maxVisible={4}
      />
    </ToastContext.Provider>
  );
}
