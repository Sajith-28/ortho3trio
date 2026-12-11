/**
 * Plain-language patient guides for the service and About pages.
 *
 * This is general orthopaedic patient education built around the services the
 * practice already lists in site.ts. It adds no outcome figures, recovery
 * timelines or credentials. Tracked as `service-guides` in claims.ts
 * (verified: false) until the clinic has reviewed the wording.
 */

export type GuideStep = { title: string; text: string };

export type ServiceGuide = {
  /** Two or three short paragraphs: what the problem is and how this service treats it. */
  overview: readonly string[];
  conditionsTitle: string;
  conditions: readonly string[];
  signsTitle: string;
  signs: readonly string[];
  /** Shown as an alert when symptoms need emergency care rather than an appointment. */
  urgent?: string;
  steps: readonly GuideStep[];
  prepare: readonly string[];
  questions: readonly string[];
};

export const serviceGuides: Record<string, ServiceGuide> = {
  'sports-injury-arthroscopy': {
    overview: [
      'Sports and activity injuries often damage the ligaments, cartilage and tendons that keep a joint stable and moving smoothly. Many of these injuries are first treated without surgery, with rest, bracing and physiotherapy.',
      'When a joint stays unstable, painful or locked, surgery may be advised. Arthroscopy is keyhole surgery: the surgeon passes a small camera and fine instruments through a few small cuts to see inside the joint and repair it, without opening the joint fully.',
    ],
    conditionsTitle: 'Problems commonly assessed',
    conditions: [
      'Torn knee ligaments, including the ACL and PCL',
      'Injuries to more than one knee ligament',
      'Shoulder dislocation and recurring shoulder instability',
      'Rotator cuff tears in the shoulder',
      'Damaged joint cartilage',
      'Ankle, wrist and hip injuries that may need arthroscopy',
    ],
    signsTitle: 'When to book an assessment',
    signs: [
      'Your knee gives way or feels unstable, especially when turning',
      'A joint swelled up soon after a twisting injury',
      'Your shoulder has dislocated, or feels as if it might slip out',
      'Lifting your arm is painful or weak',
      'A joint locks, catches or will not straighten fully',
      'Pain or instability is stopping you returning to sport or daily activity',
    ],
    steps: [
      { title: 'Assessment', text: 'The surgeon asks how the injury happened, examines the joint and tests its stability and movement.' },
      { title: 'Imaging', text: 'X-rays or an MRI scan may be requested to show the ligaments, cartilage and bone.' },
      { title: 'Treatment plan', text: 'You discuss non-surgical care and, where suitable, arthroscopy or ligament reconstruction, including what each involves.' },
      { title: 'Rehabilitation', text: 'Physiotherapy rebuilds strength, movement and control. Return to sport is planned in stages and depends on your progress. Outcomes vary.' },
    ],
    prepare: [
      'X-ray or MRI images and their reports',
      'When and how the injury happened',
      'Your sport or activity, and the level you play at',
      'A list of the medicines you take',
    ],
    questions: [
      'What exactly is injured, and how serious is it?',
      'Can this be treated without surgery?',
      'If I need surgery, what does it involve?',
      'What will rehabilitation involve, and who will guide it?',
      'When might I be able to return to my sport?',
    ],
  },

  'synthetic-ligament-surgery': {
    overview: [
      'In standard ligament reconstruction, a torn ligament is replaced with a graft, usually a tendon taken from elsewhere in the patient’s body. Synthetic ligament surgery uses a man-made ligament or a high-strength surgical tape instead of, or alongside, the patient’s own tissue.',
      'The practice uses two systems: Jewel ACL™, a synthetic ligament for ACL reconstruction, and InternalBrace, a high-strength tape used to reinforce a ligament repair or reconstruction.',
      'This approach is not suitable for every patient or every tear. Suitability depends on the ligament involved, the type of tear, the condition of the knee and your activity goals.',
    ],
    conditionsTitle: 'Who may be considered',
    conditions: [
      'Active patients with a torn ACL, where a synthetic ligament is suitable',
      'Ligament injuries where reinforcement with InternalBrace may help',
      'Patients comparing synthetic and tendon-graft reconstruction',
    ],
    signsTitle: 'When to ask about it',
    signs: [
      'You have been diagnosed with a torn ACL and want to understand your options',
      'Your knee feels unstable or gives way after an injury',
      'You want a specialist’s view on synthetic versus tendon-graft reconstruction',
    ],
    steps: [
      { title: 'Assessment', text: 'The surgeon examines the knee and reviews your MRI to confirm which ligament is torn and how.' },
      { title: 'Suitability', text: 'The surgeon explains whether a synthetic option suits you and how it compares with standard reconstruction.' },
      { title: 'Surgery', text: 'The ligament is reconstructed or reinforced through keyhole surgery.' },
      { title: 'Rehabilitation', text: 'A structured physiotherapy plan follows. The surgeon sets the pace of return to activity based on your progress. Outcomes vary.' },
    ],
    prepare: [
      'MRI images and their reports',
      'The date and cause of the injury',
      'Details of any previous knee surgery',
      'Your sport and the activities you want to return to',
    ],
    questions: [
      'Am I suitable for a synthetic ligament?',
      'How does it compare with a reconstruction using my own tendon?',
      'What are the risks of each option?',
      'What will rehabilitation involve?',
      'What happens if the knee is injured again?',
    ],
  },

  'spine-care-surgery': {
    overview: [
      'The spine is a column of bones (vertebrae) cushioned by discs, with the spinal cord and nerves running through it. A damaged disc, a fracture or a curve in the spine can press on these nerves and cause pain, numbness or weakness.',
      'Not every back or neck problem needs surgery. A spine specialist finds the cause of your symptoms, explains the non-surgical options and advises surgery only when the problem needs it.',
    ],
    conditionsTitle: 'Problems commonly assessed',
    conditions: [
      'Slipped (herniated) discs pressing on a nerve',
      'Worn or damaged discs',
      'Spinal fractures',
      'Scoliosis: a sideways curve of the spine',
      'Kyphosis: an excessive forward curve of the upper back',
    ],
    signsTitle: 'When to book an assessment',
    signs: [
      'Back or neck pain that does not settle',
      'Pain that spreads into an arm or a leg',
      'Numbness, tingling or weakness in an arm or a leg',
      'A visible change in the shape of your spine or your posture',
      'Back or neck pain after a fall or injury',
    ],
    urgent: 'Seek emergency care straight away if back pain comes with loss of bladder or bowel control, numbness around the genitals or buttocks, or new weakness in both legs.',
    steps: [
      { title: 'Assessment', text: 'The surgeon asks about your symptoms and checks your movement, strength, reflexes and sensation.' },
      { title: 'Imaging', text: 'An X-ray, MRI or CT scan may be needed to find the cause.' },
      { title: 'Treatment plan', text: 'Non-surgical options are discussed first where suitable. If surgery is advised, the surgeon explains why and what it involves.' },
      { title: 'Recovery', text: 'Physiotherapy and a gradual return to activity, as your surgeon advises. Outcomes vary.' },
    ],
    prepare: [
      'MRI, CT or X-ray images and their reports',
      'Treatments you have already tried, such as physiotherapy',
      'A list of the medicines you take, including blood thinners',
      'When the symptoms started and what makes them better or worse',
    ],
    questions: [
      'What is causing my symptoms?',
      'What non-surgical options do I have?',
      'If surgery is advised, why, and what does it involve?',
      'Could a minimally invasive approach suit me?',
      'What will recovery involve?',
    ],
  },

  'minimally-invasive-spine-surgery': {
    overview: [
      'In open spine surgery, the surgeon makes a longer cut and moves the back muscles aside to reach the spine. Minimally invasive surgery reaches the same area through smaller cuts, with less disturbance to the muscles.',
      'Endoscopic surgery passes a thin tube with a camera through a small cut, so the surgeon can see and treat the problem. Computer navigation uses imaging during the operation to guide where instruments and implants are placed.',
      'Not every spine condition suits a minimally invasive approach. The surgeon recommends the approach after assessment.',
    ],
    conditionsTitle: 'What decides suitability',
    conditions: [
      'The condition being treated',
      'Where the problem is in the spine and how extensive it is',
      'Any previous spine surgery',
      'Your general health',
    ],
    signsTitle: 'When to ask about it',
    signs: [
      'You have been advised to have spine surgery and want to know whether a less invasive option is possible',
      'You would like a second opinion on planned spine surgery',
    ],
    steps: [
      { title: 'Assessment and imaging', text: 'MRI or CT scans show the exact problem and where it is.' },
      { title: 'Choosing the approach', text: 'The surgeon explains whether minimally invasive, endoscopic or open surgery suits you, and why.' },
      { title: 'Surgery and stay', text: 'Where suitable, some procedures are done as day surgery or with a 24-hour stay. Length of stay depends on the procedure and the patient.' },
      { title: 'Recovery', text: 'Guided physiotherapy and a gradual return to activity. Outcomes vary.' },
    ],
    prepare: [
      'MRI or CT images and their reports',
      'Details of any previous spine surgery',
      'A list of the medicines you take, including blood thinners',
      'Any surgical advice you have already been given',
    ],
    questions: [
      'Is a minimally invasive approach suitable for my condition?',
      'How does it compare with open surgery in my case?',
      'Will computer navigation be used?',
      'How long might I stay in hospital?',
      'What are the risks?',
    ],
  },

  'joint-replacement-trauma': {
    overview: [
      'Joint replacement replaces the worn or damaged surfaces of a hip, knee or shoulder with artificial parts (implants). It is considered when arthritis or damage causes pain and stiffness that limit daily life, and other treatment has not helped enough.',
      'Revision surgery replaces an earlier joint replacement that has worn, loosened or become painful. In anterior-approach hip replacement, the surgeon reaches the hip from the front, working between muscles rather than through them; where suitable, it is done as an outpatient procedure.',
      'Trauma care treats broken bones and joint injuries, from single fractures to complex injuries of the pelvis and hip.',
    ],
    conditionsTitle: 'Problems commonly assessed',
    conditions: [
      'Arthritis of the hip, knee or shoulder',
      'Joint damage from an earlier injury',
      'A joint replacement that has worn, loosened or become painful',
      'Fractures, including fractures around the hip',
      'Complex pelvic and hip injuries',
    ],
    signsTitle: 'When to book an assessment',
    signs: [
      'Joint pain limits your walking, sleep or daily tasks',
      'Stiffness makes it hard to climb stairs, rise from a chair or lift your arm',
      'A joint that has already been replaced becomes painful or unstable',
      'You need follow-up care after a fracture',
    ],
    urgent: 'If you think you have broken a bone after a fall or accident, go to your nearest emergency department.',
    steps: [
      { title: 'Assessment', text: 'The surgeon examines the joint, your walking and your range of movement, and reviews X-rays.' },
      { title: 'Options', text: 'Non-surgical care is discussed first where appropriate. If replacement is advised, the surgeon explains the approach and the implant.' },
      { title: 'Surgery and stay', text: 'Anaesthesia, surgery and inpatient care take place at Dr. Rela Institute & Medical Centre.' },
      { title: 'Rehabilitation', text: 'Physiotherapy helps you regain movement and strength. Recovery differs from person to person. Outcomes vary.' },
    ],
    prepare: [
      'X-rays and other scans, with their reports',
      'For a previous replacement: the hospital, the date and any implant records',
      'A list of the medicines you take, including blood thinners',
      'Other health conditions, such as diabetes or heart problems',
    ],
    questions: [
      'Is joint replacement the right option now, or can I wait?',
      'Which approach and implant do you recommend, and why?',
      'What are the risks?',
      'How long will I stay in hospital?',
      'What help will I need at home afterwards?',
    ],
  },

  'complex-orthopaedics': {
    overview: [
      'Complex orthopaedics covers problems that need detailed planning, such as limbs of different lengths, bones that are bent or have healed out of line, and difficult hip problems.',
      'Limb lengthening uses a fixation device to lengthen a bone gradually while new bone forms in the gap. Deformity correction realigns a bone that is bent or twisted. Computer-assisted hip replacement uses computer guidance during surgery to help position the implant.',
      'The practice also reviews complex cases referred from other hospitals.',
    ],
    conditionsTitle: 'Problems commonly assessed',
    conditions: [
      'A difference in limb length',
      'Bent or twisted limbs, including bones that healed out of line',
      'Complex hip problems that need replacement',
      'Cases referred by another doctor or hospital',
    ],
    signsTitle: 'When to book an assessment',
    signs: [
      'One leg is noticeably shorter than the other',
      'A bent or twisted limb affects your walking or daily use',
      'You have been told your problem is complex and want a specialist opinion',
      'Earlier treatment has not resolved the problem',
    ],
    steps: [
      { title: 'Detailed review', text: 'The surgeon reviews your history, previous operations and all earlier imaging.' },
      { title: 'Planning', text: 'Further scans and measurements may be needed. The plan, and any stages, are explained step by step.' },
      { title: 'Treatment', text: 'Treatment may take place in more than one stage, depending on the problem.' },
      { title: 'Follow-up', text: 'Regular reviews and physiotherapy track your progress. Outcomes vary.' },
    ],
    prepare: [
      'All previous X-rays and scans, with their reports',
      'Operation notes and discharge summaries',
      'A referral letter, if you have one',
      'A list of the medicines you take',
    ],
    questions: [
      'What are my options, including not operating?',
      'How long will treatment take overall?',
      'How many stages or operations might be needed?',
      'What follow-up visits will I need?',
      'What are the risks?',
    ],
  },
};

