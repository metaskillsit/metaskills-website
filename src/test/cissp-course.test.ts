import { describe, expect, it } from "vitest";
import { courses, getCourseBySlug } from "@/data/courses";
import { getCourseSchedule } from "@/data/courseSchedule";
import { buildCourseStructuredData } from "@/lib/courseStructuredData";
import { cisspExamOutlines, getExamOutlineForDate } from "@/data/coursesCissp";

const course = getCourseBySlug("cissp-certification-preparation")!;

describe("CISSP Certification Preparation", () => {
  it("exists once under Cyber Foundations & Defence (MCC+)", () => {
    expect(courses.filter(c => c.slug === "cissp-certification-preparation")).toHaveLength(1);
    expect(course.categoryLabel).toBe("Cyber Foundations & Defence (MCC+)");
    expect(course.categoryAnchor).toBe("mcc-foundations");
  });
  it("charges S$4,000 per participant with the examination included, not as an add-on", () => {
    expect(course.fees.selfSponsored).toContain("S$4,000 per participant");
    expect(course.feeInclusions).toContain("One CISSP certification examination attempt");
    expect(course.feeInclusions).toContain("Training materials");
    expect(course.optionalAddOns).toBeUndefined();
    expect(course.feeBreakdown).toBeUndefined();
  });
  it("runs 4–8 January 2027 over 5 training days and 40 hours", () => {
    expect(course.trainingDates).toEqual(["2027-01-04", "2027-01-05", "2027-01-06", "2027-01-07", "2027-01-08"]);
    expect(getCourseSchedule(course.slug)[0].dates).toBe("4–8 January 2027 — 5 training days (40 hours)");
  });
  it("covers eight domains whose current weightings total 100%", () => {
    expect(course.curriculum).toHaveLength(8);
    expect(course.curriculum!.map(d => d.weighting)).toEqual(["16%", "10%", "13%", "13%", "13%", "12%", "13%", "10%"]);
    expect(cisspExamOutlines[0].domains!.reduce((sum, d) => sum + d.weight, 0)).toBe(100);
  });
  it("selects the examination outline by intended examination date", () => {
    expect(getExamOutlineForDate(cisspExamOutlines, "2027-04-14")?.id).toBe("2024-04-15");
    expect(getExamOutlineForDate(cisspExamOutlines, "2027-04-15")?.id).toBe("2027-04-15");
  });
  it("publishes no weightings for the unreviewed 2027 outline", () => {
    expect(cisspExamOutlines[1].domains).toBeUndefined();
  });
  it("states the passing standard as a scaled score, never as 70%", () => {
    expect(course.examFacts!.find(f => f.label === "Passing scaled score")?.value).toBe("700 out of 1,000");
    expect(JSON.stringify(course)).not.toContain("70%");
  });
  it("answers all nine supplied questions, including retakes and the 2027 syllabus change", () => {
    expect(course.faqs).toHaveLength(9);
    expect(course.faqs!.find(f => f.question === "Does the fee include examination retakes?")?.answer).toContain("includes one examination attempt");
    expect(course.faqs!.find(f => f.question === "Is the examination syllabus changing in 2027?")?.answer).toContain("15 April 2027");
  });
  it("identifies course, ID, run, fee and enquiry type in each enquiry", () => {
    for (const [message, type] of [[course.whatsappMessage!, "Individual"], [course.corporateEnquiryMessage!, "Corporate"]]) {
      expect(message).toContain("CISSP® Certification Preparation");
      expect(message).toContain("Course ID: cissp-certification-preparation");
      expect(message).toContain("4–8 January 2027");
      expect(message).toContain("S$4,000 per participant");
      expect(message).toContain(`Enquiry type: ${type}`);
    }
  });
  it("publishes a S$4,000 SGD offer for the 4–8 January 2027 run with no ratings or reviews", () => {
    const [data] = buildCourseStructuredData(course, "https://metaskills.sg/course/cissp-certification-preparation") as any[];
    expect(data.offers).toMatchObject({ price: 4000, priceCurrency: "SGD" });
    expect(data.hasCourseInstance).toMatchObject({ startDate: "2027-01-04", endDate: "2027-01-08" });
    expect(data.aggregateRating).toBeUndefined();
    expect(data.review).toBeUndefined();
  });
  it("carries the ISC2 trademark disclaimer and makes no official-partner claim", () => {
    expect(course.trademarkDisclaimer).toContain("registered trademark of ISC2, Inc.");
    expect(JSON.stringify(course)).not.toMatch(/Official Training Partner|authorised training centre|accredited provider/i);
  });
});
