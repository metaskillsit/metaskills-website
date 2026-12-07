import { describe, expect, it } from "vitest";
import { courses, getCourseBySlug } from "@/data/courses";
import { getCourseSchedule } from "@/data/courseSchedule";
import { buildCourseStructuredData } from "@/lib/courseStructuredData";
import { cloudPlusDomains } from "@/data/coursesCloudPlus";

const SLUG = "comptia-cloud-plus-certification-preparation";
const course = getCourseBySlug(SLUG)!;

describe("CompTIA Cloud+ Certification Preparation", () => {
  it("exists once, in the Cloud, DevOps & AI Stack category", () => {
    expect(courses.filter(c => c.slug === SLUG)).toHaveLength(1);
    expect(course.category).toBe("Cloud and DevOps");
    expect(course.categoryLabel).toBe("Cloud, DevOps & AI Stack");
    expect(course.categoryAnchor).toBeUndefined(); // the category page link is the single breadcrumb
  });
  it("charges S$3,000 per participant with one examination voucher included, not charged separately", () => {
    expect(course.fees.selfSponsored).toContain("S$3,000 per participant");
    expect(course.feeInclusions).toContain("One CompTIA Cloud+ examination voucher (one examination attempt)");
    expect(course.optionalAddOns).toBeUndefined();
    expect(course.feeBreakdown).toBeUndefined();
  });
  it("runs 18–22 January 2027 over 5 training days and 40 hours", () => {
    expect(course.trainingDates).toEqual(["2027-01-18", "2027-01-19", "2027-01-20", "2027-01-21", "2027-01-22"]);
    expect(getCourseSchedule(SLUG)[0].dates).toBe("18–22 January 2027 — 5 training days (40 hours)");
    expect(course.schedule).toHaveLength(5);
  });
  it("covers six CV0-004 domains weighted 23/19/17/19/10/12, totalling 100%", () => {
    expect(course.curriculum!.map(m => m.weighting)).toEqual(["23%", "19%", "17%", "19%", "10%", "12%"]);
    expect(cloudPlusDomains.reduce((sum, d) => sum + d.weight, 0)).toBe(100);
    expect(course.domainOverview!.domains).toEqual(cloudPlusDomains);
  });
  it("states the CV0-004 examination facts", () => {
    const fact = (label: string) => course.examFacts!.find(f => f.label === label)?.value;
    expect(fact("Examination code")).toBe("CV0-004");
    expect(fact("Maximum questions")).toBe("90");
    expect(fact("Examination duration")).toBe("90 minutes");
    expect(fact("Passing scaled score")).toContain("750");
    expect(fact("Examination attempts")).toBe("One");
  });
  it("hides case-study deliverables until the training team confirms them", () => {
    expect(course.caseStudy!.activities).toHaveLength(10);
    expect(course.caseStudy!.deliverables).toEqual([]);
  });
  it("identifies course, ID, run, fee and enquiry type in each enquiry", () => {
    for (const [message, type] of [[course.whatsappMessage!, "Individual"], [course.corporateEnquiryMessage!, "Corporate"]]) {
      expect(message).toContain("CompTIA Cloud+ Certification Preparation");
      expect(message).toContain(`Course ID: ${SLUG}`);
      expect(message).toContain("18–22 January 2027");
      expect(message).toContain("S$3,000 per participant");
      expect(message).toContain(`Enquiry type: ${type}`);
    }
  });
  it("publishes a S$3,000 SGD offer for the January 2027 run", () => {
    const [data] = buildCourseStructuredData(course, `https://metaskills.sg/course/${SLUG}`) as any[];
    expect(data.offers).toMatchObject({ price: 3000, priceCurrency: "SGD" });
    expect(data.hasCourseInstance).toMatchObject({ startDate: "2027-01-18", endDate: "2027-01-22" });
  });
  it("makes no pass guarantee or official-partner claim", () => {
    expect(JSON.stringify(course)).not.toMatch(/guarantee|Official Training Partner|authorised training centre|accredited provider/i);
  });
});
