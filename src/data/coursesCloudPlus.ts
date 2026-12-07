import type { Course } from "./courses";
import heroImage from "@/assets/courses/comptia-cloud-plus-hero.webp";

/** Official CompTIA Cloud+ page; exam facts and domain weightings below were checked against it. */
export const CLOUD_PLUS_SOURCE_URL = "https://www.comptia.org/en-us/certifications/cloud/";

const COURSE_ID = "comptia-cloud-plus-certification-preparation";
const COURSE_NAME = "CompTIA Cloud+ Certification Preparation";
const COURSE_RUN = "18–22 January 2027";
const COURSE_FEE = "S$3,000 per participant";
const EXAM_CODE = "CV0-004";

/** CompTIA Cloud+ CV0-004 examination domains; curriculum weightings are derived from this list. */
export const cloudPlusDomains: { name: string; weight: number }[] = [
  { name: "Cloud Architecture", weight: 23 },
  { name: "Deployment", weight: 19 },
  { name: "Operations", weight: 17 },
  { name: "Security", weight: 19 },
  { name: "DevOps Fundamentals", weight: 10 },
  { name: "Troubleshooting", weight: 12 },
];

const moduleContent: { title: string; topics: string[]; practical: string }[] = [
  {
    title: "Cloud Architecture",
    topics: ["Cloud computing concepts", "Public, private, hybrid and multi-cloud models", "IaaS, PaaS, SaaS and serverless computing", "Shared responsibility model", "Compute infrastructure", "Virtualisation and hypervisors", "Virtual machines", "Cloud regions and availability zones", "Enterprise cloud networking", "Virtual networks and subnets", "Routing and load balancing", "Object, block and file storage", "Cloud database technologies", "Container-based architecture", "Microservices", "Cloud-native infrastructure", "Scalability and elasticity", "High availability and fault tolerance", "Cloud resource pricing", "Emerging technologies, including AI and IoT"],
    practical: "Design an enterprise cloud architecture supporting scalability, secure connectivity, high availability and appropriate cost management.",
  },
  {
    title: "Cloud Deployment",
    topics: ["Cloud deployment planning", "Business and technical requirements", "Infrastructure resource selection", "Cloud migration strategies", "Workload migration", "Virtual machine deployment", "Container deployment", "Infrastructure configuration", "Deployment automation", "Infrastructure as Code", "Configuration management", "Deployment validation", "Performance requirements", "Deployment strategies", "Rollback planning", "Infrastructure compliance considerations"],
    practical: "Develop a deployment and migration plan for an enterprise workload, covering resource requirements, dependencies, deployment sequencing, validation and rollback procedures. Guided infrastructure provisioning exercises are conducted where approved training environments are available.",
  },
  {
    title: "Cloud Operations",
    topics: ["Cloud infrastructure administration", "Infrastructure monitoring", "Observability", "Metrics and alerts", "Log analysis", "Capacity planning", "Resource utilisation", "Performance optimisation", "Auto-scaling", "Infrastructure maintenance", "Patch management", "Backup and restoration", "Disaster recovery", "Recovery Time Objective", "Recovery Point Objective", "Resource tagging", "Cloud cost optimisation", "Resource lifecycle management", "Operational documentation", "Resource decommissioning"],
    practical: "Analyse a cloud operations dashboard, identify infrastructure bottlenecks and recommend improvements to performance, availability, backup and cost management.",
  },
  {
    title: "Cloud Security",
    topics: ["Cloud security responsibilities", "Identity and Access Management", "Authentication and authorisation", "Multi-factor authentication", "Role-based access control", "Identity federation", "Least privilege", "Privileged access management", "Cloud network security", "Firewalls and security groups", "Secure communication protocols", "Data encryption", "Cryptographic key management", "Secrets and credentials management", "Vulnerability management", "Infrastructure hardening", "Security monitoring", "Data protection and privacy", "Cloud governance", "Compliance", "Security incident response"],
    practical: "Review a simulated enterprise cloud environment, identify security weaknesses and recommend appropriate access controls, network restrictions and data protection measures.",
  },
  {
    title: "DevOps Fundamentals",
    topics: ["DevOps principles", "Software development lifecycle", "Version control", "Git workflows", "Continuous integration", "Continuous delivery", "Continuous deployment", "Infrastructure as Code", "Configuration automation", "Container technologies", "Docker fundamentals", "Container registries", "Kubernetes and orchestration concepts", "Automated infrastructure testing", "CI/CD pipelines", "DevSecOps", "Monitoring and continuous feedback", "Illustrative technologies: Git, Docker, Kubernetes, Terraform, Ansible and CI/CD platforms"],
    practical: "Design an infrastructure deployment pipeline incorporating version control, automated validation, infrastructure provisioning, deployment and monitoring. Where supported by the training environment, guided container deployment or automation exercises are conducted. The technologies named are illustrative and are covered at an introductory, examination-aligned level.",
  },
  {
    title: "Cloud Troubleshooting",
    topics: ["Structured troubleshooting methodology", "Problem identification", "Infrastructure dependency analysis", "Compute resource troubleshooting", "Virtual machine issues", "Network connectivity problems", "DNS and routing issues", "Storage capacity and performance", "Infrastructure deployment failures", "Configuration errors", "Identity and access issues", "Authentication failures", "Application availability", "Container troubleshooting", "Performance bottlenecks", "Monitoring and log analysis", "Remediation verification", "Incident documentation", "Preventive measures"],
    practical: "Investigate a simulated enterprise cloud service disruption, identify the root cause, recommend remediation actions and validate service restoration.",
  },
];

