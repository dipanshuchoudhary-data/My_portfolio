import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import Experience from "@/components/sections/Experience";

describe("<Experience />", () => {
  it("shows the two internships and freelance role", () => {
    render(<Experience />);
    expect(screen.getByRole("heading", { name: /AI\/ML Engineer Intern/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Junior Full Stack AI Engineer Intern/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Freelancer, AI Product Engineer/ })).toBeInTheDocument();
    expect(screen.getByText("Safcurl Technologies Pvt. Ltd.")).toBeInTheDocument();
    expect(screen.getByText("Namekart")).toBeInTheDocument();
    expect(screen.getByText("TZURONI LTD.")).toBeInTheDocument();
  });

  it("includes the Safcurl product and evaluation details", () => {
    render(<Experience />);
    const safcurlRole = screen.getByRole("heading", { name: /AI\/ML Engineer Intern/ }).parentElement;
    expect(safcurlRole).not.toBeNull();
    expect(within(safcurlRole!).getByText(/safnow/)).toBeInTheDocument();
    expect(within(safcurlRole!).getByText(/0\.87 faithfulness/)).toBeInTheDocument();
  });

  it("includes the TZURONI market-intelligence work", () => {
    render(<Experience />);
    expect(screen.getByText(/SEC filings and social data/)).toBeInTheDocument();
    expect(screen.getByText(/semantic search, and vector retrieval/)).toBeInTheDocument();
  });
});
