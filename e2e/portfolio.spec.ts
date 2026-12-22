import { test, expect } from "@playwright/test";
import axe from "axe-core";

declare global {
  interface Window {
    axe: typeof axe;
  }
}

for (const width of [320, 375, 430, 768, 1024, 1440, 1920]) {
  test(`layout, imagery and section navigation at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "I build production",
    );
    await expect(page.locator("#work article")).toHaveCount(7);
    await expect(
      page.locator(".project-mailflow-contract").getByRole("link", {
        name: "View on GitHub",
        exact: true,
      }),
    ).toHaveAttribute("href", "https://github.com/AhmetNishefci/mailflow-contract");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    for (const name of ["Work", "Experience", "About", "Contact"]) {
      const link = page
        .getByRole("navigation")
        .getByRole("link", { name, exact: true });
      await link.click();
      await expect(link).toHaveAttribute("aria-current", "location");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
    await page.locator("#work").scrollIntoViewIfNeeded();
    for (const image of await page.locator("#work .project-visual img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toBeVisible();
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
      expect((await image.boundingBox())?.height).toBeGreaterThan(80);
    }
    await page.locator("body").click({ position: { x: 1, y: 1 } });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `test-results/portfolio-${width}.png`,
      fullPage: true,
    });
    expect(errors).toEqual([]);
  });
}

test("accessible landmarks, names and contrast on desktop and mobile", async ({
  page,
}) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.addScriptTag({ content: axe.source });
    const results = await page.evaluate(() =>
      window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
      }),
    );
    expect(
      results.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  }
});

test("keyboard skip link and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});

test("missing email configuration preserves the message and explains the failure", async ({
  page,
}) => {
  await page.goto("/#contact");
  await page
    .getByLabel("Your email", { exact: true })
    .fill("recruiter@example.com");
  const message = "I would like to discuss a full-stack engineering role.";
  await page.getByLabel("What are you working on?").fill(message);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText(
    "temporarily unavailable",
  );
  await expect(page.getByLabel("Your email", { exact: true })).toHaveValue(
    "recruiter@example.com",
  );
  await expect(page.getByLabel("What are you working on?")).toHaveValue(
    message,
  );
  await expect(
    page.getByRole("button", { name: "Send message" }),
  ).toBeEnabled();
});

test("server rejects a whitespace-only message without clearing it", async ({
  page,
}) => {
  await page.goto("/#contact");
  await page
    .getByLabel("Your email", { exact: true })
    .fill("person@example.com");
  await page.getByLabel("What are you working on?").fill(" ".repeat(20));
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(
    page.getByText("Write a message between 10 and 5,000 characters."),
  ).toBeVisible();
  await expect(page.getByLabel("What are you working on?")).toHaveValue(
    " ".repeat(20),
  );
  await expect(page.getByLabel("What are you working on?")).toBeFocused();
});

test("metadata, discovery routes and current resume are available", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Ahmet Nishefci — Senior Software Engineer");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /^https:\/\/www\.ahmetnishefci\.com\/?$/,
  );
  const structured = JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText(),
  );
  expect(
    structured["@graph"].map((entry: { "@type": string }) => entry["@type"]),
  ).toEqual(["Person", "WebSite"]);
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/opengraph-image",
    "/twitter-image",
    "/icon.svg",
    "/apple-icon.png",
    "/Ahmet-Nishefci-Senior-Software-Engineer-Contract.pdf",
  ]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
});

test("core content and project links remain available without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3100/");
  await expect(
    page.getByRole("heading", { name: "Built for the real world." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Visit Wave Nearby", exact: true }),
  ).toBeVisible();
  const fallback = page.locator(".contact-form noscript p");
  await expect(fallback).toBeVisible();
  await expect(fallback).toContainText("Please use the email link to get in touch.");
  await expect(page.getByRole("button", { name: "Send message" })).toBeHidden();
  await context.close();
});

test("unknown URLs provide a working route back to the portfolio", async ({
  page,
}) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page isn’t here.",
  );
  await expect(
    page.getByRole("navigation").locator("[aria-current]"),
  ).toHaveCount(0);
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Work", exact: true })
    .click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(
    page.getByRole("heading", { name: "Built for the real world." }),
  ).toBeVisible();
});
