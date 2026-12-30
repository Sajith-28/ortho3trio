export type Claim = {
  id: string;
  group: string;
  text: string;
  verified: boolean;
  note?: string;
};

/** Content supplied in the project brief. `verified` tracks whether the clinic has confirmed it. */
export const claims: Claim[] = [
  { id: 'brand', group: 'Practice', text: 'Ortho3Trio', verified: true },
  { id: 'institution', group: 'Practice', text: 'Dr. Rela Institute & Medical Centre, Chromepet, Chennai', verified: true },
  { id: 'clinic-address', group: 'Contact', text: 'No. 7, CLC Works Road, Chromepet, Chennai 600044', verified: true },
  { id: 'clinic-phone', group: 'Contact', text: '+91 94448 53737', verified: true },
  { id: 'clinic-email', group: 'Contact', text: 'care@ortho3trio.com', verified: true },
  { id: 'clinic-hours', group: 'Contact', text: 'Monday-Saturday, 9:00 AM-8:00 PM', verified: true },
  { id: 'combined-experience', group: 'Practice metrics', text: '35+ years of combined surgical experience', verified: false },
  { id: 'surgery-volume', group: 'Practice metrics', text: '7,000+ successful surgeries', verified: false },
  { id: 'specialist-count', group: 'Practice metrics', text: '3 orthopaedic specialists', verified: false },
  { id: 'clinic-count', group: 'Practice metrics', text: '1 clinic in the Rela Hospital ecosystem', verified: false },
  { id: 'review-rating', group: 'Practice metrics', text: '4.9/5 from 500+ reviews on Google and Practo', verified: false },
  { id: 'patient-satisfaction', group: 'Practice metrics', text: '98% patient satisfaction', verified: false },
  { id: 'prakash-hours', group: 'Appointments', text: 'Dr. Prakash Ayyadurai: Mon-Sat, 9:30 AM-4:00 PM', verified: true },
  { id: 'parthasarathy-hours', group: 'Appointments', text: 'Dr. Parthasarathy Srinivasan: Mon-Sat, 9:00 AM-4:00 PM', verified: true },
  { id: 'gavaskar-hours', group: 'Appointments', text: 'Dr. Ashok S. Gavaskar: Mon-Sat, 10:00 AM-4:00 PM', verified: true },
  { id: 'prakash-profile', group: 'Specialist profile', text: 'Dr. Prakash Ayyadurai: credentials, clinical role, visiting professorship, focus areas, registry role, procedural counts, athletic background and techniques listed on the profile.', verified: false },
  { id: 'parthasarathy-profile', group: 'Specialist profile', text: 'Dr. Parthasarathy Srinivasan: credentials, 12+ years focused experience, 1,500+ spine surgeries, focus areas, fellowship, Total Spine founding and computer-navigation experience.', verified: false },
  { id: 'gavaskar-profile', group: 'Specialist profile', text: 'Dr. Ashok S. Gavaskar: credentials, clinical role, 20+ years practice, focus areas, Expertscape rankings, 2022 award, AO Trauma membership and surgical techniques.', verified: false },
  // Withheld from the site under the NMC guidelines of 6 Oct 2026 (comments are not shipped to visitors):
  // - Dr. Prakash: 4,000+ ACL reconstructions and 2,000+ shoulder dislocation repairs. Clause 8.1(iii), numbers of patients treated.
  // - Dr. Parthasarathy: 1,500+ spine surgeries. Clause 8.1(iii).
  // - Dr. Gavaskar: Expertscape rankings; 2022 Economic Times Healthcare Award for National Orthopedic Surgeon of the Year.
  //   Clause 8.1(ix): needs the method, date and awarding body, and must be independently verifiable.
  { id: 'sports-programmes', group: 'Services', text: 'Sports injury and arthroscopy procedures and synthetic ligament service details.', verified: false },
  { id: 'synthetic-ligament-claim', group: 'Services', text: 'Jewel ACL(TM) and InternalBrace were pioneered by Dr. Prakash in India and are reported to offer a faster recovery timeline for active patients.', verified: false },
  { id: 'spine-programmes', group: 'Services', text: 'Spine care, minimally invasive surgery, endoscopic surgery, day surgery, computer-navigation and length-of-stay claims.', verified: false },
  { id: 'joint-programmes', group: 'Services', text: 'Joint replacement, outpatient anterior-approach hip replacement, trauma, limb lengthening and computer-assisted hip replacement details.', verified: false },
  { id: 'service-guides', group: 'Services', text: 'General patient-education text on the service and About pages (overviews, common problems, warning signs, what to expect, what to bring, questions to ask), in src/content/guides.ts.', verified: false, note: 'Written from general orthopaedic knowledge around the listed services. Clinic to review the wording before publication.' },
  { id: 'patient-story-draft-1', group: 'Patient stories', text: 'Unpublished patient testimonial awaiting verification.', verified: false, note: 'Do not publish without a source link, patient consent and clinic approval.' },
  { id: 'patient-story-draft-2', group: 'Patient stories', text: 'Unpublished patient testimonial awaiting verification.', verified: false, note: 'Do not publish without a source link, patient consent and clinic approval.' },
  { id: 'patient-story-draft-3', group: 'Patient stories', text: 'Unpublished patient testimonial awaiting verification.', verified: false, note: 'Do not publish without a source link, patient consent and clinic approval.' },
];

export const verifiedClaims = claims.filter((claim) => claim.verified);
export const reviewClaims = claims.filter((claim) => !claim.verified);

export const doctors = [
  { name: 'Dr. Prakash Ayyadurai', slug: 'prakash-ayyadurai', hours: '9:30 AM-4:00 PM' },
  { name: 'Dr. Parthasarathy Srinivasan', slug: 'parthasarathy-srinivasan', hours: '9:00 AM-4:00 PM' },
  { name: 'Dr. Ashok S. Gavaskar', slug: 'ashok-s-gavaskar', hours: '10:00 AM-4:00 PM' },
] as const;

export const services = [
  { number: '01', name: 'Sports Injury & Arthroscopy', group: 'Sports Injury & Arthroscopy', slug: 'sports-injury-arthroscopy' },
  { number: '02', name: 'Synthetic Ligament Surgery', group: 'Sports Injury & Arthroscopy', slug: 'synthetic-ligament-surgery' },
  { number: '03', name: 'Spine Care & Spine Surgery', group: 'Spine Care & Surgery', slug: 'spine-care-surgery' },
  { number: '04', name: 'Minimally Invasive Spine Surgery', group: 'Spine Care & Surgery', slug: 'minimally-invasive-spine-surgery' },
  { number: '05', name: 'Joint Replacement & Trauma', group: 'Joint Replacement & Trauma', slug: 'joint-replacement-trauma' },
  { number: '06', name: 'Complex Orthopaedics', group: 'Joint Replacement & Trauma', slug: 'complex-orthopaedics' },
] as const;
