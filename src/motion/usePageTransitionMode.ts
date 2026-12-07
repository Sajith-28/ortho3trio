import { useContext } from 'react';
import { PageTransitionContext } from './pageTransitionContext';

export function usePageTransitionMode() {
  return useContext(PageTransitionContext);
}
