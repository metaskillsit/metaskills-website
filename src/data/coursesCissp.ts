import type { Course, ExamOutlineVersion } from "./courses";
import heroImage from "@/assets/courses/cissp-hero.webp";

const ISC2_OUTLINE_URL = "https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline";

/**
 * Versioned ISC2 CISSP examination outlines. Add or edit a version here when ISC2
 * publishes changes; the course page reads names, weightings, dates and guidance from it.
 * A version without `domains` has not been reviewed yet, so no weightings are published for it.
 */
export const cisspExamOutlines: ExamOutlineVersion[] = [
  {
    id: "2024-04-15",
    label: "Current examination outline",
    effectiveFrom: "2024-04-15",
    sourceHref: ISC2_OUTLINE_URL,
    domains: [
      { name: "Security and Risk Management", weight: 16 },
      { name: "Asset Security", weight: 10 },
      { name: "Security Architecture and Engineering", weight: 13 },
      { name: "Communication and Network Security", weight: 13 },
      { name: "Identity and Access Management", weight: 13 },
      { name: "Security Assessment and Testing", weight: 12 },
      { name: "Security Operations", weight: 13 },
      { name: "Software Development Security", weight: 10 },
    ],
    guidance: "Applies to examinations taken before 15 April 2027. The domain weightings shown in this course curriculum follow this outline.",
  },
  {
    id: "2027-04-15",
    label: "Updated examination outline",
    effectiveFrom: "2027-04-15",
    sourceHref: ISC2_OUTLINE_URL,
    guidance: "ISC2 has announced that the CISSP examination will be based on a new examination outline from 15 April 2027. Participants planning to sit the examination on or after that date should prepare against the updated outline published by ISC2. Domain weightings for the updated outline are not listed here; refer to ISC2 for the official details.",
    // Supplementary coverage being prepared; not published until the curriculum has been reviewed against the updated outline.
    supplementaryTopicsUnderReview: [
      "AI security and governance",
      "Adversarial AI considerations",
      "Post-quantum cryptography",
      "Cloud-native security",
      "Operational technology security",
      "Software supply-chain security",
      "Modern security operations",
      "Operational resilience",
    ],
  },
];

/** The outline that applies is decided by the intended examination date, not the training date. */
export const getExamOutlineForDate = (outlines: ExamOutlineVersion[], examDate: string) =>
  [...outlines].sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom)).find(outline => outline.effectiveFrom <= examDate);

const currentOutline = cisspExamOutlines[0];

const domainContent: { topics: string[]; practical: string }[] = [
  {
    topics: ["Confidentiality, integrity and availability", "Security governance and organisational accountability", "Cybersecurity policies, standards and procedures", "Professional ethics and responsibilities", "Enterprise risk management", "Risk identification, analysis and treatment", "Legal, regulatory and compliance considerations", "Business continuity requirements", "Personnel security", "Third-party and supply-chain risk", "Security awareness and training"],
    practical: "Analyse an enterprise cybersecurity scenario, evaluate organisational risks and recommend governance controls and risk treatment strategies.",
  },
  {
    topics: ["Information and asset classification", "Data ownership and accountability", "Information handling requirements", "Data lifecycle management", "Data retention and disposal", "Privacy and information protection", "Data loss prevention", "Protection of information at rest, in transit and in use"],
    practical: "Develop an information classification matrix and recommend appropriate protection controls for sensitive organisational data.",
  },
  {
    topics: ["Secure engineering principles", "Security architecture models", "Trusted computing concepts", "System security requirements", "Cryptographic principles", "Symmetric and asymmetric encryption", "Public key infrastructure", "Key management", "Cloud and virtualisation security", "Hardware and embedded system security", "Physical and environmental security", "Secure infrastructure design", "Emerging technology security considerations"],
    practical: "Evaluate an enterprise system architecture and recommend security improvements across infrastructure, applications and data protection.",
  },
  {
    topics: ["Networking fundamentals", "Secure network architecture", "Network segmentation", "Secure communication protocols", "Firewalls and network security controls", "Intrusion detection and prevention", "Wireless security", "Virtual private networks", "Cloud networking security", "Zero Trust architecture concepts", "Network monitoring and resilience"],
    practical: "Review an enterprise network diagram and propose security zones, access restrictions and secure communication pathways.",
  },
  {
    topics: ["Identity management", "Authentication and authorisation", "Access control models", "Role-based and attribute-based access", "Multi-factor authentication", "Single sign-on", "Identity federation", "Privileged access management", "Identity lifecycle management", "Access provisioning and deprovisioning", "Least privilege and separation of duties"],
    practical: "Design an access management framework that addresses employee onboarding, privileged access and account termination.",
  },
  {
    topics: ["Security assessment strategies", "Vulnerability assessment", "Penetration testing concepts", "Security control testing", "Security auditing", "Security metrics and reporting", "Software security testing", "Compliance assessments", "Continuous monitoring", "Assessment results and remediation prioritisation"],
    practical: "Interpret sample security assessment findings and develop a risk-prioritised remediation plan for management.",
  },
  {
    topics: ["Security operations fundamentals", "Security monitoring and logging", "Incident detection and response", "Digital investigation principles", "Evidence handling and chain of custody", "Security information and event management", "Threat intelligence", "Vulnerability and patch management", "Configuration and change management", "Disaster recovery", "Backup and restoration strategies", "Business continuity management", "Operational resilience"],
    practical: "Conduct a cybersecurity incident tabletop exercise involving incident escalation, containment decisions, recovery and management reporting.",
  },
  {
    topics: ["Secure software development lifecycle", "Security requirements and design", "Secure coding principles", "Application security controls", "Threat modelling", "Software vulnerability management", "DevSecOps concepts", "Security testing and code review", "Software supply-chain security", "Third-party software components", "Cloud-native application security concepts"],
    practical: "Review a software development workflow and identify where security controls should be introduced throughout the development lifecycle.",
  },
];