/** Shown in the fee box only when `confirmed` is true; flip the flag once the course administrator confirms an item. */
export const cloudPlusFeeInclusions: { label: string; confirmed: boolean }[] = [
  { label: "Five days of instructor-led training", confirmed: true },
  { label: "CompTIA Cloud+ examination preparation", confirmed: true },
  { label: "One CompTIA Cloud+ examination voucher (one examination attempt)", confirmed: true },
  // Proposed additional inclusions, subject to training team confirmation.
  { label: "Participant training materials", confirmed: false },
  { label: "Practical learning exercises", confirmed: false },
  { label: "Enterprise cloud infrastructure case studies", confirmed: false },
  { label: "Examination preparation questions", confirmed: false },
  { label: "Mock examination or practice assessment", confirmed: false },
  { label: "Examination registration guidance", confirmed: false },
  { label: "Metaskills Certificate of Completion, subject to completion requirements", confirmed: false },
];

/** Training technologies are advertised only once the training team approves them. */
export const cloudPlusTrainingTechnologies: { label: string; confirmed: boolean }[] = [
  { label: "Linux virtual machines", confirmed: false },
  { label: "Cloud demonstration environments", confirmed: false },
  { label: "Git", confirmed: false },
  { label: "Docker", confirmed: false },
  { label: "Kubernetes", confirmed: false },
  { label: "Infrastructure as Code tools", confirmed: false },
  { label: "Infrastructure monitoring and logging tools", confirmed: false },
  { label: "Isolated troubleshooting environments", confirmed: false },
];
const approvedTechnologies = cloudPlusTrainingTechnologies.filter(item => item.confirmed).map(item => item.label);

/** Case-study deliverables are published only after the training team confirms them. */
export const cloudPlusCaseStudyDeliverables: { label: string; confirmed: boolean }[] = [
  { label: "Cloud architecture diagram", confirmed: false },
  { label: "Infrastructure deployment plan", confirmed: false },
  { label: "Cloud security checklist", confirmed: false },
  { label: "Infrastructure monitoring plan", confirmed: false },
  { label: "Backup and recovery strategy", confirmed: false },
  { label: "Troubleshooting and remediation report", confirmed: false },
];

