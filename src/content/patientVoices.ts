export type PatientVoice = {
  quote: string;
  attribution: string;
  reviewUrl: string;
  claimId: string;
  consentGiven: boolean;
  clinicApproved: boolean;
};

// Keep empty until the clinic supplies a real review link and records consent and approval.
export const patientVoices: readonly PatientVoice[] = [];
