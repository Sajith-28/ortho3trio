import { useContext } from 'react';
import { ReducedMotionContext } from './reducedMotionContext';

export function useReducedMotion() {
  const context = useContext(ReducedMotionContext);
  if (!context) throw new Error('useReducedMotion must be used inside ReducedMotionProvider');
  return context;
}
