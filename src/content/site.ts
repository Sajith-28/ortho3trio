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
    summary: 'Treats sports and activity injuries of the knee, shoulder, ankle, wrist and hip, using arthroscopic (keyhole) surgery and ligament reconstruction where needed.',
    treatmentFocus: [
      'ACL and PCL ligament reconstruction, planned for each patient',
      'Shoulder arthroscopy and repair for shoulder instability',
      'Arthroscopy of the knee, shoulder, ankle, wrist and hip',
      'Synthetic ligament surgery for suitable active patients',
    ],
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
    summary: 'Treats conditions of the spine, including disc problems, spinal fractures and spinal deformity, using minimally invasive and endoscopic surgery where appropriate.',
    treatmentFocus: [
      'Minimally invasive and endoscopic spine surgery',
      'Disc surgery and disc replacement',
      'Spinal deformity and spinal fracture correction',
      'Computer-navigated spine procedures',
    ],
    achievements: ['12+ years of focused experience; 1,500+ spine surgeries', '2009 APOA DePuy Spine Travelling Fellowship', 'Founded Total Spine', 'Experience with computer-navigated procedures'],
  },
  {
    ...doctors[2],
    image: `${import.meta.env.BASE_URL}images/doctors/ashok-s-gavaskar.webp`,
    imageAlt: 'Portrait of Dr. Ashok S. Gavaskar',
    imagePosition: 'center 18%',
    title: 'Joint Replacement & Trauma',
    role: 'Clinical Lead of the Institute of Orthopaedics and Trauma at Rela Hospital, with a focus on revision joint replacement and complex pelvic trauma.',
    credentials: ['MS (Orth)', 'FRCS (Glasg)', 'FACS'],
    focus: 'Hip, knee and shoulder replacement; trauma care and hip trauma reconstruction.',
    summary: 'Treats worn or damaged hip, knee and shoulder joints with joint replacement, and leads care for fractures and complex trauma, including pelvic and hip injuries.',
    treatmentFocus: [
      'Total hip, knee and shoulder replacement',
      'Revision (repeat) joint replacement',
      'Minimally invasive anterior-approach hip replacement',
      'Fracture care, complex pelvic trauma and hip trauma reconstruction',
    ],
    achievements: ['20+ years of practice', 'Expertscape rankings', '2022 Economic Times Healthcare Award for National Orthopedic Surgeon of the Year', 'Member of the AO Trauma Asia-Pacific Expert Group', 'Expertise in minimally invasive anterior-approach hip replacement'],
  },
] as const;

const serviceImagesBase = `${import.meta.env.BASE_URL}images/services/`;

