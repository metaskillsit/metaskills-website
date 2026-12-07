import { useEffect } from "react";
import { useParams, Link, Navigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Clock, Users, Award, ArrowLeft, Presentation, Wallet } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getPastRuns } from "@/data/pastRuns";
import { getCourseSchedule } from "@/data/courseSchedule";
import { getCourseBySlug, courses } from "@/data/courses";
import { getCourseImages } from "@/data/courseImages";
import { useCourseTranslation } from "@/hooks/useCourseTranslation";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import CourseHero from "@/components/course/CourseHero";
import CourseContent from "@/components/course/CourseContent";
import CourseSidebar from "@/components/course/CourseSidebar";
import CoursePolicies from "@/components/course/CoursePolicies";
import CourseRelated from "@/components/course/CourseRelated";
import CourseGallery from "@/components/course/CourseGallery";
import CoursePastRuns from "@/components/course/CoursePastRuns";
import CourseSchedule from "@/components/course/CourseSchedule";
import CoursePastClients from "@/components/course/CoursePastClients";
import CoachingCourseContent from "@/components/course/CoachingCourseContent";
import { buildCourseStructuredData } from "@/lib/courseStructuredData";
import { localizeQuantumCourse, quantumCourse } from "@/data/coursesQuantum";


const CoursePageContent = ({ slug }: { slug: string }) => {
  const { t } = useTranslation();
  const course = getCourseBySlug(slug);
  const location = useLocation();
  if (course && (course.slug !== slug || (course.routePath && location.pathname !== course.routePath))) return <Navigate to={course.routePath || `/course/${course.slug}`} replace />;

  const relatedCourses = course?.relatedSlugs
    ? course.relatedSlugs.map(relatedSlug => getCourseBySlug(relatedSlug)).filter((c): c is NonNullable<typeof c> => Boolean(c) && c!.slug !== course.slug)
    : courses
        .filter((c) => c.category === course?.category && c.slug !== slug)
        .slice(0, 3);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">{t("coursePage.notFoundTitle")}</h1>
          <p className="text-muted-foreground mb-6">{t("coursePage.notFoundDesc")}</p>
          <Link
            to="/programmes"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-sm font-semibold hover:brightness-110 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> {t("coursePage.browseProgrammes")}
          </Link>
        </div>
      </div>
    );
  }

  const categoryImages = getCourseImages(course.slug);
  const pastRuns = getPastRuns(course.slug);
  const courseSchedule = getCourseSchedule(course.slug);

  return <CoursePageInner course={course} categoryImages={categoryImages} pastRuns={pastRuns} courseSchedule={courseSchedule} relatedCourses={relatedCourses} />;
};

const categorySlugs: Record<string, string> = {
  "Cloud and DevOps": "cloud-devops-ai-stack",
  "FinOps": "finops",
};

