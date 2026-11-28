import { describe, expect, it } from "vitest";
import { advanceCartJourney } from "./cartJourney";

describe("Add to Cart journey", () => {
  it("requires a product-page visit before adding from the earlier search journey", () => {
    expect(advanceCartJourney("before", "search")).toBe("product");
    expect(advanceCartJourney("before", "product")).toBe("cart");
  });
  it("adds directly from search in the launched journey", () => {
    expect(advanceCartJourney("after", "search")).toBe("cart");
  });
  it("keeps a completed journey completed", () => {
    expect(advanceCartJourney("after", "cart")).toBe("cart");
  });
});