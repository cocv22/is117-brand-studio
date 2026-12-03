import { test, expect } from "@playwright/test";

// prettier-ignore
for (const version of ["a", "b"]) {
  test("Build " + version + ": interactive pillars, delayed preview, and invalid size", async ({
    page,
  }) => {
    await page.goto("/build-" + version + ".html");
    await expect(page.locator("#product-title")).toBeVisible();
    await page
      .getByRole("button", { name: "Select DREAM and go to product" })
      .click();
    await expect(page.locator("#design-description")).toHaveText(
      "To the dreams you have dreamed.",
    );
    await expect(page.locator("#product-image")).toHaveAttribute(
      "src",
      "assets/resilience-fight-shirt.svg",
    );
    await expect(page.locator("#preview-state")).toContainText(
      "Preview needs updating",
    );
    await page.getByRole("button", { name: "Preview Design" }).click();
    await expect(page.locator("#product-image")).toHaveAttribute(
      "src",
      "assets/resilience-dream-shirt.svg",
    );
    await page.getByRole("button", { name: "Add to bag" }).click();
    await expect(page.locator("#form-error")).toContainText("Choose a valid size");
    await expect(page.locator("#bag-count")).toHaveText("0");
  });

  test("Build " + version + ": quantity errors and persistent fake order", async ({
    page,
  }) => {
    await page.goto("/build-" + version + ".html");
    await page.locator("#shirt-size").selectOption("M");
    await page.locator("#ink").selectOption("gold");
    await page.locator("#finish").selectOption("matte");
    await page.locator("#quantity").fill("0");
    await page.getByRole("button", { name: "Add to bag" }).click();
    await expect(page.locator("#form-error")).toContainText(
      "Quantity must be a whole number",
    );
    await expect(page.locator("#bag-count")).toHaveText("0");
    await page.locator("#quantity").fill("2");
    await page.getByRole("button", { name: "Add to bag" }).click();
    await expect(page.locator("#bag-total")).toHaveText("$56.00");
    await page.getByRole("button", { name: "Place fake order" }).click();
    const message = await page.locator("#confirmation").innerText();
    const reference = message.match(/NSN-[A-Z0-9-]+/)[0];
    await expect(page.locator("#history-list")).toContainText(reference);
    await page.reload();
    await expect(page.locator("#history-list")).toContainText(reference);
    await expect(page.locator("#history-list")).toContainText("$56.00");
    await page.getByRole("button", { name: "Clear demo history" }).click();
    await expect(page.locator("#history-empty")).toBeVisible();
  });
}

// prettier-ignore
test("Two versions share the same browser-saved order history", async ({ page }) => {
  await page.goto("/build-a.html");
  await page.locator("#shirt-size").selectOption("L");
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("button", { name: "Place fake order" }).click();
  const message = await page.locator("#confirmation").innerText();
  const reference = message.match(/NSN-[A-Z0-9-]+/)[0];
  await page.goto("/build-b.html");
  await expect(page.locator("#history-list")).toContainText(reference);
  await expect(page.locator("#history-list")).toContainText("$28.00");
});

// prettier-ignore
test("Build A and B fit a narrow mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const version of ["a", "b"]) {
    await page.goto("/build-" + version + ".html");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
  }
});
