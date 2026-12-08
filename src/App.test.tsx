import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import CaseStudyExplorer from "./components/CaseStudyExplorer";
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
  it("places the parallel-rendering story inside the selected project panel", async () => {
    const html = await renderPortfolio("");
    const story = html.indexOf("How do you run Unreal sessions in parallel?");

    expect(story).toBeGreaterThan(-1);
    expect(story).toBeGreaterThan(html.indexOf('id="case-panel"'));
    expect(story).toBeLessThan(html.indexOf('id="case-map-title"'));
    expect(html).toContain('href="#case-map-title"');
    expect(html).toContain('id="case-map-title"');
    expect(html).toContain("<h4>Real-time rendering</h4>");
  });

  it.each(caseStudies)(
    "shows only the selected project's story and opens its matching feature: $id",
    (study) => {
      const html = renderToStaticMarkup(
        createElement(CaseStudyExplorer, {
          activeCaseId: study.id,
          onCaseSelect: vi.fn(),
        }),
      );
      const feature = study.features.find(
        ({ id }) => id === study.openingStory.featureId,
      );

      expect(html).toContain(study.openingStory.title);
      expect(html).toContain(`tabindex="-1">${study.sceneTitle}</h4>`);
      expect(html).toContain(`<h4>${feature?.title}</h4>`);
      for (const other of caseStudies.filter(({ id }) => id !== study.id)) {
        expect(html).not.toContain(other.openingStory.title);
      }
    },
  );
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
