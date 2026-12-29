import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CompanyBadge from "../CompanyBadge";

const KNOWN_COMPANIES = [
  "Google LLC",
  "Stripe",
  "Vercel",
  "Netflix",
  "Shopify",
  "Figma",
  "Canva",
  "Airbnb",
  "HubSpot",
  "Hoichoi",
  "Notion",
  "Amazon Prime",
  "Wise",
  "PayPal",
];

describe("CompanyBadge", () => {
  it.each(KNOWN_COMPANIES)(
    "renders an inline SVG logo for known company %s",
    (companyName) => {
      render(
        <CompanyBadge
          companyName={companyName}
          initials={companyName.slice(0, 2).toUpperCase()}
          accent="#7C3AED"
        />
      );

      const container = screen.getByRole("img", {
        name: `${companyName} logo`,
      });
      expect(container).toBeInTheDocument();
      expect(container.querySelector("svg")).toBeInTheDocument();
    }
  );

  it("falls back to monogram initials for unknown custom companies", () => {
    render(
      <CompanyBadge companyName="Acme Labs" initials="AL" accent="#2563EB" />
    );

    const badge = screen.getByRole("img", { name: "Acme Labs badge" });
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent("AL");
    expect(badge.querySelector("svg")).toBeNull();
  });
});
