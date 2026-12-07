import { doctors, services } from './claims';

export const locations = [{
  name: 'Dr. Rela Institute & Medical Centre',
  address: 'No. 7, CLC Works Road, Chromepet, Chennai 600044',
  hours: 'Monday-Saturday, 9:00 AM-8:00 PM',
}] as const;

export const socials: { name: string; url: string }[] = [];

// TODO: Replace the supplied studio, candid and outdoor images with matched professional headshots.
export const doctorProfiles = [
  {
    ...doctors[0],
    image: `${import.meta.env.BASE_URL}images/doctors/prakash-ayyadurai.webp`,
    imageAlt: 'Portrait of Dr. Prakash Ayyadurai',
    imagePosition: 'center 22%',
    title: 'Arthroscopy & Sports Medicine',
    role: 'Clinical Lead of Arthroscopy & Sports Medicine at Dr. Rela Institute & Medical Centre; Visiting Professor at Sri Ramachandra Centre for Sports Science.',
    credentials: ['MS (Orth)', 'Fellowship in Arthroscopy & Sports Medicine (Germany & USA)'],
    focus: 'Knee, shoulder, ankle, wrist and hip arthroscopy and ligament reconstruction; personalised ACL/PCL reconstruction; shoulder arthroscopy and instability repair.',
    achievements: ['Co-convener of the Indian Ligament Registry', '4,000+ ACL reconstructions and 2,000+ shoulder dislocation repairs', 'State-level field hockey and marathons', 'Work with synthetic ligament surgery and InSpace balloon implants'],
  },
  {
    ...doctors[1],
    image: `${import.meta.env.BASE_URL}images/doctors/parthasarathy-srinivasan.webp`,
    imageAlt: 'Portrait of Dr. Parthasarathy Srinivasan',
    imagePosition: 'center 20%',
    title: 'Spine Surgery',
    role: 'Spine surgeon focused on minimally invasive and endoscopic methods where appropriate.',
    credentials: ['D.Ortho', 'DNB (Ortho)', 'FNB (Spine Surgery)', 'MNAMS'],
    focus: 'Minimally invasive and endoscopic spine surgery; spinal deformity.',
    achievements: ['12+ years of focused experience; 1,500+ spine surgeries', '2009 APOA DePuy Spine Travelling Fellowship', 'Founded Total Spine', 'Experience with computer-navigated procedures'],
  },
  {
    ...doctors[2],
    image: `${import.meta.env.BASE_URL}images/doctors/ashok-s-gavaskar.webp`,
    imageAlt: 'Portrait of Dr. Ashok S. Gavaskar',
    imagePosition: 'center 18%',
    title: 'Joint Replacement & Trauma',
    role: 'Clinical Lead of the Institute of Orthopaedics and Trauma at Rela Hospital; highlights revision joint replacements and complex pelvic trauma.',
    credentials: ['MS (Orth)', 'FRCS (Glasg)', 'FACS'],
    focus: 'Hip, knee and shoulder replacement; trauma care and hip trauma reconstruction.',
    achievements: ['20+ years of practice', 'Expertscape rankings', '2022 Economic Times Healthcare Award for National Orthopedic Surgeon of the Year', 'Member of the AO Trauma Asia-Pacific Expert Group', 'Expertise in minimally invasive anterior-approach hip replacement'],
  },
] as const;

const serviceImagesBase = `${import.meta.env.BASE_URL}images/services/`;

