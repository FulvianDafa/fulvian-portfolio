import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { profile } from "../lib/portfolio/profile";
import { projects } from "../lib/portfolio/projects";
import { THEME_STORAGE_KEY, portfolioThemes } from "../lib/portfolio/themes";

const useTheme = (page: Page, theme: string) =>
  page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    THEME_STORAGE_KEY,
    theme,
  ]);

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("home states the target role and leads with the research project", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Software\s*engineer\./,
  );
  await expect(page.locator(".project-card h3").first()).toHaveText(
    "Self-Healing Selenium Research",
  );
});

test("discipline filter shows only matching case studies", async ({ page }) => {
  const expected = projects.filter((p) => p.disciplines.includes("Quality"));
  await page.goto("/");
  await page
    .getByRole("group", { name: "Filter projects by discipline" })
    .getByRole("button", { name: "Quality" })
    .click();
  await expect(page.locator(".project-card h3")).toHaveText(
    expected.map((p) => p.title),
  );
});

test("concept diagrams fit inside their cards at every width", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Resizes the desktop viewport through all breakpoints.");
  await page.goto("/");
  for (const width of [360, 390, 700, 901, 1000, 1121, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const clipped = await page
      .locator(".project-visual")
      .evaluateAll((plates) =>
        plates
          .filter((plate) => {
            const edge = plate.getBoundingClientRect().right;
            return [...plate.querySelectorAll("*")].some(
              (node) => node.getBoundingClientRect().right > edge,
            );
          })
          .map((plate) => plate.className),
      );
    expect(clipped, `clipped at ${width}px`).toEqual([]);
  }
});

test("contact section links to the GitHub profile and email", async ({
  page,
}) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  await expect(
    contact.getByRole("link", { name: "GitHub Profile" }),
  ).toHaveAttribute("href", profile.github);
  for (const { address } of profile.emails) {
    await expect(contact.getByRole("link", { name: address })).toHaveAttribute(
      "href",
      `mailto:${address}`,
    );
  }
});

for (const project of projects) {
  test(`case study opens from its card: ${project.slug}`, async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: project.title, exact: true })
      .click();
    await expect(page).toHaveURL(`/projects/${project.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      project.title,
    );
    await expect(page.locator(".project-visual > div")).toHaveCount(2);
  });
}

test("unknown case study returns 404", async ({ page }) => {
  const response = await page.goto("/projects/does-not-exist");
  expect(response?.status()).toBe(404);
});

test("Iron Man edition reports recovery and false positives together", async ({
  page,
}) => {
  await useTheme(page, "ironman");
  await page.goto("/");
  const metrics = page.locator(".im-metrics");
  await expect(metrics).toContainText("92.31%");
  await expect(metrics).toContainText("11.46%");
});

test("Iron Man healing lab heals, fails, and shows a false positive", async ({
  page,
}) => {
  await useTheme(page, "ironman");
  await page.goto("/");
  const lab = page.locator(".im-lab");
  await expect(lab).toHaveAttribute("data-outcome", "healed");
  await lab.getByRole("button", { name: "Reword the button" }).click();
  await expect(lab).toHaveAttribute("data-outcome", "failed");
  await lab.getByRole("button", { name: "Add a lookalike" }).click();
  await expect(lab).toHaveAttribute("data-outcome", "wrong");
  await lab.getByRole("button", { name: "Rename its id" }).click();
  await expect(lab).toHaveAttribute("data-outcome", "found");
});

test("Iron Man project picker opens the chosen case study", async ({ page }) => {
  await useTheme(page, "ironman");
  await page.goto("/");
  await page.getByRole("button", { name: /Sapi Berkah Amanah/ }).click();
  await page.getByRole("link", { name: "Open case study" }).click();
  await expect(page).toHaveURL("/projects/sapi-berkah-amanah");
});

test("Barcelona anthem loads the official video only after play", async ({
  page,
}) => {
  let requests = 0;
  await page.route("https://www.youtube.com/**", (route) => {
    requests += 1;
    return route.fulfill({ contentType: "text/html", body: "<title>Player</title>" });
  });
  await useTheme(page, "barcelona");
  await page.goto("/");
  await expect(page.locator(".fcb-hero")).toBeVisible();
  expect(requests).toBe(0);
  await page.getByRole("button", { name: "Play Anthem" }).click();
  const player = page.locator(".anthem-player");
  await expect(player.locator("iframe")).toHaveAttribute("src", /embed\/9JdugskAcS0/);
  await expect.poll(() => requests).toBe(1);
  await page.getByRole("button", { name: "Stop Anthem" }).click();
  await expect(player).toHaveCount(0);
});

test("Barcelona penalty game counts five shots and restarts", async ({
  page,
}) => {
  await useTheme(page, "barcelona");
  await page.goto("/");
  const game = page.locator(".fcb-game");
  for (let shot = 1; shot <= 5; shot++) {
    await game.getByRole("button", { name: "Shoot top left" }).click();
    await expect(game.locator('li:not([data-shot="none"])')).toHaveCount(shot);
    await expect(game.locator(".fcb-goal")).toHaveAttribute("data-flying", "false");
  }
  await expect(game.getByRole("status")).toContainText("of 5 scored");
  await game.getByRole("button", { name: "Play again" }).click();
  await expect(game.locator('li[data-shot="none"]')).toHaveCount(5);
});

test("footer theme picker opens an edition at the top and remembers it", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".site-footer").getByRole("radio", { name: "Iron Man" }).click();
  await expect(page.locator(".im h1")).toBeInViewport();
  await page.reload();
  await expect(page.locator(".im h1")).toBeVisible();
  await page.getByRole("button", { name: /Change theme/ }).click();
  await page.getByRole("radio", { name: /Editorial Dark/ }).click();
  await expect(page.locator("#hero-title")).toBeInViewport();
});

test("mobile menu navigates to a section", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu button only exists on small screens.");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Experience" })
    .click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.locator("#experience")).toBeInViewport();
});

for (const { id } of portfolioThemes) {
  test(`${id} theme fits the screen and passes axe WCAG A/AA`, async ({
    page,
  }) => {
    await useTheme(page, id);
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", id);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join()}`),
    ).toEqual([]);
  });
}
