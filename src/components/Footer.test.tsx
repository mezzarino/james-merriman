import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { useLinkStatusMock } = vi.hoisted(() => ({
  useLinkStatusMock: vi.fn(),
}));

vi.mock("next/link", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next/link")>();

  return {
    ...actual,
    useLinkStatus: useLinkStatusMock,
  };
});

vi.mock("next/image", () => ({
  default: () => null,
}));

vi.mock("@/components/ui/social-links", () => ({
  SocialLinks: () => null,
}));

import { Footer } from "./Footer";

beforeEach(() => {
  useLinkStatusMock.mockReturnValue({ pending: false });
});

describe("Footer", () => {
  it("adds a reserved pending spinner to every footer navigation link", () => {
    render(<Footer />);

    const footerNav = screen.getByRole("navigation", { name: "Footer navigation" });
    const links = within(footerNav).getAllByRole("link");

    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      const indicator = link.querySelector('[aria-hidden="true"]');

      expect(indicator).toHaveClass("size-3", "opacity-0", "delay-150", "border-r-transparent");
      expect(indicator).not.toHaveClass("animate-spin");
    }
  });
});
