import { describe, expect, it } from "vitest";
import { courses, getCourseBySlug } from "@/data/courses";
import { quantumCourse, localizeQuantumCourse } from "@/data/coursesQuantum";
import { getCourseSchedule } from "@/data/courseSchedule";

describe("Unified quantum programme", () => {
  it("has one course rather than separate listings for the two documents", () => {
    expect(courses.filter(course => course.slug === quantumCourse.slug)).toHaveLength(1);
    expect(getCourseBySlug(quantumCourse.slug)).toBe(quantumCourse);
  });
  it("keeps the two-day core separate from the optional four-week extension", () => {
    expect(quantumCourse.schedule.filter(section => section.day.startsWith("Day 1"))).toHaveLength(2);
    expect(quantumCourse.schedule.filter(section => section.day.startsWith("Day 2"))).toHaveLength(2);
    const extension = quantumCourse.schedule[4];
    expect(extension.day).toContain("Optional bespoke extension");
    expect(extension.items[0]).toContain("at least four weeks");
    expect(extension.items[0]).toContain("30–45 participants");
  });
  it("uses CSA's exact CII milestones and official source", () => {
    expect(quantumCourse.whyAttend).toContain("31 March 2027");
    expect(quantumCourse.whyAttend).toContain("board member or senior leader accountable");
    expect(quantumCourse.whyAttend).toContain("1 January 2028");
    expect(quantumCourse.whyAttend).toContain("digital component");
    expect(quantumCourse.whyAttend).toContain("31 December 2031");
    expect(quantumCourse.whyAttendReference?.href).toBe("https://www.csa.gov.sg/alerts-and-advisories/advisories/advisory-on-quantum-safe-migration-for-organisations/");
  });
  it("highlights the organisation categories identified by CSA", () => {
    expect(quantumCourse.whoShouldAttend[0]).toContain("Critical Information Infrastructure (CII) owners");
    expect(quantumCourse.whoShouldAttend[1]).toContain("sensitive information that must remain confidential for many years");
    expect(quantumCourse.whoShouldAttend[2]).toContain("communications and digital transactions");
  });
  it("records the confirmed course delivery partner", () => {
    expect(quantumCourse.partnershipWith).toBe("Dr Tan Teik Guan, PQCee Pte Ltd");
  });
  it("does not invent fees, intake dates or confirmed extension partnerships", () => {
    expect(quantumCourse.feeBreakdown).toBeUndefined();
    expect(quantumCourse.nextRunDate).toBe("");
    expect(getCourseSchedule(quantumCourse.slug)).toEqual([]);
    expect(quantumCourse.jointlyOfferedBy).toBeUndefined();
    expect(quantumCourse.schedule[4].items[5]).toContain("not included or guaranteed");
  });
  it.each(["en", "zh", "vi"])("preserves the complete curriculum in %s", language => {
    const course = localizeQuantumCourse(quantumCourse, language);
    expect(course.schedule.map(section => section.items.length)).toEqual([2, 2, 2, 2, 6]);
    expect(course.objectives).toHaveLength(6);
    expect(course.whoShouldAttend).toHaveLength(5);
    expect(course.prerequisites).toHaveLength(2);
  });
});