/** Short "common problems" lists for each service area on the Services and About pages. */
export const areaProblems: Record<string, readonly string[]> = {
  'sports-injury-arthroscopy': ['ACL and PCL tears', 'Shoulder dislocation', 'Rotator cuff tears', 'Cartilage damage'],
  'spine-care-surgery': ['Slipped discs', 'Arm or leg pain from the spine', 'Spinal fractures', 'Scoliosis and kyphosis'],
  'joint-replacement-trauma': ['Hip, knee and shoulder arthritis', 'Worn or painful implants', 'Fractures and pelvic injuries', 'Limb length difference'],
};

/** Body areas each service area covers, for the About page. */
export const areaRegions: Record<string, string> = {
  'sports-injury-arthroscopy': 'Knee, shoulder, ankle, wrist and hip',
  'spine-care-surgery': 'Neck and back',
  'joint-replacement-trauma': 'Hip, knee and shoulder; bones and fractures',
};

/** The route through the clinic, for the About page. */
export const visitSteps: readonly GuideStep[] = [
  { title: 'Book', text: 'Call, message on WhatsApp or send a request through the contact page. The team calls you to confirm the appointment.' },
  { title: 'Consultation', text: 'The surgeon asks about your symptoms and medical history, then examines you. Bring previous scans, reports and a list of your medicines.' },
  { title: 'Tests', text: 'If needed, X-rays, an MRI or other tests are arranged within the hospital.' },
  { title: 'Your plan', text: 'The surgeon explains the diagnosis and your options, including non-surgical care, so you can decide together.' },
  { title: 'Treatment and recovery', text: 'Any treatment, hospital stay and physiotherapy are coordinated at Dr. Rela Institute & Medical Centre. Recovery differs from person to person. Outcomes vary.' },
];
