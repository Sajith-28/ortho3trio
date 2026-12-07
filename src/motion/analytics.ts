export type AnalyticsEvent = 'call_tap' | 'whatsapp_tap' | 'form_submit' | 'triage_use';

export function trackEvent(event: AnalyticsEvent, details?: Record<string, string>) {
  const measurementId = import.meta.env.VITE_ANALYTICS_ID;
  if (!measurementId || typeof window === 'undefined') return;
  const dataLayer = (window as Window & { dataLayer?: Record<string, unknown>[] }).dataLayer;
  dataLayer?.push({ event, ...details });
}
