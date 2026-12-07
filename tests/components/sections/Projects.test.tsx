import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MoreProjects, ProjectsHeader, ProjectDetail } from "@/components/sections/Projects";
import { additionalProjects, personalInfo, projects } from "@/lib/constants";

vi.mock("@gsap/react", () => ({
  useGSAP: (cb: () => void) => cb(),
}));

vi.mock("@/lib/gsap-config", () => ({
  gsap: { from: vi.fn() },
}));

afterEach(() => vi.restoreAllMocks());

describe("<ProjectsHeader />", () => {
  it("renders the 'Top highlighted projects' heading", () => {
    render(<ProjectsHeader />);
    expect(
      screen.getByRole("heading", { level: 2, name: /top highlighted projects/i }),
    ).toBeInTheDocument();
  });
});

describe("<MoreProjects />", () => {
  it("renders the additional project directory and the 15+ project count", () => {
    render(<MoreProjects />);
    expect(screen.getAllByRole("article")).toHaveLength(additionalProjects.length);
    for (const project of additionalProjects) {
      expect(screen.getByRole("link", { name: project.title })).toHaveAttribute(
        "href",
        project.githubUrl,
      );
    }
    expect(
      personalInfo.stats.find((stat) => stat.label === "Projects Built")?.value,
    ).toBe("15+");
  });
});

describe("<ProjectDetail />", () => {
  it("formats project highlights as labeled details", () => {
    render(<ProjectDetail index={0} />);
    const highlights = screen.getByRole("list", { name: "Quizzer highlights" });
    expect(within(highlights).getByText("API architecture").tagName).toBe("STRONG");
    expect(
      within(highlights).getByText(/Designed approximately 200 REST APIs/).tagName,
    ).toBe("SPAN");
  });

  it("renders MemoGraph as the fifth highlighted project", () => {
    render(<ProjectDetail index={4} />);
    expect(screen.getByRole("heading", { level: 3, name: "MemoGraph" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /github repo link/i })).toHaveAttribute(
      "href",
      "https://github.com/dipanshuchoudhary-data/MemoGraph",
    );
    expect(additionalProjects.some((project) => project.id === "memograph")).toBe(false);
  });

  it("renders nothing for an out-of-range index", () => {
    const { container } = render(<ProjectDetail index={999} />);
    expect(container.firstChild).toBeNull();
  });

  it.each(projects.map((p, i) => [i, p]))(
    "renders title, description and tech tags for project %i (%s)",
    (i, project) => {
      render(<ProjectDetail index={i as number} />);
      expect(
        screen.getByRole("heading", { level: 3, name: project.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(project.description)).toBeInTheDocument();
      for (const tech of project.technologies) {
        expect(screen.getAllByText(tech).length).toBeGreaterThanOrEqual(1);
      }
    },
  );

  it("renders the Github link when githubUrl is set", () => {
    const index = projects.findIndex((p) => p.githubUrl);
    const project = projects[index];
    render(<ProjectDetail index={index} />);
    const link = screen.getByRole("link", { name: /github repo link/i });
    expect(link).toHaveAttribute("href", project.githubUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders the Live Demo link only when demoUrl is set", () => {
    const projectWithDemo = projects.findIndex((p) => p.demoUrl);
    render(<ProjectDetail index={projectWithDemo} />);
    const demo = screen.getByRole("link", { name: /live demo/i });
    expect(demo).toHaveAttribute("href", projects[projectWithDemo].demoUrl!);
  });
});