export const serviceCategories = [
  {
    number: '01',
    slug: 'sports-injury-arthroscopy',
    name: 'Sports Injury & Arthroscopy',
    image: `${serviceImagesBase}sports-injury-arthroscopy.webp`,
    imageSrcSet: `${serviceImagesBase}sports-injury-arthroscopy-800.webp 800w, ${serviceImagesBase}sports-injury-arthroscopy.webp 1200w`,
    imageAlt: 'Orthopaedic clinician examining an active adult patient’s knee joint stability in a daylight clinic room.',
    lead: doctorProfiles[0],
    regions: ['shoulder', 'knee', 'ankle'] as const,
    procedures: [
      {
        name: 'Sports Injury & Arthroscopy',
        detail: 'ACL/PCL and multi-ligament reconstruction; shoulder arthroscopy and rotator cuff repair; cartilage restoration and sports rehabilitation.',
        slug: 'sports-injury-arthroscopy',
        region: 'knee' as const,
        image: `${serviceImagesBase}sports-injury-arthroscopy.webp`,
        imageSrcSet: `${serviceImagesBase}sports-injury-arthroscopy-800.webp 800w, ${serviceImagesBase}sports-injury-arthroscopy.webp 1200w`,
        imageAlt: 'Orthopaedic clinician examining an active adult patient’s knee joint stability in a daylight clinic room.',
      },
      {
        name: 'Synthetic Ligament Surgery',
        detail: 'Jewel ACL(TM) and InternalBrace. The site says this approach was pioneered by Dr. Prakash in India and is reported to offer a faster recovery timeline for active patients.',
        slug: 'synthetic-ligament-surgery',
        region: 'knee' as const,
        image: `${serviceImagesBase}synthetic-ligament-surgery.webp`,
        imageSrcSet: `${serviceImagesBase}synthetic-ligament-surgery-800.webp 800w, ${serviceImagesBase}synthetic-ligament-surgery.webp 1200w`,
        imageAlt: 'Athletic patient wearing a hinged knee brace performing a guided ligament rehabilitation exercise with a physiotherapist.',
      },
    ],
  },
  {
    number: '02',
    slug: 'spine-care-surgery',
    name: 'Spine Care & Surgery',
    image: `${serviceImagesBase}spine-care-surgery.webp`,
    imageSrcSet: `${serviceImagesBase}spine-care-surgery-800.webp 800w, ${serviceImagesBase}spine-care-surgery.webp 1200w`,
    imageAlt: 'Spine specialist reviewing a sagittal spinal MRI alongside an anatomical spine model in a hospital consultation room.',
    lead: doctorProfiles[1],
    regions: ['spine'] as const,
    procedures: [
      {
        name: 'Spine Care & Spine Surgery',
        detail: 'Disc surgery and replacement; minimally invasive and endoscopic surgery; spinal fracture and deformity correction.',
        slug: 'spine-care-surgery',
        region: 'spine' as const,
        image: `${serviceImagesBase}spine-care-surgery.webp`,
        imageSrcSet: `${serviceImagesBase}spine-care-surgery-800.webp 800w, ${serviceImagesBase}spine-care-surgery.webp 1200w`,
        imageAlt: 'Spine specialist reviewing a sagittal spinal MRI alongside an anatomical spine model in a hospital consultation room.',
      },
      {
        name: 'Minimally Invasive Spine Surgery',
        detail: 'Smaller incisions and less muscle damage; day surgery or a 24-hour stay; computer-navigated surgery; used where clinically appropriate.',
        slug: 'minimally-invasive-spine-surgery',
        region: 'spine' as const,
        image: `${serviceImagesBase}minimally-invasive-spine-surgery.webp`,
        imageSrcSet: `${serviceImagesBase}minimally-invasive-spine-surgery-800.webp 800w, ${serviceImagesBase}minimally-invasive-spine-surgery.webp 1200w`,
        imageAlt: 'Spine surgeon reviewing multi-planar and 3D computer-navigated spine imaging on a surgical planning monitor.',
      },
    ],
  },
  {
    number: '03',
    slug: 'joint-replacement-trauma',
    name: 'Joint Replacement & Trauma',
    image: `${serviceImagesBase}joint-replacement-trauma.webp`,
    imageSrcSet: `${serviceImagesBase}joint-replacement-trauma-800.webp 800w, ${serviceImagesBase}joint-replacement-trauma.webp 1200w`,
    imageAlt: 'Older adult patient walking steadily during post-operative physiotherapy rehabilitation alongside a clinician.',
    lead: doctorProfiles[2],
    regions: ['hip', 'knee', 'shoulder'] as const,
    procedures: [
      {
        name: 'Joint Replacement & Trauma',
        detail: 'Total and revision hip, knee and shoulder replacement; outpatient anterior-approach hip replacement; trauma and fracture reconstruction.',
        slug: 'joint-replacement-trauma',
        region: 'hip' as const,
        image: `${serviceImagesBase}joint-replacement-trauma.webp`,
        imageSrcSet: `${serviceImagesBase}joint-replacement-trauma-800.webp 800w, ${serviceImagesBase}joint-replacement-trauma.webp 1200w`,
        imageAlt: 'Older adult patient walking steadily during post-operative physiotherapy rehabilitation alongside a clinician.',
      },
      {
        name: 'Complex Orthopaedics',
        detail: 'Limb lengthening and deformity correction; computer-assisted hip replacement; complex cases referred from elsewhere.',
        slug: 'complex-orthopaedics',
        region: 'hip' as const,
        image: `${serviceImagesBase}complex-orthopaedics.webp`,
        imageSrcSet: `${serviceImagesBase}complex-orthopaedics-800.webp 800w, ${serviceImagesBase}complex-orthopaedics.webp 1200w`,
        imageAlt: 'Senior orthopaedic surgeon reviewing a pelvic and hip alignment radiograph with an adult patient.',
      },
    ],
  },
] as const;

