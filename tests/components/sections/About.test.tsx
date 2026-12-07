import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import About from "@/components/sections/About";
import { personalInfo } from "@/lib/constants";

vi.mock("@gsap/react", () => ({
  useGSAP: (cb: () => void) => cb(),
}));

vi.mock("@/lib/gsap-config", () => {
  const timeline = {
    to: vi.fn(),
    from: vi.fn(),
    fromTo: vi.fn(),
  };
  timeline.to.mockReturnValue(timeline);
  timeline.from.mockReturnValue(timeline);
  timeline.fromTo.mockReturnValue(timeline);
  return {
    gsap: {
      from: vi.fn(),
      to: vi.fn(),
      fromTo: vi.fn(),
      timeline: vi.fn(() => timeline),
    },
    ScrollTrigger: {},
  };
});

beforeEach(() => {});
afterEach(() => vi.restoreAllMocks());

describe("<About />", () => {
  it("renders the section heading", () => {
    render(<About />);
    expect(
      screen.getByRole("heading", { level: 2, name: /about me/i }),
    ).toBeInTheDocument();
  });

  it("renders the bio from constants", () => {
    render(<About />);
    expect(screen.getByText(personalInfo.bio)).toBeInTheDocument();
  });

  it("renders the location badge", () => {
    render(<About />);
    expect(screen.getByText(personalInfo.location)).toBeInTheDocument();
  });

  it("renders all stats", () => {
    const { container } = render(<About />);
    const stats = Array.from(
      container.querySelectorAll<HTMLDivElement>(".about-stats div"),
    );

    expect(stats).toHaveLength(personalInfo.stats.length);
    personalInfo.stats.forEach((stat, index) => {
      expect(within(stats[index]).getByText(stat.value)).toBeInTheDocument();
      expect(within(stats[index]).getByText(stat.label)).toBeInTheDocument();
    });
  });
});
