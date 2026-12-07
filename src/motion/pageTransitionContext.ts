import { createContext } from 'react';

export type PageTransitionMode = { supportsViewTransitions: boolean };

export const PageTransitionContext = createContext<PageTransitionMode>({ supportsViewTransitions: false });
