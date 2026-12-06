import { test, expect } from "@playwright/test";

// Mobile print stays crisp without expensive blend/filter/clip compositing layers.
// iOS Safari's actual GPU output requires a separate human device verification.
// prettier-ignore
test("Mobile shirt imprint uses safe compositing with a legible chest emblem", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/build-a.html");
  const front = page.locator(".bd-image-panel > .bd-flatlay");
  const imprint = front.locator(".bd-imprint");
  await expect(imprint).toHaveCSS("mix-blend-mode", "normal");
  await expect(imprint).toHaveCSS("filter", "none");
  await expect(front.locator(".bd-imprint-ring")).toHaveCSS("transform", "none");
  await expect(front.locator(".bd-imprint-kanji")).toHaveCSS("filter", "none");
  const ringSize = await front.locator(".bd-imprint-ring").boundingBox();
  expect(ringSize?.width).toBeGreaterThan(30);
  await page.getByRole("button", { name: "Show back view of FIGHT shirt" }).click();
  await expect(imprint).toHaveCSS("mix-blend-mode", "normal");
  await expect(front.locator(".bd-imprint-word")).toBeVisible();
});

// prettier-ignore
for (const version of ["a", "b"]) {
  test("Build " + version + ": instant photographic preview, color, and invalid size", async ({
    page,
  }) => {
    await page.goto("/build-" + version + ".html");
    await expect(page.locator("#product-image")).toHaveAttribute(
      "src",
      "assets/ink-resolve-flatlay.webp",
    );
    await expect(page.locator("#product-image")).toHaveJSProperty(
      "naturalWidth",
      560,
    );
    await expect(page.locator(".bd-imprint-kanji")).toHaveText(["闘", "闘", "闘", "闘"]);
    await expect(page.locator("[data-view-choice]")).toHaveCount(2);
    await expect(page.locator('[data-view-choice="front"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".bd-flatlay").first()).toHaveAttribute("data-view", "front");
    await expect(page.locator(".bd-imprint").first()).toHaveCSS("mix-blend-mode", "multiply");
    await expect(page.locator(".bd-imprint-word")).toHaveText(["FIGHT", "FIGHT", "FIGHT", "FIGHT"]);
    await expect(page.locator(".bd-imprint-ring")).toHaveCount(4);
    await expect(page.getByRole("button", { name: "Preview Design" })).toHaveCount(0);

    await page.getByRole("button", { name: "Select DREAM and go to product" }).click();
    await expect(page.locator("#design-description")).toHaveText(
      "To the dreams you have dreamed.",
    );
    await expect(page.locator(".bd-imprint-kanji")).toHaveText(["夢", "夢", "夢", "夢"]);
    await expect(page.locator(".bd-imprint").first()).toHaveAttribute("data-design", "dream");
    await expect(page.locator("#product-image")).toHaveAttribute("alt", /DREAM.*夢/);
    await page.locator("#ink").selectOption("gold");
    await expect(page.locator(".bd-imprint").first()).toHaveAttribute("data-ink", "gold");
    await expect(page.locator(".bd-imprint").first()).toHaveCSS("--print-color", "#d8b66a");
    await page.locator("#finish").selectOption("shine");
    await expect(page.locator(".bd-imprint").first()).toHaveAttribute("data-finish", "shine");
    await expect(page.locator(".bd-imprint").first()).toHaveClass(/bd-imprint-shine/);
    await page.locator("#ink").selectOption("white");
    await expect(page.locator("#finish")).toHaveValue("matte");
    await expect(page.locator("#finish option[value=shine]")).toBeDisabled();
    await expect(page.locator(".bd-imprint").first()).not.toHaveClass(/bd-imprint-shine/);

    await page.getByRole("button", { name: "Add to bag" }).click();
    await expect(page.locator("#form-error")).toContainText("Choose a valid size");
    await expect(page.locator("#bag-count")).toHaveText("0");
  });

  test("Build " + version + ": front/back thumbnails and heart-side/back insignia", async ({page, request}) => {
    await page.goto("/build-" + version + ".html");
    await expect(page.locator("#product-image")).toHaveAttribute("src", "assets/ink-resolve-flatlay.webp");
    await expect(page.locator("#product-image").locator("..")).toHaveAttribute("data-view", "front");
    await expect(page.locator(".bd-image-panel > .bd-flatlay .bd-imprint-word")).toBeHidden();
    await expect(page.locator(".bd-image-panel > .bd-flatlay .bd-imprint")).toHaveCSS("left", /[0-9.]+px/);

    await page.getByRole("button", { name: "Show back view of FIGHT shirt" }).click();
    await expect(page.locator("#product-image")).toHaveAttribute("src", "assets/ink-resolve-back-flatlay.webp");
    await expect(page.locator("#product-image")).toHaveJSProperty("naturalWidth", 560);
    await expect(page.locator("#product-image").locator("..")).toHaveAttribute("data-view", "back");
    await expect(page.locator('[data-view-choice="back"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".bd-image-panel > .bd-flatlay .bd-imprint-word")).toBeVisible();
    await expect(page.locator(".bd-image-panel > .bd-flatlay .bd-imprint-word")).toHaveCSS("font-weight", "900");
    await expect(page.locator(".bd-image-panel > .bd-flatlay .bd-imprint-word")).toHaveText("FIGHT");

    await page.getByRole("button", { name: "Select FLY and go to product" }).click();
    await expect(page.locator("#product-image")).toHaveAttribute("alt", /Back.*FLY.*飛/);
    await expect(page.locator(".bd-imprint-kanji")).toHaveText(["飛","飛","飛","飛"]);
    await expect(page.locator(".bd-image-panel > .bd-flatlay .bd-imprint-word")).toHaveText("FLY");
    await expect(page.locator('[data-view-choice="back"]')).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Show front view of FLY shirt" }).click();
    await expect(page.locator("#product-image")).toHaveAttribute("src", "assets/ink-resolve-flatlay.webp");
    await expect(page.locator(".bd-image-panel > .bd-flatlay .bd-imprint-word")).toBeHidden();

    const backImage = await request.get("/assets/ink-resolve-back-flatlay.webp");
    expect(backImage.ok()).toBe(true);
    expect(backImage.headers()["content-type"]).toContain("image/webp");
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

// prettier-ignore
test("Build A: design buttons and all three pillars repaint the print immediately", async ({
  page,
}) => {
  await page.goto("/build-a.html");
  for (const [design, kanji] of [["FLY", "飛"], ["FIGHT", "闘"], ["DREAM", "夢"]]) {
    await page.getByRole("button", { name: "Select " + design + " and go to product" }).click();
    await expect(page.locator(".bd-imprint-kanji")).toHaveText([kanji, kanji, kanji, kanji]);
  }
  await page.getByRole("button", { name: "FLY / 飛", exact: true }).click();
  await expect(page.locator(".bd-imprint-kanji")).toHaveText(["飛", "飛", "飛", "飛"]);
});

// prettier-ignore
test("Photo-based product asset is served correctly", async ({ page, request }) => {
  const response = await request.get("/assets/ink-resolve-flatlay.webp");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("image/webp");
  await page.goto("/build-b.html");
  await expect(page.locator("#product-image")).toHaveJSProperty("naturalWidth", 560);
  await expect(page.locator("#product-image")).toHaveJSProperty("naturalHeight", 373);
});

// Decorative section numbering stays absent in both versions; live quantities and prices remain.
// prettier-ignore
test("Both builds show clean unnumbered section labels and pillar cards", async ({page}) => {
  for (const version of ["a", "b"]) {
    await page.goto("/build-" + version + ".html");
    await expect(page.locator(".bd-pillar-number")).toHaveCount(0);
    await expect(page.locator(".bd-pillar")).toHaveCount(3);
    await expect(page.locator("#pillars-title")).toHaveText("Three symbols. One resolve.");
    await expect(page.locator("#product-title")).toHaveText("Choose what drives you.");
    await expect(page.locator("legend")).toHaveText("Design");
    await expect(page.locator("label[for=ink]")).toHaveText("Kanji color");
    await expect(page.locator("label[for=finish]")).toHaveText("Finish");
    await expect(page.locator("label[for=shirt-size]")).toHaveText("Size (required)");
    await expect(page.locator("label[for=quantity]")).toHaveText("Quantity");
    const labels = await page.locator(".bd-kicker, .bd-art-tag, legend, .bd-field label").allTextContents();
    for (const label of labels) {
      expect(label.trim()).not.toMatch(new RegExp("^[0-9]{1,3}[ ]*/"));
      expect(label).not.toContain("Collection 001");
    }
  }
});

// Cache-busting asset references stop an older cached script from restoring numbered labels.
// prettier-ignore
test("Both Builds request the unnumbered storefront script with a fresh asset URL", async ({page, request}) => {
  for (const version of ["a", "b"]) {
    await page.goto("/build-" + version + ".html");
    await expect(page.locator('script[src="build.js?v=20261205-improve-history"]')).toHaveCount(1);
    await expect(page.locator('link[rel="stylesheet"][href="build.css?v=20261206-mobile-ink-cleanup"]')).toHaveCount(1);
    await expect(page.locator("legend")).toHaveText("Design");
    await expect(page.locator('label[for="ink"]')).toHaveText("Kanji color");
    await expect(page.locator("#cart .bd-kicker")).toHaveText("Review");
    await expect(page.locator(".bd-pillar-number")).toHaveCount(0);
  }
  const script = await request.get("/build.js?v=20261205-improve-history");
  expect(script.ok()).toBe(true);
  const source = await script.text();
  expect(source).not.toContain("01 / Design");
  expect(source).not.toContain("02 / Kanji color");
});

// IMPROVE-001 (#17): a novice should be able to locate the same saved order
// after refresh without hunting through the lower half of the storefront.
// prettier-ignore
for (const version of ["a", "b"]) {
  test("Improve " + version + ": history link and post-save shortcut preserve reference and total", async ({page}) => {
    await page.setViewportSize({width: 375, height: 812});
    await page.goto("/build-" + version + ".html");
    const historyNav = page.getByRole("link", {name: "Order history", exact: true});
    await expect(historyNav).toHaveAttribute("href", "#order-history");
    await historyNav.click();
    await expect(page).toHaveURL(/#order-history$/);
    await expect(page.getByRole("heading", {name: "Order history."})).toBeVisible();
    await page.getByRole("button", {name: "Select DREAM and go to product"}).click();
    await page.locator("#ink").selectOption("gold");
    await page.locator("#finish").selectOption("matte");
    await page.locator("#shirt-size").selectOption("M");
    await page.locator("#quantity").fill("2");
    await page.getByRole("button", {name: "Add to bag"}).click();
    await expect(page.locator("#bag-total")).toHaveText("$56.00");
    await page.getByRole("button", {name: "Place fake order"}).click();
    const ref = (await page.locator("#confirmation").innerText()).match(/NSN-[A-Z0-9-]+/)[0];
    const shortcut = page.getByRole("link", {name: "View saved order"});
    await expect(shortcut).toHaveAttribute("href", "#order-history");
    await shortcut.click();
    await expect(page).toHaveURL(/#order-history$/);
    await expect(page.locator("#history-list")).toContainText(ref);
    await expect(page.locator("#history-list")).toContainText("$56.00");
    await page.reload();
    await historyNav.click();
    await expect(page.locator("#history-list")).toContainText(ref);
    await expect(page.locator("#history-list")).toContainText("$56.00");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
}

// IMPROVE-001 (#17): submission links to the dedicated Improve anchor and evidence.
// prettier-ignore
test("Improve record links the live versions, source, issues, and reported peer retry honestly", async ({page}) => {
  await page.goto("/build-ab.html#improve");
  await expect(page.locator("#improve-title")).toHaveText("Make saved orders easy to find.");
  await expect(page.locator('#improve a[href="build-a.html"]')).toHaveCount(1);
  await expect(page.locator('#improve a[href="build-b.html"]')).toHaveCount(1);
  await expect(page.locator('#improve a[href*="/issues/11"]')).toHaveCount(2);
  await expect(page.locator('#improve a[href$="/issues/17"]')).toHaveCount(3);
  await expect(page.locator('#improve a[href$="#issuecomment-7463081886"]')).toHaveCount(1);
  await expect(page.locator('#improve a[href$="#issuecomment-7463102471"]')).toHaveCount(1);
  await expect(page.locator("#improve")).toContainText("Independent shopping test — passed (student-reported)");
  await expect(page.locator("#improve")).toContainText("Specific hesitation, timing, and comparative improvement were not reported.");
});

// Image 1 NSN serif monogram replaces the previously proposed FLY kanji favicon.
// prettier-ignore
test("Selected NSN monogram favicon and brand mark are used consistently", async ({page, request}) => {
  const favicon = await request.get("/favicon.svg?v=nsn-serif-image1-20261205");
  expect(favicon.ok()).toBe(true);
  expect(favicon.headers()["content-type"]).toContain("image/svg+xml");
  const svg = await favicon.text();
  expect(svg).toContain("Never Say Never NSN monogram");
  expect(svg).toContain('fill="#c4001b"');
  expect(svg).toContain('fill="#fff"');
  for (const path of ["index.html", "build-a.html", "build-b.html", "build-ab.html", "research.html", "studio.html", "styleguide.html", "explorations/index.html"]) {
    await page.goto("/" + path);
    const expected = path.startsWith("explorations/") ? "../favicon.svg?v=nsn-serif-image1-20261205" : "favicon.svg?v=nsn-serif-image1-20261205";
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", expected);
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute("type", "image/svg+xml");
    if (path !== "explorations/index.html") {
      const mark = page.locator(".bd-logo-mark, .brand-mark");
      await expect(mark).toHaveCount(1);
      await expect(mark).toHaveAttribute("src", expected);
    }
  }
});
