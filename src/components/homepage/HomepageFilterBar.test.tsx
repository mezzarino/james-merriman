import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const never = new Promise(() => {});

vi.mock("next/dynamic", () => ({
  default: () => {
    const DynamicPlaceholder = () => {
      throw never;
    };

    return DynamicPlaceholder;
  },
}));

import { HomepageFilterBar } from "./HomepageFilterBar";

describe("HomepageFilterBar", () => {
  it("renders the skeleton fallback while the filter bar is loading", () => {
    const { container } = render(<HomepageFilterBar />);
    const skeleton = container.querySelector('[aria-hidden="true"]')?.parentElement;

    expect(skeleton).toHaveClass("my-6", "w-full", "px-4", "lg:px-0");
    expect(
      container.querySelectorAll('div[class*="h-11"][class*="w-24"][class*="rounded"]'),
    ).toHaveLength(6);
    expect(container.querySelector("div.size-10.rounded-md")).toBeInTheDocument();
  });
});
