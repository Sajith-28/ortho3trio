import type { ReactNode, SVGProps } from 'react';

export type IconName =
  | 'arrow' | 'arrowDown' | 'chevronLeft' | 'chevronRight' | 'play' | 'pause'
  | 'phone' | 'message' | 'mail' | 'pin' | 'clock' | 'calendar'
  | 'spine' | 'shoulder' | 'hip' | 'knee' | 'ankle'
  | 'sport' | 'joint' | 'care' | 'clipboard' | 'scan' | 'recovery'
  | 'check' | 'loader';

const paths: Record<IconName, ReactNode> = {
  arrow: <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>,
  arrowDown: <><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></>,
  chevronLeft: <path d="m15 6-6 6 6 6"/>,
  chevronRight: <path d="m9 6 6 6-6 6"/>,
  play: <path d="M8 6v12l10-6-10-6Z" fill="currentColor" stroke="none"/>,
  pause: <><rect x="7" y="6" width="3.5" height="12" rx="0.5" fill="currentColor" stroke="none"/><rect x="13.5" y="6" width="3.5" height="12" rx="0.5" fill="currentColor" stroke="none"/></>,
  phone: <path d="M7 3h3l2 5-2 1.5a14 14 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2A16 16 0 0 1 5 5c0-1.1.9-2 2-2Z"/>,
  message: <><path d="M20 11.5a7.5 7.5 0 0 1-11 6.7L4 20l1.3-4A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .7.4.7 1 1.3 1.7 1.7.3.2.5.2.7 0l.7-.7c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.5-1.2.7-2 .6-1-.1-2.2-.6-3.4-1.7-1.5-1.3-2.4-3-2.5-4.1-.1-.8.2-1.3.6-1.7Z"/></>,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="1"/><path d="m4 7 8 6 8-6"/></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="1"/><path d="M8 3v4M16 3v4M4 9h16"/></>,
  spine: <><path d="M12 3v18"/><path d="M9 5h6M8 8h8M9 11h6M8 14h8M9 17h6M10 20h4"/><circle cx="12" cy="8" r="1"/><circle cx="12" cy="14" r="1"/></>,
  shoulder: <><path d="M5 18c1-5 2-9 6-11 2-1 4-1 6 0 2 1 3 3 3 5"/><circle cx="16" cy="13" r="3"/><path d="M7 17h4"/></>,
  hip: <><path d="M8 4c1 4 1 6-1 9-1 2 0 5 2 7M16 4c-1 4-1 6 1 9 1 2 0 5-2 7"/><circle cx="12" cy="13" r="3"/></>,
  knee: <><path d="M8 3c2 4 1 6-1 8s-2 5 0 10M16 3c-2 4-1 6 1 8s2 5 0 10"/><circle cx="12" cy="12" r="3"/></>,
  ankle: <><path d="M9 3v10c0 2 1 3 3 4l4 2h-9c-1 0-2-1-2-2v-1c0-1 1-2 2-2h2"/><circle cx="12" cy="14" r="2"/></>,
  sport: <><path d="M7 4h10l3 5-4 4v7H8v-7L4 9l3-5Z"/><path d="m9 9 3 2 3-2"/></>,
  joint: <><circle cx="12" cy="12" r="3"/><path d="M12 3v6m0 6v6m9-9h-6m-6 0H3"/><circle cx="12" cy="3" r="1"/><circle cx="21" cy="12" r="1"/><circle cx="12" cy="21" r="1"/><circle cx="3" cy="12" r="1"/></>,
  care: <><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z"/><path d="M8 12h2l1.2-2.5 2 5 1.2-2.5H17"/></>,
  clipboard: <><rect x="5" y="5" width="14" height="16" rx="1"/><path d="M9 5V3h6v2M8 10h8M8 14h8M8 18h5"/></>,
  scan: <><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><path d="M7 12h10M9 9v6m6-6v6"/></>,
  recovery: <><path d="M4 13a8 8 0 0 0 14 4l2-2"/><path d="M20 9A8 8 0 0 0 6 5L4 7"/><path d="M16 15h4v4M4 5v4h4"/></>,
  check: <><path d="m5 12 4 4L19 6"/></>,
  loader: <><circle cx="12" cy="12" r="9" strokeDasharray="42 14"/><path d="M12 3a9 9 0 0 1 9 9"/></>,
};

type Props = SVGProps<SVGSVGElement> & { name: IconName };

export default function Icon({ name, ...props }: Props) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{paths[name]}</svg>;
}
