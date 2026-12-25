import { describe, expect, it } from "vitest";
import { calculateMatchScore, filterJobs, sampleJobs, scorePracticeAnswer } from "./demo-data";

describe("filterJobs", () => {
  it("finds remote React roles", () => {
    const results = filterJobs(sampleJobs, {
      searchTerm: "react",
      workplace: "remote",
      sortBy: "newest",
    });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((job) => job.isRemote)).toBe(true);
  });

  it("applies experience and salary filters", () => {
    const results = filterJobs(sampleJobs, {
      experience: "entry",
      maxSalaryLpa: 4,
    });
    expect(results.every((job) => job.experienceYears <= 1 && job.salaryLpa <= 4)).toBe(true);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterJobs(sampleJobs, { searchTerm: "underwater basket weaving" })).toEqual([]);
  });
});

describe("calculateMatchScore", () => {
  it("is deterministic and explains matched and missing skills", () => {
    const job = sampleJobs[0];
    const result = calculateMatchScore(job, "I build with React, TypeScript and Git.");
    expect(result.score).toBe(60);
    expect(result.matchedSkills).toEqual(["React", "TypeScript", "Git"]);
    expect(result.missingSkills).toEqual(["Tailwind CSS", "REST APIs"]);
  });
});

describe("scorePracticeAnswer", () => {
  it("rewards detail, examples and relevant keywords", () => {
    const weak = scorePracticeAnswer("I am good at React.", ["React", "testing"]);
    const strong = scorePracticeAnswer(
      "First, I built a React dashboard for a college project because users needed faster reporting. Then I added testing around the filters, and the result improved confidence before release. I learned to measure the problem before choosing tools.",
      ["React", "testing"],
    );
    expect(strong.score).toBeGreaterThan(weak.score);
    expect(strong.strengths.length).toBeGreaterThan(0);
  });
});
