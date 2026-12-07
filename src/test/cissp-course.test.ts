import { describe, expect, it } from "vitest";
import { courses, getCourseBySlug } from "@/data/courses";
import { getCourseSchedule } from "@/data/courseSchedule";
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
});
