import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { caseStudies } from "./content/case-studies";

afterEach(() => {
  vi.unstubAllEnvs();
});

async function renderPortfolio(resumeUrl: string) {
  vi.resetModules();
  vi.stubEnv("VITE_RESUME_URL", resumeUrl);
  const { default: App } = await import("./App");
  return renderToStaticMarkup(createElement(App));
}

describe("portfolio homepage", () => {
  it("links to the on-page resume when no public PDF is configured", async () => {
    const html = await renderPortfolio("   ");

    expect(html).toContain('href="#resume">View resume</a>');
    expect(html).toContain('id="resume"');
    expect(html).toContain("Bachelor of Engineering in Computer Science");
  });

  it("links to a configured public PDF without removing the experience section", async () => {
    const html = await renderPortfolio(" https://example.com/resume.pdf ");

    expect(html).toContain(
      'href="https://example.com/resume.pdf">View resume (PDF)</a>',
    );
    expect(html).toContain('id="resume"');
  });

  it("shows one result and one case-study action per project row", async () => {
    const html = await renderPortfolio("");
    const rows = [
      ...html.matchAll(/<article class="project-row">.*?<\/article>/g),
    ];
    const [, ...otherStudies] = caseStudies;

    expect(rows).toHaveLength(otherStudies.length);
    rows.forEach(([row], index) => {
      const study = otherStudies[index];

      expect(row).toContain(study.summary.replaceAll("&", "&amp;"));
      expect(row).toContain(study.outcomes[0].label);
      expect(row.match(/<button\b/g)).toHaveLength(1);
      expect(row).not.toMatch(/<ul\b|href=/);
      expect(row.includes("Design goal:")).toBe(
        Boolean(study.outcomesAreProjected),
      );
    });
  });
});
