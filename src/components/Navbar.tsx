import { getOctoberCourse } from "@/data/coursesOctober";
import { kubernetesCoachingCourses } from "@/data/coursesKubernetes";
import { oscpCourse } from "@/data/coursesOffSec";
import { quantumCourse, quantumTrack, localizeQuantumCourse } from "@/data/coursesQuantum";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronRight, ChevronDown, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "@/assets/metaskills-logo.png";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

interface NavItem {
  label: string;
  href: string;
  isSubItem?: boolean;
  unclickable?: boolean;
}

interface NavCategory {
  label: string;
  href: string;
  subItems: NavItem[];
}

interface NavGroup {
  label: string;
  items?: NavItem[];
  categories?: NavCategory[];
}

const languages = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "zh", label: "中文", flag: "🇨🇳" },
  { code: "vi", label: "VI", flag: "🇻🇳" },
];

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [labsOpen, setLabsOpen] = useState(false);
  const [programmesOpen, setProgrammesOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  
  

  const labsRef = useRef<HTMLDivElement>(null);
  const programmesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  
  const langRef = useRef<HTMLDivElement>(null);
  const langRefMobile = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const navGroups: NavGroup[] = [
    {
      label: t("nav.aboutMetaskills"),
      items: [
        { label: t("nav.aboutUs"), href: "/about" },
        { label: t("nav.ourFaculty"), href: "/faculty" },
        { label: t("nav.partners"), href: "/partners" },
        { label: t("nav.ourClients"), href: "/clients" },
      ],
    },
    {
      label: t("nav.programmes"),
      items: [
        { label: t("liveLabs.financeLiteracy.title"), href: "/metaskills-activity-studio" },
        { label: t("nav.certificationStatus"), href: "/certifications/verify" },
      ],
      categories: [
        {
          label: "AI Stack Masterclasses",
          href: "/ai-stack-masterclasses",
          subItems: [
            { label: "Hermes/Openclaw: Agentic AI / Personal AI Agent", href: "/ai-stack-masterclasses", unclickable: true },
            { label: "Frontier LLM Masterclasses (ChatGPT, Claude, Gemini, Grok & more)", href: "/ai-stack-masterclasses", unclickable: true },
            { label: "AI Automation (n8n, Zapier, Make.com)", href: "/ai-stack-masterclasses", unclickable: true },
            { label: "AI Coding (Lovable, Cursor, GitHub Copilot)", href: "/ai-stack-masterclasses", unclickable: true },
            { label: "AI Research & Media (NotebookLM, Perplexity, Veo 3, CapCut)", href: "/ai-stack-masterclasses", unclickable: true },
          ],
        },
        {
          label: t("programmes.fintechTitle"),
          href: "/programmes",
          subItems: [
            { label: t("courses.aiLiteracyFinance.title"), href: "/course/ai-literacy-for-finance-professionals" },
            { label: t("courses.aiFluencyFinance.title"), href: "/course/ai-fluency-for-finance-professionals" },
            { label: t("courses.aiStrategyGovernance.title"), href: "/course/ai-strategy-governance-ethical-leadership" },
            { label: t("courses.rmEngagement.title"), href: "/course/rm-client-engagement-strategies" },
            { label: t("courses.rmNeedsAnalysis.title"), href: "/course/rm-needs-analysis-portfolio-management" },
            { label: t("courses.rmExperienceRetention.title"), href: "/course/rm-client-experience-retention" },
            { label: t("courses.algoTradingL1.title"), href: "/course/algorithmic-trading-level-1" },
            { label: t("courses.algoTradingL2.title"), href: "/course/algorithmic-trading-level-2" },
            { label: "The AI-Powered Investor Series", href: "/programmes", unclickable: true },
          ],
        },
        {
          label: t("programmes.aiEduTitle"),
          href: "/programmes",
          subItems: [
            { label: "Introduction to Artificial Intelligence — AI Literacy Foundation", href: "/introduction-to-artificial-intelligence" },
            { label: t("courses.aiTrainingDesign.title"), href: "/course/ai-training-design-curriculum" },
            { label: t("courses.buildAiTutors.title"), href: "/course/build-ai-tutors-adaptive-learning" },
          ],
        },
        {
          label: t("programmes.certificationsTitle"),
          href: "/programmes",
          subItems: [
            { label: "Professional Certificate in Applied AI", href: "/professional-certificate-in-Applied-AI" },
            { label: "Advanced Certificate in AI-Powered Business Analytics", href: "/advanced-certificate-ai-powered-business-analytics" },
            { label: t("courses.certifiedDataAnalyst.title"), href: "/course/certified-data-analyst" },
            { label: t("courses.certifiedDataScientist.title"), href: "/course/certified-data-scientist" },
            { label: t("courses.awsCloudDevOps.title"), href: "/course/aws-cloud-solutions-architecture-devops" },
            { label: "Professional Certificate in Python Automation and Data Operations", href: "/course/professional-certificate-python-automation-data-operations" },
            { label: "Professional Certificate in Modern Web Application Development", href: "/course/professional-certificate-modern-web-application-development" },
            { label: "Certificate in Foundational Digital Technology", href: "/course/certificate-foundational-digital-technology" },
          ],
        },
        {
          label: t("programmes.aiLeadTitle"),
          href: "/programmes",
          subItems: [
            { label: t("courses.aiStrategyLeaders.title"), href: "/course/ai-strategy-roadmap-leaders" },
            { label: t("courses.aiAccountability.title"), href: "/course/ai-accountability-when-ai-decides" },
            { label: t("courses.governingAiAgents.title"), href: "/course/governing-ai-agents-trust-boundaries" },
            { label: "Strategic AI Compute and Optimisation", href: "/ai-native-prototyping-compute-constraints" },
          ],
        },
        {
          label: t("programmes.agenticEngTitle"),
          href: "/programmes",
          subItems: [
            { label: t("courses.agenticFoundations.title"), href: "/course/agentic-ai-foundations" },
            { label: t("courses.agenticUseCase.title"), href: "/course/agentic-ai-use-case" },
            { label: t("courses.agenticDeploy.title"), href: "/course/agentic-ai-deploy-secure-systems" },
            { label: t("courses.secureAgenticInfra.title"), href: "/course/secure-agentic-ai-infrastructure" },
          ],
        },
        {
          label: t("programmes.aiAutoTitle"),
          href: "/programmes",
          subItems: [
            { label: t("courses.riseAiAgents.title"), href: "/course/rise-of-ai-agents-2026" },
            { label: t("courses.buildAiNoCode.title"), href: "/course/build-ai-workflows-no-code" },
            { label: t("courses.designAiPlainLang.title"), href: "/course/design-ai-automations-plain-language" },
            { label: t("courses.buildAiAssistant.title"), href: "/course/build-your-own-ai-assistant" },
          ],
        },
        {
          label: t("programmes.vibeDevTitle"),
          href: "/programmes",
          subItems: [
            { label: getOctoberCourse("build-operational-tools-ai-coding-agents")?.title || "Build Operational Tools with AI Coding Agents", href: "/course/build-operational-tools-ai-coding-agents" },
            { label: t("courses.vibeCodingDigitalBuilders.title"), href: "/course/vibe-coding-for-digital-builders" },
            { label: t("courses.gptKnowledgeBase.title"), href: "/course/gpt-your-organisation-knowledge-base" },
          ],
        },
        {
          label: t("programmes.dataTitle"),
          href: "/programmes",
          subItems: [
            { label: t("courses.pythonDataAnalytics.title"), href: "/course/python-programming-for-data-analytics" },
            { label: t("courses.aiBizAnalyticsModule1.title"), href: "/course/foundations-business-analytics-ai-concepts-frameworks" },
            { label: t("courses.aiBizAnalyticsModule2.title"), href: "/course/data-preparation-cleaning-power-query-ai-copilots" },
            { label: t("courses.aiBizAnalyticsModule3.title"), href: "/course/business-analytics-models-dax-chatgpt" },
            { label: t("courses.aiBizAnalyticsModule4.title"), href: "/course/data-storytelling-dashboards-power-bi-ai-copilots" },
            { label: t("courses.aiBizAnalyticsModule5.title"), href: "/course/business-dashboard-decision-support-power-bi-ai-copilots" },
            { label: t("courses.aiBizAnalyticsModule6.title"), href: "/course/task-automation-macros-vba-ai-copilots" },
          ],
        },
        {
          label: t("programmes.mccFoundTitle"),
          href: "/programmes",
          subItems: [
            { label: t("courses.cyberRolesThreats.title"), href: "/course/cybersecurity-roles-threats-pathways" },
            { label: t("courses.mccFoundation.title"), href: "/course/mcc-plus-cyber-defence-foundation" },
            { label: t("courses.mccSecurityOps.title"), href: "/course/mcc-plus-security-operations" },
            { label: t("courses.mccThreatHunting.title"), href: "/course/mcc-plus-threat-hunting-blue-team" },
            { label: getOctoberCourse("comptia-a-plus-certification-preparation")?.title || "CompTIA A+ Certification Preparation", href: "/course/comptia-a-plus-certification-preparation" },
            { label: getOctoberCourse("comptia-cysa-plus-certification-preparation")?.title || "CompTIA CySA+ Certification Preparation", href: "/course/comptia-cysa-plus-certification-preparation" },
            { label: getOctoberCourse("cissp-certification-preparation")?.title || "CISSP® Certification Preparation", href: "/course/cissp-certification-preparation" },
          ],
        },
        {
          label: t("programmes.mccOffTitle"),
          href: "/programmes",
          subItems: [
            { label: t("courses.mccOffensiveCyber.title"), href: "/course/mcc-plus-offensive-cyber-fundamentals" },
            { label: t("courses.mccDigitalForensics.title"), href: "/course/mcc-plus-digital-forensics" },
            { label: t("courses.mccAiSecurity.title"), href: "/course/mcc-plus-ai-security-autonomous-defence" },
            { label: t("courses.aiWargaming.title"), href: "/course/ai-wargaming-test-decisions" },
          ],
        },
        {
          label: `${t(quantumTrack.titleKey)} · ${t("quantum.new")}`,
          href: `/programmes#${quantumTrack.id}`,
          subItems: [{ label: localizeQuantumCourse(quantumCourse, i18n.resolvedLanguage || i18n.language).title, href: `/course/${quantumCourse.slug}` }],
        },
        {
          label: t("programmes.cloudAiStackTitle"),
          href: "/course-category/cloud-devops-ai-stack",
          subItems: [
            { label: "Red Hat Enterprise Linux Administration – RHCSA Preparation", href: "/course/red-hat-enterprise-linux-rhcsa-preparation" },
            { label: "Red Hat Learning Subscription – Standard & Premium", href: "/programmes/cloud-devops-ai/red-hat-learning-subscription" },
            { label: "AWS Certified Solutions Architect – Associate", href: "/course/aws-certified-solutions-architect-associate" },
            ...kubernetesCoachingCourses.map(course => ({ label: course.title, href: course.routePath || `/courses/${course.slug}` })),
            { label: t("courses.awsCloudDevOps.title"), href: "/course/aws-cloud-solutions-architecture-devops" },
            { label: getOctoberCourse("comptia-cloud-plus-certification-preparation")?.title || "CompTIA Cloud+ Certification Preparation", href: "/course/comptia-cloud-plus-certification-preparation" },
            { label: oscpCourse.title, href: oscpCourse.routePath || `/courses/${oscpCourse.slug}` },
          ],
        },
        {
          label: "FinOps",
          href: "/programmes/finops",
          subItems: [
            { label: "FinOps Foundation™ Full Catalog Access", href: "/course/finops-foundation-full-catalog" },
          ],
        },
      ],
    },
    {
      label: t("nav.consulting"),
      items: [
        { label: t("nav.consulting"), href: "/consulting" },
      ],
    },
    {
      label: t("nav.contact", "Contact Us"),
      items: [
        { label: t("nav.learningSpaces"), href: "/locations" },
        { label: t("nav.howToApply"), href: "/admissions" },
        { label: t("nav.courseFeesAndFunding"), href: "/admissions#fees" },
      ],
    },
    {
      label: t("nav.msiLiveLabs"),
      items: [
        { label: t("liveLabs.overview"), href: "/live-labs" },
        { label: t("nav.agenticAIGovernance"), href: "/agentic-ai-governance" },
      ],
      categories: [
        {
          label: t("liveLabs.textCodeLab"),
          href: "/live-labs",
          subItems: [
            { label: "LLM Playground (OpenWeights)", href: "/llm-playground" },
          ],
        },
        {
          label: t("liveLabs.mediaLab"),
          href: "/live-labs",
          subItems: [
            { label: "AI Media Studio (OpenWeights)", href: "/ai-video-studio" },
            { label: "AI Song Generation Studio", href: "/ai-song-studio" },
          ],
        },
      ],
    },
  ];

  const topNavItems = [
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.programmes"), href: "/programmes" },
    { label: t("nav.consulting"), href: "/consulting" },
    { label: t("nav.faculty"), href: "/faculty" },
  ];

  

  const toggleCategory = (label: string) => {
    setExpandedCategory((prev) => (prev === label ? null : label));
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        langRef.current && !langRef.current.contains(e.target as Node) &&
        langRefMobile.current && !langRefMobile.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
      if (programmesRef.current && !programmesRef.current.contains(e.target as Node)) {
        setProgrammesOpen(false);
      }
      if (labsRef.current && !labsRef.current.contains(e.target as Node)) {
        setLabsOpen(false);
      }
      if (contactRef.current && !contactRef.current.contains(e.target as Node)) {
        setContactOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const resolvedLang = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const currentLang = languages.find((l) => l.code === resolvedLang) || languages[0];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border transition-colors duration-500">
        <div className="max-w-[1140px] mx-auto px-6 flex items-center justify-between h-20 md:h-[90px]">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-foreground hover:text-primary transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Metaskills Institute" className="h-12 md:h-[58px] w-auto object-contain" />
            </Link>
          </div>

          {/* Mobile language selector */}
          <div className="lg:hidden relative" ref={langRefMobile}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 text-xs font-medium text-foreground/70 hover:text-primary transition-colors"
              aria-label="Select language"
            >
              <Globe size={15} />
              <span>{currentLang.flag}</span>
            </button>
            {langOpen && (
              <div className="absolute top-full right-0 mt-2 bg-card border border-border rounded-lg shadow-xl overflow-hidden min-w-[130px] animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { i18n.changeLanguage(lang.code); setLangOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                      i18n.language === lang.code
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted"
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="hidden lg:flex items-center gap-7">
            {topNavItems.map((item) => item.href === "/programmes" ? (
              <div key={item.href} ref={programmesRef} className="relative">
                <button
                  onClick={() => setProgrammesOpen(!programmesOpen)}
                  aria-expanded={programmesOpen}
                  className={`flex items-center gap-1 text-[13px] font-medium tracking-wide transition-colors ${
                    location.pathname === "/programmes" || location.pathname === "/metaskills-activity-studio" || location.pathname === "/certifications/verify"
                      ? "text-primary"
                      : "text-foreground/70 hover:text-primary"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={14} />
                </button>
                {programmesOpen && (
                  <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-xl overflow-hidden min-w-[280px] animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                    {[
                      { label: t("nav.allProgrammes"), href: "/programmes" },
                      { label: t("liveLabs.financeLiteracy.title"), href: "/metaskills-activity-studio" },
                      { label: t("nav.certificationStatus"), href: "/certifications/verify" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={() => setProgrammesOpen(false)}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          location.pathname === link.href
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-foreground/80 hover:bg-muted hover:text-primary"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className={`text-[13px] font-medium tracking-wide transition-colors ${
                  location.pathname === item.href ? "text-primary" : "text-foreground/70 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Live Labs dropdown */}
            <div ref={labsRef} className="relative">
              <button
                onClick={() => setLabsOpen(!labsOpen)}
                className={`flex items-center gap-1 text-[13px] font-medium tracking-wide transition-colors ${
                  ["/live-labs", "/agentic-ai-governance", "/ai-video-studio", "/llm-playground", "/ai-song-studio"].includes(location.pathname)
                    ? "text-primary"
                    : "text-foreground/70 hover:text-primary"
                }`}
              >
                <span>{t("nav.msiLiveLabs")}</span>
                <ChevronDown size={14} />
              </button>
              {labsOpen && (
                <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-xl overflow-hidden min-w-[280px] animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <Link
                    to="/live-labs"
                    onClick={() => setLabsOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === "/live-labs"
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted hover:text-primary"
                    }`}
                  >
                    {t("liveLabs.overview")}
                  </Link>
                  <Link
                    to="/agentic-ai-governance"
                    onClick={() => setLabsOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === "/agentic-ai-governance"
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted hover:text-primary"
                    }`}
                  >
                    {t("nav.agenticAIGovernance")}
                  </Link>

                  <div className="border-t border-border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t("liveLabs.textCodeLab")}
                  </div>
                  <Link
                    to="/llm-playground"
                    onClick={() => setLabsOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === "/llm-playground"
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted hover:text-primary"
                    }`}
                  >
                    LLM Playground (OpenWeights)
                  </Link>

                  <div className="border-t border-border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t("liveLabs.mediaLab")}
                  </div>
                  <Link
                    to="/ai-video-studio"
                    onClick={() => setLabsOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === "/ai-video-studio"
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted hover:text-primary"
                    }`}
                  >
                    AI Media Studio (OpenWeights)
                  </Link>
                  <Link
                    to="/ai-song-studio"
                    onClick={() => setLabsOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === "/ai-song-studio"
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted hover:text-primary"
                    }`}
                  >
                    AI Song Generation Studio
                  </Link>



                </div>
              )}
            </div>


            
            {/* Contact Us dropdown */}
            <div ref={contactRef} className="relative">
              <button
                onClick={() => setContactOpen(!contactOpen)}
                className={`flex items-center gap-1 text-[13px] font-medium tracking-wide transition-colors ${
                  location.pathname === "/locations" || location.pathname === "/admissions"
                    ? "text-primary"
                    : "text-foreground/70 hover:text-primary"
                }`}
              >
                <span>{t("nav.contact", "Contact Us")}</span>
                <ChevronDown size={14} />
              </button>
              {contactOpen && (
                <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-xl overflow-hidden min-w-[280px] animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <Link
                    to="/locations"
                    onClick={() => setContactOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === "/locations"
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted hover:text-primary"
                    }`}
                  >
                    {t("nav.contact", "Contact Us")}
                  </Link>
                  <Link
                    to="/admissions"
                    onClick={() => setContactOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === "/admissions"
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted hover:text-primary"
                    }`}
                  >
                    {t("nav.howToApply")}
                  </Link>
                  <Link
                    to="/admissions#fees"
                    onClick={() => setContactOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === "/admissions"
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted hover:text-primary"
                    }`}
                  >
                    {t("nav.courseFeesAndFunding")}
                  </Link>
                  <div className="border-t border-border px-4 py-3 bg-muted/30">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      {t("contact.reachUs", "Reach us")}
                    </p>
                    <a
                      href="https://wa.me/6589866146?text=Hi%20I%27m%20interested%20in%20your%20AI%20training%20and%20solutions.%20Can%20you%20advise"
                target="_blank"
                rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors mb-1.5"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                      <span>{t("contact.whatsappUs", "WhatsApp Us")}</span>
                    </a>
                    <a
                      href="mailto:admissions@metaskills.sg"
                      className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
                    >
                      <span className="text-base">✉️</span>
                      <span>{t("contact.admissionsEmail", "admissions@metaskills.sg")}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Language selector - desktop */}
            <div ref={langRef} className="relative ml-1">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-[13px] font-medium text-foreground/70 hover:text-primary transition-colors"
                aria-label="Select language"
              >
                <Globe size={16} />
                <span>{currentLang.flag} {currentLang.label}</span>
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-2 bg-card border border-border rounded-lg shadow-xl overflow-hidden min-w-[140px] animate-in fade-in slide-in-from-top-2 duration-200">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => { i18n.changeLanguage(lang.code); setLangOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                        i18n.language === lang.code
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-foreground/80 hover:bg-muted"
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-full max-w-md bg-card shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between px-6 h-20 md:h-[90px] border-b border-border">
                <Link to="/" onClick={() => setMenuOpen(false)}>
                  <img src={logo} alt="Metaskills Institute" className="h-12 w-auto object-contain" />
                </Link>
                <button onClick={() => setMenuOpen(false)} className="text-foreground hover:text-primary transition-colors">
                  <X size={22} />
                </button>
              </div>

              <div className="px-6 py-8 space-y-8">
                {navGroups.map((group) => (
                  <div key={group.label}>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                      {group.label}
                    </h3>

                    {group.items && (
                      <ul className="space-y-1">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              to={item.href}
                              onClick={() => setMenuOpen(false)}
                              className={`flex items-center justify-between py-2.5 px-3 rounded-sm text-sm transition-colors group ${
                                location.pathname === item.href
                                  ? "bg-primary/10 text-primary font-medium"
                                  : "text-foreground/80 hover:bg-muted hover:text-primary"
                              }`}
                            >
                              <span>{item.label}</span>
                              <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    {group.categories && (
                      <ul className="space-y-1">
                        <li>
                          <Link
                            to="/programmes"
                            onClick={() => setMenuOpen(false)}
                            className={`flex items-center justify-between py-2.5 px-3 rounded-sm text-sm transition-colors group ${
                              location.pathname === "/programmes"
                                ? "bg-primary/10 text-primary font-medium"
                                : "text-foreground/80 hover:bg-muted hover:text-primary"
                            }`}
                          >
                            <span>{t("nav.allProgrammes")}</span>
                            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                          </Link>
                        </li>

                        {group.categories.map((cat) => {
                          const isExpanded = expandedCategory === cat.label;
                          return (
                            <li key={cat.label}>
                              <button
                                onClick={() => toggleCategory(cat.label)}
                                className="w-full flex items-center justify-between py-2.5 px-3 rounded-sm text-sm transition-colors text-foreground/80 hover:bg-muted hover:text-primary"
                              >
                                <span className="font-medium text-left">{cat.label}</span>
                                <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                </motion.div>
                              </button>

                              <AnimatePresence>
                                {isExpanded && (
                                  <motion.ul
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    {(() => { let m = 0; let sn = 0; return cat.subItems.map((sub) => {
                                      let numLabel: string;
                                      if (sub.isSubItem) { sn += 1; numLabel = `${String(m).padStart(2, "0")}.${String(sn).padStart(2, "0")}`; }
                                      else { m += 1; sn = 0; numLabel = String(m).padStart(2, "0"); }
                                      return (
                                      <li key={sub.href}>
                                        {sub.unclickable ? (
                                          <span className={`flex items-start gap-2 py-2 pr-3 text-[13px] text-muted-foreground ${sub.isSubItem ? "pl-12" : "pl-7"}`}>
                                            <span className="font-mono text-[10px] tracking-widest shrink-0 pt-[3px] opacity-70">{numLabel}</span>
                                            <span>{sub.label}</span>
                                          </span>
                                        ) : (
                                          <Link
                                            to={sub.href}
                                            onClick={() => setMenuOpen(false)}
                                            className={`flex items-start gap-2 py-2 pr-3 text-[13px] transition-colors group ${
                                              sub.isSubItem ? "pl-12" : "pl-7"
                                            } ${
                                              location.pathname === sub.href
                                                ? "text-primary font-medium"
                                                : "text-muted-foreground hover:text-primary"
                                            }`}
                                          >
                                            <span className="font-mono text-[10px] tracking-widest shrink-0 pt-[3px] opacity-70">{numLabel}</span>
                                            <span>{sub.label}</span>
                                          </Link>
                                        )}
                                      </li>
                                      );
                                    }); })()}
                                  </motion.ul>
                                )}
                              </AnimatePresence>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              <div className="px-6 py-6 border-t border-border space-y-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t("contact.reachUs", "Reach us")}
                  </p>
                  <a
                    href="https://wa.me/6589866146?text=Hi%20I%27m%20interested%20in%20your%20AI%20training%20and%20solutions.%20Can%20you%20advise"
                target="_blank"
                rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>{t("contact.whatsappUs", "WhatsApp Us")}</span>
                  </a>
                  <a
                    href="mailto:admissions@metaskills.sg"
                    className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
                  >
                    <span>✉️</span>
                    <span>{t("contact.admissionsEmail", "admissions@metaskills.sg")}</span>
                  </a>
                </div>
                <Link
                  to="/admissions"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full px-6 py-3 bg-primary text-primary-foreground text-center font-semibold rounded-sm text-sm hover:brightness-110 transition-all"
                >
                  {t("nav.enquireNow")}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
