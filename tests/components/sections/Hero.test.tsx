import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Hero from "@/components/sections/Hero";
import { personalInfo, resumeHref } from "@/lib/constants";

const scrollToMock = vi.fn();
vi.mock("lenis/react", () => ({
  useLenis: () => ({ scrollTo: scrollToMock }),
}));

vi.mock("@gsap/react", () => ({
  useGSAP: (cb: () => void) => cb(),
}));

vi.mock("@/lib/gsap-config", () => ({
  gsap: {
    timeline: () => {
      const tl = {
        from: () => tl,
        to: () => tl,
      };
      return tl;
    },
    quickTo: vi.fn(() => vi.fn()),
    to: vi.fn(),
  },
}));

beforeEach(() => {
  scrollToMock.mockReset();
  document.body.innerHTML +=
    '<section id="projects" /><section id="contact" />';
});

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

describe("<Hero />", () => {
  it("renders the personal name as a heading", () => {
    render(<Hero />);
    // Hero splits the name by word with a non-breaking space; query by level only
    // and assert each word is present in the accessible name.
    const heading = screen.getByRole("heading", { level: 1 });
    for (const word of personalInfo.name.split(" ")) {
      expect(heading.textContent).toContain(word);
    }
  });

  it("shows the hero role", () => {
    render(<Hero />);
    expect(screen.getByText("Full-Stack, Backend & Applied AI Engineer")).toBeInTheDocument();
  });

  it("shows the updated highlighted-project count", () => {
    render(<Hero />);
    expect(screen.getByText("Highlighted Projects")).toBeInTheDocument();
    expect(screen.getByText("05")).toBeInTheDocument();
  });

  it("opens the resume from its shared Drive link", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /resume/i });
    expect(link).toHaveAttribute("href", resumeHref);
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("scrolls to #projects when 'View systems' is clicked", () => {
    const scrollIntoView = vi.fn();
    document.getElementById("projects")!.scrollIntoView = scrollIntoView;
    render(<Hero />);
    fireEvent.click(screen.getByRole("button", { name: /view systems/i }));
    expect(scrollIntoView).toHaveBeenCalledOnce();
  });

  it("renders the portrait", () => {
    render(<Hero />);
    expect(screen.getByRole("img", { name: personalInfo.name })).toBeInTheDocument();
  });

  it("includes the second portrait as a decorative layer", () => {
    const { container } = render(<Hero />);
    const secondaryLayer = container.querySelector(".intro-photo-layer-secondary");
    const secondPortrait = secondaryLayer?.querySelector("img");

    expect(secondaryLayer).toHaveAttribute("aria-hidden", "true");
    expect(secondPortrait).toHaveAttribute("alt", "");
    expect(secondPortrait?.getAttribute("src")).toContain("hero-google-visit.png");
  });
});
