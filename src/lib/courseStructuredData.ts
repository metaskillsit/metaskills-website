import type { Course } from "@/data/courses";

const SITE = "https://metaskills.sg";

/** Course, CourseInstance and breadcrumb structured data, built only from facts in the course record. */
export const buildCourseStructuredData = (course: Course, canonicalUrl: string) => {
  const price = Number(course.fees.selfSponsored.match(/S\$([\d,]+)/)?.[1]?.replace(/,/g, ""));
  const provider = { "@type": "Organization", name: "Metaskills Institute", url: SITE };
  const offer = Number.isFinite(price) ? { "@type": "Offer", price, priceCurrency: "SGD", url: canonicalUrl, category: "Paid" } : undefined;
  const dates = course.trainingDates;
  const courseData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.seoDescription || course.whyAttend,
    url: canonicalUrl,
    inLanguage: "en",
    provider,
    ...(course.heroImage && course.generatedHero ? { image: `${SITE}${course.heroImage}` } : {}),
    ...(offer ? { offers: offer } : {}),
    ...(dates?.length ? {
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Onsite",
        startDate: dates[0],
        endDate: dates[dates.length - 1],
        location: { "@type": "Place", name: "Metaskills Institute", address: { "@type": "PostalAddress", addressCountry: "SG" } },
        ...(offer ? { offers: offer } : {}),
      },
    } : {}),
  };
  const crumbs = [
    { name: "Home", item: `${SITE}/` },
    { name: "Programmes", item: `${SITE}/programmes` },
    ...(course.categoryAnchor ? [{ name: course.categoryLabel || course.category, item: `${SITE}/programmes#${course.categoryAnchor}` }] : []),
    { name: course.title, item: canonicalUrl },
  ];
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
  };
  return [courseData, breadcrumbData];
};
