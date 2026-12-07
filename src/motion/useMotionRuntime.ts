import { useContext } from 'react';
import { RuntimeContext } from './runtimeContext';

export function useMotionRuntime() {
  const context = useContext(RuntimeContext);
  if (!context) throw new Error('useMotionRuntime must be used inside MotionRuntimeProvider');
  return context;
}