export const cloudPlusCourse: Course = {
  slug: COURSE_ID,
  title: COURSE_NAME,
  // Matches the Cloud and DevOps category page, which lists courses by this category name.
  category: "Cloud and DevOps",
  categoryLabel: "Cloud, DevOps & AI Stack",
  tagline: "Build, Deploy, Secure and Manage Modern Cloud Infrastructure.",
  heroImage,
  heroAlt: "Illustrative image of cloud infrastructure engineers reviewing an operations dashboard in an enterprise data centre.",
  generatedHero: true,
  reviewPreview: true,
  overview: [
    "Develop the practical knowledge and technical capabilities required to deploy, manage, secure and troubleshoot modern enterprise cloud infrastructure.",
    "The CompTIA Cloud+ Certification Preparation programme equips IT professionals with vendor-neutral cloud computing competencies covering cloud architecture, infrastructure deployment, operations, security, DevOps and troubleshooting.",
    `This intensive five-day instructor-led programme combines structured technical instruction, enterprise infrastructure scenarios, practical learning activities and examination preparation aligned with the CompTIA Cloud+ ${EXAM_CODE} examination objectives.`,
    "Participants will develop transferable competencies applicable across public, private, hybrid and multi-cloud environments.",
  ],
  highlights: [
    "Five-day intensive training",
    "Vendor-neutral cloud certification",
    "Six examination domains",
    "Enterprise cloud infrastructure",
    "Cloud deployment and operations",
    "Cloud security and DevOps",
    "Practical infrastructure scenarios",
    "Examination voucher included",
    "One certification examination attempt",
  ],
  about: [
    "Cloud computing forms the foundation of modern enterprise technology, digital transformation, artificial intelligence, software engineering and cybersecurity.",
    "Organisations increasingly require professionals who understand how to deploy, operate and secure infrastructure across different cloud environments while maintaining reliability, performance, scalability and cost efficiency.",
    "CompTIA Cloud+ is a vendor-neutral professional certification designed to validate cloud infrastructure knowledge and operational competencies.",
    "Unlike certifications focused on a single cloud service provider, Cloud+ develops transferable knowledge applicable across multiple cloud platforms.",
    "This programme covers the complete cloud infrastructure lifecycle, from architecture and deployment to operational management, security, automation and troubleshooting.",
    "Participants will also explore contemporary infrastructure practices involving virtualisation, containerisation, Infrastructure as Code, DevOps and cloud-native architecture.",
  ],
  whyAttend: "CompTIA Cloud+ is a vendor-neutral certification that complements platform-specific AWS, Microsoft Azure and Google Cloud certifications. This programme develops professional capabilities in:",
  whyAttendList: [
    "Enterprise cloud infrastructure management",
    "Cloud migration and digital transformation",
    "Hybrid and multi-cloud environments",
    "Infrastructure provisioning",
    "Cloud security and governance",
    "Infrastructure automation",
    "Cloud operations and monitoring",
    "Performance optimisation",
    "Cloud cost and resource management",
    "Business continuity and disaster recovery",
    "Containerised application infrastructure",
    "Cloud infrastructure troubleshooting",
  ],
  objectives: [
    "Explain public, private, hybrid and multi-cloud deployment models.",
    "Differentiate IaaS, PaaS, SaaS and serverless computing.",
    "Interpret enterprise cloud architecture requirements.",
    "Evaluate cloud compute, networking and storage resources.",
    "Select appropriate infrastructure resources based on workload requirements.",
    "Understand virtualisation and container technologies.",
    "Plan cloud migration and infrastructure deployment.",
    "Apply scalability, availability and resilience principles.",
    "Evaluate identity and access management controls.",
    "Apply cloud security and data protection principles.",
    "Understand infrastructure monitoring, logging and alerting.",
    "Evaluate cloud resource utilisation and costs.",
    "Apply backup and disaster recovery concepts.",
    "Understand Infrastructure as Code and infrastructure automation.",
    "Explain DevOps and CI/CD workflows.",
    "Diagnose infrastructure and deployment issues.",
    "Apply structured cloud troubleshooting methodologies.",
    "Assess infrastructure security and operational risks.",
    "Prepare systematically for the CompTIA Cloud+ examination.",
  ],
  whoShouldAttend: [
    "Cloud engineers",
    "Cloud administrators",
    "Systems administrators",
    "Infrastructure engineers",
    "Network engineers",
    "DevOps engineers",
    "Cloud operations professionals",
    "IT support specialists",
    "Technical support engineers",
    "Infrastructure architects",
    "Cybersecurity professionals",
    "Technology consultants",
    "Data centre professionals",
    "Government and public-sector technology personnel",
    "IT professionals transitioning into cloud engineering roles",
  ],
  prerequisites: [
    "Foundational IT infrastructure knowledge.",
    "Basic networking knowledge.",
    "Familiarity with Windows or Linux operating systems.",
    "Basic systems administration knowledge.",
    "Understanding of virtualisation.",
    "Foundational cybersecurity knowledge.",
  ],
  prerequisitesNote: "CompTIA recommends approximately two to three years of relevant hands-on experience in systems administration or cloud engineering. CompTIA Network+ and Server+ knowledge, or equivalent competencies, are recommended. These are recommended prerequisites rather than mandatory certification requirements.",
  curriculumHeading: "Detailed Programme Curriculum",
  curriculumIntro: `The programme covers all six CompTIA Cloud+ ${EXAM_CODE} examination domains. Weightings shown are the examination domain weightings published by CompTIA.`,
  domainOverview: { heading: "Examination Domain Overview", domains: cloudPlusDomains, sourceLabel: "Official certification reference: CompTIA Cloud+", sourceHref: CLOUD_PLUS_SOURCE_URL },
  curriculum: cloudPlusDomains.map((domain, index) => ({
    title: `Module ${index + 1} — ${moduleContent[index].title}`,
    weighting: `${domain.weight}%`,
    topics: moduleContent[index].topics,
    practical: moduleContent[index].practical,
  })),
  structureHeading: "Five-Day Training Agenda",
  courseDesign: "Five training days (40 hours) of instructor-led classroom training, combining structured technical instruction, enterprise infrastructure scenarios, practical learning activities and examination preparation. Practical activities are subject to the trainer-approved lesson plan and available training resources.",
  schedule: [
    {
      day: "Day 1 — Cloud Architecture and Infrastructure Design",
      items: [],
      sessions: [
        { label: "Morning", items: ["Programme and examination orientation", "Cloud service and deployment models", "Shared responsibility model", "Compute infrastructure", "Virtualisation and availability"] },
        { label: "Afternoon", items: ["Cloud networking", "Storage and database technologies", "Containerisation", "Enterprise cloud architecture case study", "Knowledge review"] },
      ],
    },
    {
      day: "Day 2 — Cloud Deployment and Infrastructure Provisioning",
      items: [],
      sessions: [
        { label: "Morning", items: ["Cloud deployment planning", "Infrastructure resource selection", "Migration strategies", "Virtual machine and container deployment"] },
        { label: "Afternoon", items: ["Infrastructure configuration", "Infrastructure as Code", "Deployment automation", "Validation and rollback", "Guided practical exercise"] },
      ],
    },
    {
      day: "Day 3 — Cloud Operations and Infrastructure Resilience",
      items: [],
      sessions: [
        { label: "Morning", items: ["Infrastructure monitoring", "Logging and metrics", "Capacity planning", "Resource management", "Scaling strategies"] },
        { label: "Afternoon", items: ["Performance optimisation", "Backup and disaster recovery", "Resource lifecycle management", "Cloud cost optimisation", "Cloud operations case study"] },
      ],
    },
    {
      day: "Day 4 — Cloud Security and DevOps",
      items: [],
      sessions: [
        { label: "Morning", items: ["Cloud security responsibilities", "Identity and access management", "Network security", "Encryption and secrets management", "Security monitoring"] },
        { label: "Afternoon", items: ["DevOps principles", "Git and version control", "CI/CD workflows", "Infrastructure automation", "Containers and orchestration", "Secure infrastructure delivery exercise"] },
      ],
    },
    {
      day: "Day 5 — Cloud Troubleshooting and Examination Preparation",
      items: [],
      sessions: [
        { label: "Morning", items: ["Structured troubleshooting", "Infrastructure and connectivity problems", "Security and deployment failures", "Integrated cloud troubleshooting scenario"] },
        { label: "Afternoon", items: ["Cross-domain examination revision", "Performance-based examination question strategies", "Timed practice assessment", "Guided assessment review", "Individual knowledge-gap assessment", "Examination preparation roadmap", "Examination voucher and registration guidance"] },
      ],
    },
  ],
  caseStudy: {
    heading: "From Cloud Architecture to Operational Readiness",
    body: [
      "A progressive enterprise infrastructure scenario runs throughout the five-day programme.",
      "Participants examine how an organisation can design, deploy, secure and operate a scalable cloud infrastructure while maintaining service availability and controlling operational costs.",
    ],
    activities: [
      "Business and technical requirements analysis",
      "Cloud architecture design",
      "Compute and storage selection",
      "Network configuration planning",
      "Infrastructure deployment planning",
      "Identity and security controls",
      "Infrastructure automation",
      "Cloud monitoring",
      "Backup and disaster recovery",
      "Infrastructure troubleshooting",
    ],
    deliverables: cloudPlusCaseStudyDeliverables.filter(item => item.confirmed).map(item => item.label),
  },
  nextRunDate: COURSE_RUN,
  trainingDates: ["2027-01-18", "2027-01-19", "2027-01-20", "2027-01-21", "2027-01-22"],
  fees: {
    selfSponsored: `${COURSE_FEE} — examination voucher included`,
    corporateSmall: "Contact us for corporate training rates.",
    corporateLarge: "Contact us for corporate training rates.",
  },
  feeNotes: [
    "Inclusive of training and one CompTIA Cloud+ certification examination voucher.",
    "The voucher covers one examination attempt; the examination fee is not charged separately.",
    "Not included: examination retakes, additional examination vouchers, official CompTIA CertMaster subscriptions, extended cloud computing credits, personal cloud subscriptions and certification renewal fees.",
  ],
  feeInclusions: cloudPlusFeeInclusions.filter(item => item.confirmed).map(item => item.label),
  duration: "5 training days (40 hours)",
  level: "Intermediate",
  deliveryMode: "Instructor-led classroom training",
  certificationStatus: "CompTIA Cloud+ examination voucher included (one attempt)",
  examFacts: [
    { label: "Certification", value: "CompTIA Cloud+" },
    { label: "Examination code", value: EXAM_CODE },
    { label: "Version", value: "V4" },
    { label: "Maximum questions", value: "90" },
    { label: "Examination duration", value: "90 minutes" },
    { label: "Question types", value: "Multiple-choice and performance-based" },
    { label: "Passing scaled score", value: "750 (on a scale of 100–900)" },
    { label: "Examination delivery", value: "Pearson VUE" },
    { label: "Examination voucher", value: "Included" },
    { label: "Examination attempts", value: "One" },
  ],
  certificationNote: [
    "The examination is scheduled separately from the training programme.",
    "Participants must pass the official CompTIA examination to obtain certification.",
    "Course attendance alone does not confer CompTIA Cloud+ certification.",
    "The passing score is a scaled score rather than a direct percentage of correctly answered questions.",
  ],
  detailSections: [
    {
      heading: "Examination Voucher Terms",
      intro: "Each enrolled participant receives one examination voucher for one CompTIA Cloud+ certification examination attempt. The voucher is subject to:",
      items: [
        "CompTIA examination voucher conditions",
        "Applicable country restrictions",
        "Examination version compatibility",
        "Voucher validity and expiry",
        "Examination appointment availability",
        "Pearson VUE examination policies",
        "Cancellation and rescheduling conditions",
      ],
      notes: ["Additional examination attempts are not included."],
    },
    {
      heading: "Training Environment and Requirements",
      intro: "Participants are recommended to bring or have:",
      items: [
        "Laptop and charger",
        "Modern web browser",
        "Stable internet connectivity",
        "Basic command-line knowledge",
        "Administrator rights where software installation is required",
      ],
      notes: [
        ...(approvedTechnologies.length ? [`Training technologies: ${approvedTechnologies.join(", ")}.`] : []),
        "Practical work uses approved sandbox training environments rather than production systems.",
        "Any additional personal subscription a participant would need is disclosed before enrolment.",
      ],
    },
    {
      heading: "Career Pathways",
      intro: "Suggested professional development pathway: IT Infrastructure Fundamentals → CompTIA Cloud+ → AWS or Linux Administration → Kubernetes → Advanced Cloud and DevOps Engineering. Relevant career roles include:",
      items: [
        "Cloud Engineer",
        "Cloud Administrator",
        "Infrastructure Engineer",
        "Systems Administrator",
        "Cloud Operations Engineer",
        "DevOps Engineer",
        "Cloud Security Engineer",
        "Infrastructure Consultant",
      ],
    },
  ],
  faqs: [
    { question: "Is the CompTIA Cloud+ examination included?", answer: "Yes. The S$3,000 course fee includes one CompTIA Cloud+ examination voucher for one examination attempt." },
    { question: "Are examination retakes included?", answer: "No. Additional attempts require separate arrangements." },
    { question: "Which examination version is covered?", answer: "CompTIA Cloud+ CV0-004, subject to the examination version applicable at the time of training." },
    { question: "Is Cloud+ specific to AWS or Microsoft Azure?", answer: "No. Cloud+ is a vendor-neutral certification covering transferable cloud infrastructure competencies." },
    { question: "Do I need an existing cloud certification?", answer: "No. However, foundational IT infrastructure, networking and systems administration knowledge is recommended." },
    { question: "Is this course suitable for beginners?", answer: "The programme is intended for IT professionals with foundational technical knowledge." },
    { question: "Does the course include practical activities?", answer: "The programme incorporates enterprise infrastructure scenarios and practical learning activities based on the approved training environment." },
    { question: "Will I become Cloud+ certified after completing the course?", answer: "Participants must pass the official CompTIA examination to obtain certification." },
    { question: "When will I take the examination?", answer: "The examination is separately scheduled, subject to appointment availability and voucher validity." },
    { question: "Can my organisation arrange private training?", answer: "Yes. Dedicated corporate and government training arrangements are available upon enquiry." },
  ],
  corporateTraining: {
    heading: "Develop Enterprise Cloud Infrastructure Capabilities",
    body: [
      "Metaskills Institute supports organisations seeking to strengthen the technical capabilities of cloud engineers, infrastructure teams, IT operations personnel and technology professionals.",
      "Dedicated Cloud+ preparation programmes can be arranged for organisations requiring private training cohorts and customised learning arrangements.",
    ],
    optionsLabel: "Potential customisation options",
    options: [
      "Private group training",
      "Customised training schedules",
      "Enterprise infrastructure case studies",
      "Hybrid and multi-cloud architecture",
      "Infrastructure security and governance",
      "Government and regulated-sector training requirements",
      "Approved restricted training environments",
    ],
    cta: "Request Corporate Training",
  },
  // Only programmes that exist on the site are listed; unknown slugs are ignored by the course page.
  relatedSlugs: [
    "comptia-a-plus-certification-preparation",
    "comptia-cysa-plus-certification-preparation",
    "aws-certified-solutions-architect-associate",
    "red-hat-enterprise-linux-rhcsa-preparation",
    "cka-certified-kubernetes-administrator",
    "aws-cloud-solutions-architecture-devops",
  ],
  trademarkDisclaimer: "CompTIA and CompTIA Cloud+ are trademarks of CompTIA, Inc. Certification examination requirements and credential awards are governed by CompTIA. Completion of this preparation programme does not automatically confer CompTIA Cloud+ certification.",
  // Each enquiry names the course, its ID, the run, the published fee and whether it is an individual or corporate enquiry.
  whatsappMessage: `Hi, I would like to enquire about ${COURSE_NAME} (Course ID: ${COURSE_ID}). Course run: ${COURSE_RUN}. Published fee: ${COURSE_FEE}, examination voucher included. Enquiry type: Individual.`,
  corporateEnquiryMessage: `Hi, I would like to enquire about corporate training for ${COURSE_NAME} (Course ID: ${COURSE_ID}). Course run: ${COURSE_RUN} or a private run. Published fee: ${COURSE_FEE}, examination voucher included. Enquiry type: Corporate.`,
  seoTitle: "CompTIA Cloud+ Certification Training Singapore | Exam Included | Metaskills",
  seoDescription: "Prepare for CompTIA Cloud+ CV0-004 with Metaskills Institute's five-day instructor-led cloud certification programme in Singapore. S$3,000 inclusive of one examination voucher.",
  seoKeywords: [
    "CompTIA Cloud+ Singapore",
    "CompTIA Cloud+ training Singapore",
    "CompTIA Cloud+ CV0-004",
    "Cloud certification Singapore",
    "Cloud infrastructure training",
    "Cloud engineering certification",
    "Cloud administration training",
    "Cloud certification with examination voucher",
    "Vendor-neutral cloud certification",
    "Corporate cloud training Singapore",
    "DevOps infrastructure training",
  ],
};