export const serviceCategories = [
  {
    number: '01',
    slug: 'sports-injury-arthroscopy',
    name: 'Sports Injury & Arthroscopy',
    summary: 'Ligament, cartilage and joint injuries of the knee, shoulder and ankle, treated with arthroscopy and ligament reconstruction.',
    image: `${serviceImagesBase}sports-injury-arthroscopy.webp`,
    imageSrcSet: `${serviceImagesBase}sports-injury-arthroscopy-800.webp 800w, ${serviceImagesBase}sports-injury-arthroscopy.webp 1200w`,
    imageAlt: 'Orthopaedic clinician examining an active adult patient’s knee joint stability in a daylight clinic room.',
    lead: doctorProfiles[0],
    regions: ['shoulder', 'knee', 'ankle'] as const,
    procedures: [
      {
        name: 'Sports Injury & Arthroscopy',
        summary: 'Assessment and treatment of ligament, cartilage and joint injuries from sport or everyday activity, including arthroscopic (keyhole) surgery where needed.',
        includes: ['ACL, PCL and multi-ligament reconstruction', 'Shoulder arthroscopy and rotator cuff repair', 'Cartilage restoration', 'Sports rehabilitation'],
        audience: 'Athletes and active adults with knee, shoulder or ankle injuries.',
        slug: 'sports-injury-arthroscopy',
        region: 'knee' as const,
        image: `${serviceImagesBase}sports-injury-arthroscopy.webp`,
        imageSrcSet: `${serviceImagesBase}sports-injury-arthroscopy-800.webp 800w, ${serviceImagesBase}sports-injury-arthroscopy.webp 1200w`,
        imageAlt: 'Orthopaedic clinician examining an active adult patient’s knee joint stability in a daylight clinic room.',
      },
      {
        name: 'Synthetic Ligament Surgery',
        summary: 'Ligament reconstruction using synthetic ligament systems, Jewel ACL™ and InternalBrace, for suitable patients.',
        includes: ['Jewel ACL™ synthetic ligament reconstruction', 'InternalBrace ligament surgery', 'Suitability checked at consultation'],
        audience: 'Active patients with ligament injuries, where suitable after assessment.',
        note: 'According to the practice, Dr. Prakash pioneered this approach in India, and it is reported to offer a faster recovery timeline for active patients. Outcomes vary.',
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
    summary: 'Disc problems, spinal fractures and spinal deformity, with minimally invasive options where appropriate.',
    image: `${serviceImagesBase}spine-care-surgery.webp`,
    imageSrcSet: `${serviceImagesBase}spine-care-surgery-800.webp 800w, ${serviceImagesBase}spine-care-surgery.webp 1200w`,
    imageAlt: 'Spine specialist reviewing a sagittal spinal MRI alongside an anatomical spine model in a hospital consultation room.',
    lead: doctorProfiles[1],
    regions: ['spine'] as const,
    procedures: [
      {
        name: 'Spine Care & Spine Surgery',
        summary: 'Assessment and surgical treatment for disc problems, spinal fractures and spinal deformity.',
        includes: ['Disc surgery and disc replacement', 'Minimally invasive and endoscopic surgery', 'Spinal fracture treatment', 'Spinal deformity correction'],
        audience: 'Patients with back or neck problems who need a spine specialist’s assessment.',
        slug: 'spine-care-surgery',
        region: 'spine' as const,
        image: `${serviceImagesBase}spine-care-surgery.webp`,
        imageSrcSet: `${serviceImagesBase}spine-care-surgery-800.webp 800w, ${serviceImagesBase}spine-care-surgery.webp 1200w`,
        imageAlt: 'Spine specialist reviewing a sagittal spinal MRI alongside an anatomical spine model in a hospital consultation room.',
      },
      {
        name: 'Minimally Invasive Spine Surgery',
        summary: 'Spine surgery through smaller incisions with less muscle damage, used where clinically appropriate.',
        includes: ['Smaller incisions and less muscle damage', 'Day surgery or a 24-hour stay, where suitable', 'Computer-navigated surgery'],
        audience: 'Patients whose spine condition may suit a less invasive approach, decided after assessment.',
        note: 'Length of stay and recovery depend on the procedure and the patient. Outcomes vary.',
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
    summary: 'Hip, knee and shoulder replacement, revision surgery, fracture care and complex cases.',
    image: `${serviceImagesBase}joint-replacement-trauma.webp`,
    imageSrcSet: `${serviceImagesBase}joint-replacement-trauma-800.webp 800w, ${serviceImagesBase}joint-replacement-trauma.webp 1200w`,
    imageAlt: 'Older adult patient walking steadily during post-operative physiotherapy rehabilitation alongside a clinician.',
    lead: doctorProfiles[2],
    regions: ['hip', 'knee', 'shoulder'] as const,
    procedures: [
      {
        name: 'Joint Replacement & Trauma',
        summary: 'Replacement of worn or damaged hip, knee and shoulder joints, and surgical care for fractures and injuries.',
        includes: ['Total hip, knee and shoulder replacement', 'Revision (repeat) joint replacement', 'Outpatient anterior-approach hip replacement', 'Trauma and fracture reconstruction'],
        audience: 'Patients considering joint replacement, and patients with fractures or injuries.',
        slug: 'joint-replacement-trauma',
        region: 'hip' as const,
        image: `${serviceImagesBase}joint-replacement-trauma.webp`,
        imageSrcSet: `${serviceImagesBase}joint-replacement-trauma-800.webp 800w, ${serviceImagesBase}joint-replacement-trauma.webp 1200w`,
        imageAlt: 'Older adult patient walking steadily during post-operative physiotherapy rehabilitation alongside a clinician.',
      },
      {
        name: 'Complex Orthopaedics',
        summary: 'Care for complex limb and hip problems, including cases referred from other hospitals.',
        includes: ['Limb lengthening and deformity correction', 'Computer-assisted hip replacement', 'Complex cases referred from elsewhere'],
        audience: 'Patients with limb deformity, or complex problems referred by another doctor or hospital.',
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