const CoursePageInner = ({ course: baseCourse, categoryImages, pastRuns, courseSchedule, relatedCourses }: any) => {
  const { t, i18n } = useTranslation();
  const course = localizeQuantumCourse(baseCourse, i18n.resolvedLanguage || i18n.language);
  const ct = useCourseTranslation(course);
  const isNew = pastRuns.length === 0;
  const categorySlug = categorySlugs[course.category];
  const canonicalUrl = `https://metaskills.sg${course.routePath || `/course/${course.slug}`}`;

  useEffect(() => {
    if (!course.seoTitle && !course.seoDescription) return;
    const prevTitle = document.title;
    if (course.seoTitle) document.title = course.seoTitle;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content") || "";
    if (course.seoDescription && meta) meta.setAttribute("content", course.seoDescription);
    return () => {
      document.title = prevTitle;
      if (meta) meta.setAttribute("content", prevDesc);
    };
  }, [course.seoTitle, course.seoDescription]);

  useEffect(() => {
    if (!course.reviewPreview || course.feeBreakdown) return;
    const canonicalUrl = `https://metaskills.sg/course/${course.slug}`;
    const modified: { element: Element; attribute: string; previous: string | null; created: boolean }[] = [];
    const setTag = (selector: string, tag: string, identifying: Record<string, string>, attribute: string, value: string) => {
      const existing = document.querySelector(selector);
      const element = existing || document.createElement(tag);
      const previous = element.getAttribute(attribute);
      Object.entries(identifying).forEach(([key, val]) => element.setAttribute(key, val));
      element.setAttribute(attribute, value);
      if (!existing) document.head.appendChild(element);
      modified.push({ element, attribute, previous, created: !existing });
    };
    setTag('link[rel="canonical"]', 'link', { rel: 'canonical' }, 'href', canonicalUrl);
    for (const [property, value] of Object.entries({ 'og:title': course.seoTitle, 'og:description': course.seoDescription, 'og:type': 'website', 'og:url': canonicalUrl })) {
      setTag(`meta[property="${property}"]`, 'meta', { property }, 'content', String(value));
    }
    setTag('meta[name="twitter:card"]', 'meta', { name: 'twitter:card' }, 'content', 'summary_large_image');
    if (course.seoKeywords) {
      setTag('meta[name="twitter:title"]', 'meta', { name: 'twitter:title' }, 'content', String(course.seoTitle));
      setTag('meta[name="twitter:description"]', 'meta', { name: 'twitter:description' }, 'content', String(course.seoDescription));
      setTag('meta[name="keywords"]', 'meta', { name: 'keywords' }, 'content', course.seoKeywords.join(', '));
      if (course.generatedHero && course.heroImage) {
        const image = `https://metaskills.sg${course.heroImage}`;
        setTag('meta[property="og:image"]', 'meta', { property: 'og:image' }, 'content', image);
        setTag('meta[name="twitter:image"]', 'meta', { name: 'twitter:image' }, 'content', image);
      }
    }
    return () => modified.forEach(({ element, attribute, previous, created }) => {
      if (created) element.remove();
      else if (previous === null) element.removeAttribute(attribute);
      else element.setAttribute(attribute, previous);
    });
  }, [course]);

  return (
    <div className="min-h-screen bg-background">
      {(course.feeBreakdown || course.slug === quantumCourse.slug) && <Helmet>
        <title>{course.seoTitle}</title>
        <meta name="description" content={course.seoDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={course.seoTitle} />
        <meta property="og:description" content={course.seoDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@type": "Course", name: course.title, description: course.whyAttend, provider: { "@type": "Organization", name: "Metaskills Institute" }, ...(course.feeBreakdown ? { offers: course.feeBreakdown.optionalExams ? [{ "@type": "Offer", name: "Course only", price: course.feeBreakdown.training, priceCurrency: "SGD", url: canonicalUrl }, { "@type": "Offer", name: "Course with all five optional exams", price: course.feeBreakdown.total, priceCurrency: "SGD", url: canonicalUrl }] : { "@type": "Offer", price: course.feeBreakdown.total, priceCurrency: "SGD", url: canonicalUrl } } : {}) })}</script>
      </Helmet>}
      {course.seoKeywords && <Helmet>
        <title>{course.seoTitle}</title>
        <meta name="description" content={course.seoDescription} />
        {buildCourseStructuredData(course, canonicalUrl).map(data => <script key={data["@type"]} type="application/ld+json">{JSON.stringify(data)}</script>)}
      </Helmet>}
      <Navbar />
      <main className="pt-20 md:pt-[90px]">
        <CourseHero course={course} categoryImages={categoryImages} isNew={isNew} />

        <CoursePastClients slug={course.slug} />

        {/* BREADCRUMB */}
        <nav aria-label="Breadcrumb" className="border-b border-border bg-background">
          <ol className="max-w-[1140px] mx-auto px-6 py-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/programmes" className="hover:text-accent transition-colors">Programmes</Link></li>
             {course.categoryAnchor && <><li aria-hidden="true">/</li><li><Link to={`/programmes#${course.categoryAnchor}`} className="hover:text-accent transition-colors">{ct.category}</Link></li></>}
            {categorySlug && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to={categorySlug === "finops" ? "/programmes/finops" : `/course-category/${categorySlug}`} className="hover:text-accent transition-colors">
                    {ct.category}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li className="text-foreground/80 font-medium">{ct.title}</li>
          </ol>
        </nav>

        <section className="border-b border-border bg-muted">
          <div className="max-w-[1140px] mx-auto px-6 py-4 flex flex-wrap gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>{ct.duration || t("coursePage.defaultDuration")}</span>
            </div>
            {!course.reviewPreview && !course.feeBreakdown && course.slug !== quantumCourse.slug && <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span>{t("coursePage.keyInfoFaculty")}</span>
            </div>}
            {!course.feeBreakdown && <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              <span>{course.certificationStatus || t("coursePage.keyInfoCertification")}</span>
            </div>}
            {course.deliveryMode && (
              <div className="flex items-center gap-2">
                <Presentation className="w-4 h-4 text-primary" />
                <span>{course.deliveryMode}</span>
              </div>
            )}
            {course.level && <span>{course.level}</span>}
            {course.reviewPreview && <span>{course.fees.selfSponsored.includes(" · ") ? `From ${course.fees.selfSponsored.split(" ")[0]} per participant` : course.fees.selfSponsored}</span>}
            {course.feeBreakdown && <span>{course.fees.selfSponsored} (before GST)</span>}
            {course.fundingStatus && (
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-primary" />
                <span>{course.fundingStatus}</span>
              </div>
            )}
          </div>
        </section>

        {course.feeBreakdown && <section className="border-b border-border"><div className="max-w-[1140px] mx-auto px-6 py-8 space-y-3 text-muted-foreground leading-relaxed"><h2 className="font-heading text-xl font-bold text-foreground">Delivery Mode</h2><p>{course.learningFormat?.mode}</p>{course.learningFormat?.body.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}<p>Daily schedule: {course.dailySchedule}</p></div></section>}

        <CourseSchedule schedule={courseSchedule} courseTitle={ct.title} showUpcoming={course.reviewPreview} enquiryMessage={course.whatsappMessage} corporateEnquiryMessage={course.corporateEnquiryMessage} />

        <div className="max-w-[1140px] mx-auto px-6 py-14">
          <div className="grid lg:grid-cols-3 gap-14">
            <div className="lg:col-span-2 space-y-14">
              {course.feeBreakdown ? <CoachingCourseContent course={course} /> : <CourseContent course={course} />}
              {course.slug !== "certified-data-analyst" && !course.generatedHero && (
                <CourseGallery images={categoryImages} title={ct.title} />
              )}
            </div>
            <CourseSidebar course={course} />
          </div>
        </div>

        {!isNew && <CoursePastRuns pastRuns={pastRuns} courseTitle={ct.title} />}
        <CoursePolicies cancellationProcessingFee={course.cancellationProcessingFee} />
        <CourseRelated relatedCourses={relatedCourses} />
      </main>
      <FooterSection />
    </div>
  );
};

const CoursePage = () => {
  const { slug } = useParams<{ slug: string }>();
  return <CoursePageContent slug={slug || ""} />;
};

export default CoursePage;