export const patientJourney = [
  { number: '01', title: 'Consult', text: 'Specialist assessment' },
  { number: '02', title: 'Diagnose', text: 'Imaging and biomechanical analysis' },
  { number: '03', title: 'Plan', text: 'A tailored treatment roadmap' },
  { number: '04', title: 'Treat', text: 'Evidence-based intervention' },
  { number: '05', title: 'Recover', text: 'Guided physiotherapy' },
] as const;

// Keep unpublished until the clinic supplies real source links and records consent and approval.
export const patientStories: readonly { name: string; detail?: string; source: string; quote: string; claimId: string }[] = [];

export const faqs = [
  { question: 'Do I need surgery?', answer: 'Not every orthopaedic concern needs surgery. A qualified doctor can assess your symptoms, examination and any relevant investigations, then discuss suitable options. Your surgeon will advise after assessment.' },
  { question: 'How do I know which surgeon to see?', answer: 'The practice brings together specialists in spine care, sports injury and arthroscopy, and joint replacement and trauma. If you are unsure, choose “Not Sure - Help Me Choose” on the appointment form and the team can help direct your enquiry.' },
  { question: 'What should I bring to my first visit?', answer: 'Bring previous scans and reports, a current medication list and identification. You can also note the questions you want to discuss.' },
  { question: 'How long is recovery after ACL reconstruction, knee replacement or disc surgery?', answer: 'Recovery varies by patient and procedure. The expected plan and timing can be discussed at consultation; your surgeon will advise after assessment. Outcomes vary.' },
  { question: 'Can I get a second opinion?', answer: 'Yes. The team welcomes second-opinion enquiries. Bring your previous reports and imaging so the doctor can review them with you.' },
  { question: 'How do I book?', answer: 'Call +91 94448 53737 or send an appointment request through the contact page. The team will call you to confirm your appointment during working hours.' },
  { question: 'Where is the clinic?', answer: 'Ortho3Trio consults at Dr. Rela Institute & Medical Centre, No. 7, CLC Works Road, Chromepet, Chennai 600044.' },
] as const;

export const trustMetrics = [
  { value: '35+', label: 'years of combined surgical experience', claimId: 'combined-experience' },
  { value: '7,000+', label: 'successful surgeries', claimId: 'surgery-volume' },
  { value: '98%', label: 'patient satisfaction', claimId: 'patient-satisfaction' },
  { value: '4.9/5', label: 'from 500+ reviews', claimId: 'review-rating' },
] as const;

export const serviceList = services;
