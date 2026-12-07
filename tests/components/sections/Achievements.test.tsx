import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Achievements from "@/components/sections/Achievements";

vi.mock("@gsap/react", () => ({
  useGSAP: () => undefined,
}));

vi.mock("@/hooks/useMediaQuery", () => ({
  useMediaQuery: () => false,
}));

describe("<Achievements />", () => {
  it("shows the AI Innovation 2026 trophy with accessible text", () => {
    render(<Achievements />);
    expect(
      screen.getByRole("img", {
        name: "AI Innovation 2026 winner trophy from Kyndryl and Microsoft",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("AI Innovation 2026 · Winner")).toBeInTheDocument();
  });

  it("shows the Google PromptWars photo with accessible text", () => {
    render(<Achievements />);
    expect(
      screen.getByRole("img", {
        name: "Participants at a Google for Developers PromptWars event",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Google for Developers · PromptWars")).toBeInTheDocument();
  });
});