/** Shown in the fee box only when `confirmed` is true; flip the flag once the course administrator confirms an item. */
export const cisspFeeInclusions: { label: string; confirmed: boolean }[] = [
  { label: "Five days of instructor-led training", confirmed: true },
  { label: "Coverage of all eight examination domains", confirmed: true },
  { label: "Training materials", confirmed: true },
  { label: "Enterprise cybersecurity case studies", confirmed: true },
  { label: "Knowledge review exercises", confirmed: true },
  { label: "Examination preparation activities", confirmed: true },
  { label: "Practice assessment", confirmed: true },
  { label: "One CISSP certification examination attempt", confirmed: true },
  { label: "Examination registration guidance", confirmed: true },
];

const COURSE_ID = "cissp-certification-preparation";
const COURSE_NAME = "CISSP® Certification Preparation";
const COURSE_RUN = "4–8 January 2027";
const COURSE_FEE = "S$4,000 per participant";

export const cisspCourse: Course = {
  slug: COURSE_ID,
  title: COURSE_NAME,
  category: "MCC+ Cyber Defence Certification",
  categoryLabel: "Cyber Foundations & Defence (MCC+)",
  categoryAnchor: "mcc-foundations",
  tagline: "Advance Your Cybersecurity Expertise. Lead Enterprise Security with Confidence.",
  heroImage,
  heroAlt: "Cybersecurity professionals reviewing an enterprise security architecture and risk dashboard in a monitoring room.",
  generatedHero: true,
  reviewPreview: true,
  overview: [
    "Develop the technical expertise, governance knowledge and strategic decision-making capabilities required to manage and protect enterprise information systems.",
    "This intensive five-day programme prepares cybersecurity professionals for the globally recognised ISC2 Certified Information Systems Security Professional (CISSP®) examination, covering all eight examination domains through structured instruction, practical case studies and exam-focused preparation.",
  ],
  highlights: [
    "Five-day intensive training",
    "All eight CISSP examination domains",
    "Enterprise cybersecurity case studies",
    "Instructor-led learning",
    "Certification examination included",
    "Advanced professional-level programme",
  ],
  whyAttend: "Modern organisations require cybersecurity professionals who can do more than implement technical controls. They must understand enterprise risk, information governance, security architecture, regulatory responsibilities and operational resilience.\n\nThe CISSP certification is internationally recognised as an advanced cybersecurity qualification for experienced practitioners, security managers, architects and technology leaders.\n\nThis programme helps participants consolidate knowledge across the eight CISSP domains and apply security principles to realistic organisational challenges.\n\nParticipants will develop a balanced understanding of technical security, management responsibilities, risk-based decision-making and examination techniques.",
  objectives: [
    "Evaluate enterprise cybersecurity risks and recommend appropriate controls.",
    "Apply information security governance principles.",
    "Develop and assess organisational security policies.",
    "Understand legal, regulatory and compliance considerations.",
    "Establish information asset classification and protection requirements.",
    "Evaluate secure system architecture and engineering principles.",
    "Assess cryptographic solutions and security models.",
    "Design appropriate network security controls.",
    "Apply identity and access management principles.",
    "Evaluate cybersecurity assessment and testing methodologies.",
    "Understand security operations and incident response.",
    "Assess disaster recovery and business continuity strategies.",
    "Integrate security into software development processes.",
    "Apply risk-based and management-oriented reasoning to examination scenarios.",
    "Develop a structured approach to CISSP examination preparation.",
  ],
  whoShouldAttend: [
    "Cybersecurity professionals",
    "Information security managers",
    "Security architects",
    "Security engineers",
    "Security analysts",
    "IT managers and directors",
    "Infrastructure and cloud security professionals",
    "Network architects",
    "Security auditors",
    "Governance, risk and compliance professionals",
    "Cybersecurity consultants",
    "Technology risk managers",
    "Security operations professionals",
    "Government and public-sector technology professionals",
    "Professionals progressing towards cybersecurity leadership roles",
  ],
  prerequisites: [
    "Foundational cybersecurity knowledge.",
    "Familiarity with IT infrastructure and networking.",
    "An understanding of information security principles.",
    "Professional experience in IT, cybersecurity, governance or related disciplines.",
  ],
  prerequisitesNote: "Prior certifications such as CompTIA Security+, CySA+, SSCP or equivalent qualifications may be beneficial but are not mandatory for course attendance.",
  eligibility: [
    {
      title: "Training eligibility",
      body: ["Participants may attend the training without meeting the full certification experience requirements. The prerequisites above are recommended, not mandatory."],
    },
    {
      title: "Examination eligibility",
      body: ["Candidates without the required experience may sit for the examination and pursue the Associate of ISC2 pathway after passing, subject to ISC2 requirements."],
    },
    {
      title: "Full certification eligibility",
      body: [
        "To qualify for full CISSP certification, candidates generally require five years of cumulative qualifying professional experience across at least two of the eight CISSP domains.",
        "Eligible academic qualifications or ISC2-approved professional certifications may satisfy up to one year of the experience requirement, subject to ISC2's rules.",
        "Completion of the Metaskills course alone does not confer CISSP certification.",
      ],
    },
  ],
  curriculumHeading: "Detailed Course Curriculum",
  curriculumIntro: "The programme covers all eight CISSP examination domains. Weightings shown are from the current ISC2 examination outline, effective 15 April 2024.",
  curriculum: currentOutline.domains!.map((domain, index) => ({
    title: `Domain ${index + 1} — ${domain.name}`,
    weighting: `${domain.weight}%`,
    ...domainContent[index],
  })),
  structureHeading: "Five-Day Training Schedule",
  courseDesign: "Five training days (40 hours) of instructor-led classroom training, combining structured instruction, practical case studies and exam-focused preparation.",
  schedule: [
    { day: "Day 1 — Security Governance, Risk and Asset Protection", items: ["CISSP examination orientation", "Security and Risk Management", "Enterprise governance and compliance", "Risk assessment methodology", "Asset Security", "Information classification exercise", "Domain knowledge review"] },
    { day: "Day 2 — Security Architecture and Network Protection", items: ["Security Architecture and Engineering", "Security models and design principles", "Cryptography and key management", "Communication and Network Security", "Enterprise infrastructure security case study", "Domain practice questions"] },
    { day: "Day 3 — Identity Management and Security Assurance", items: ["Identity and Access Management", "Authentication and authorisation", "Privileged access management", "Security Assessment and Testing", "Security auditing and vulnerability assessment", "Access control and assessment case studies"] },
    { day: "Day 4 — Security Operations and Software Security", items: ["Security Operations", "Incident response", "Disaster recovery and business continuity", "Software Development Security", "Secure SDLC and DevSecOps", "Cybersecurity incident tabletop exercise"] },
    { day: "Day 5 — Integrated Case Studies and Examination Preparation", items: ["Integrated enterprise cybersecurity case study", "Cross-domain knowledge consolidation", "Management-oriented security decision-making", "Scenario-based examination techniques", "Timed practice assessment", "Review of practice assessment answers", "Identification of individual knowledge gaps", "Personalised examination preparation planning", "Examination registration guidance"] },
  ],
  nextRunDate: COURSE_RUN,
  trainingDates: ["2027-01-04", "2027-01-05", "2027-01-06", "2027-01-07", "2027-01-08"],
  fees: {
    selfSponsored: `${COURSE_FEE} — examination included`,
    corporateSmall: "Contact us for corporate training rates.",
    corporateLarge: "Contact us for corporate training rates.",
  },
  feeNotes: [
    "Inclusive of training and one CISSP certification examination attempt.",
    "Examination retakes and ISC2 annual maintenance fees are not included.",
  ],
  feeInclusions: cisspFeeInclusions.filter(item => item.confirmed).map(item => item.label),
  duration: "5 training days (40 hours)",
  level: "Advanced",
  deliveryMode: "Instructor-led classroom training",
  certificationStatus: "CISSP certification examination included (one attempt)",
  examFacts: [
    { label: "Certification", value: "CISSP" },
    { label: "Examination provider", value: "ISC2" },
    { label: "Examination format", value: "Computerised Adaptive Testing (CAT)" },
    { label: "Examination duration", value: "3 hours" },
    { label: "Number of questions", value: "100–150" },
    { label: "Question types", value: "Multiple-choice and advanced item types" },
    { label: "Passing scaled score", value: "700 out of 1,000" },
    { label: "Examination location", value: "Authorised Pearson testing centre" },
    { label: "Examination fee", value: "Included in the Metaskills course fee" },
    { label: "Included examination attempts", value: "One" },
  ],
  certificationNote: [
    "Participants will receive examination registration guidance.",
    "The certification examination is separately scheduled from the five-day training programme and is subject to appointment availability and ISC2 examination policies.",
    "The CISSP certification is awarded by ISC2 upon fulfilment of all applicable examination, professional experience, endorsement and certification requirements.",
  ],
  examOutlines: cisspExamOutlines,
  examOutlineNotice: "Participants attending the January 2027 course should note that ISC2 has announced an updated CISSP examination outline effective 15 April 2027. The outline that applies depends on your intended examination date, not the training date.",
  faqs: [
    { question: "Is the CISSP examination included?", answer: "Yes. The S$4,000 course fee includes the five-day training programme and one CISSP certification examination attempt." },
    { question: "Will I receive CISSP certification after attending the course?", answer: "No. Participants must pass the ISC2 examination and satisfy the applicable certification requirements." },
    { question: "Can I attend without five years of cybersecurity experience?", answer: "Yes. Participants may attend the training without meeting the full certification experience requirements. Candidates who pass the examination without the required experience may pursue the Associate of ISC2 pathway." },
    { question: "Is the examination conducted during the training?", answer: "The examination is separately scheduled at an authorised testing centre, subject to appointment availability." },
    { question: "Is this programme suitable for beginners?", answer: "This is an advanced professional certification preparation programme. Foundational cybersecurity and IT knowledge are strongly recommended." },
    { question: "Does the course cover all eight CISSP domains?", answer: "Yes. The programme is designed to cover all eight examination domains through structured learning, case studies and examination preparation." },
    { question: "Does the fee include examination retakes?", answer: "The advertised course fee includes one examination attempt. Additional attempts are subject to separate arrangements and applicable fees." },
    { question: "Can this course be customised for organisations?", answer: "Yes. Organisations may enquire about private training arrangements, delivery formats and customised cybersecurity case studies." },
    { question: "Is the examination syllabus changing in 2027?", answer: "Yes. ISC2 has announced a revised examination outline effective 15 April 2027. Participants should prepare according to the outline applicable to their intended examination date." },
  ],
  corporateTraining: {
    heading: "Corporate and Government Training",
    body: [
      "Metaskills Institute supports organisations seeking to strengthen cybersecurity capabilities across technical, operational and leadership teams.",
      "Private CISSP preparation programmes may be arranged for enterprises, government agencies and institutional clients, with training schedules and relevant case studies tailored to organisational requirements.",
    ],
    cta: "Enquire About Corporate Training",
  },
  trademarkDisclaimer: "CISSP® is a registered trademark of ISC2, Inc. Certification examinations and credential awards are governed by ISC2. Completion of this preparation programme does not automatically confer CISSP certification.",
  // Each enquiry names the course, its ID, the run, the published fee and whether it is an individual or corporate enquiry.
  whatsappMessage: `Hi, I would like to enquire about ${COURSE_NAME} (Course ID: ${COURSE_ID}). Course run: ${COURSE_RUN}. Published fee: ${COURSE_FEE}, examination included. Enquiry type: Individual.`,
  corporateEnquiryMessage: `Hi, I would like to enquire about corporate training for ${COURSE_NAME} (Course ID: ${COURSE_ID}). Course run: ${COURSE_RUN} or a private run. Published fee: ${COURSE_FEE}, examination included. Enquiry type: Corporate.`,
  seoTitle: "CISSP Certification Training Singapore | Exam Included | Metaskills",
  seoDescription: "Prepare for the ISC2 CISSP certification with Metaskills Institute's five-day instructor-led cybersecurity programme in Singapore. S$4,000 inclusive of examination.",
  seoKeywords: [
    "CISSP Singapore",
    "CISSP training Singapore",
    "CISSP certification course Singapore",
    "CISSP examination preparation",
    "CISSP course with examination included",
    "ISC2 CISSP training",
    "Advanced cybersecurity training Singapore",
    "Cybersecurity management certification",
    "Enterprise security architecture training",
    "Corporate CISSP training Singapore",
  ],
};
