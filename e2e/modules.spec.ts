import { es as speller } from "../app/modules/phonetic-alphabet/i18n/es";
import { es as voice } from "../app/modules/voice-modes/i18n/es";
import { expect, open, test } from "./site";

const { lead, rest, accent } = voice.hero.title;

test("voice modes: the opening changes with the mode", async ({ page }) => {
  await open(page, "es/voice-modes/");
  const opening = page.getByRole("region", {
    name: `${lead} ${rest} ${accent}`,
  });

  for (const mode of ["fm", "digital", "am"] as const) {
    const button = opening.getByRole("button", {
      name: voice.modes[mode],
      exact: true,
    });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(opening.getByText(voice.hero.text[mode])).toBeVisible();
  }
});

test("voice modes: every animation is drawn", async ({ page }) => {
  await open(page, "es/voice-modes/");
  const drawings = page.locator("canvas");
  expect(await drawings.count()).toBeGreaterThan(5);

  for (const drawing of await drawings.all()) {
    await drawing.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        drawing.evaluate((canvas: HTMLCanvasElement) => {
          const { width, height } = canvas;
          const pixels = canvas
            .getContext("2d")
            ?.getImageData(0, 0, width, height).data;
          return pixels?.some((value) => value > 0) ?? false;
        }),
      )
      .toBe(true);
  }
});

test("voice modes: the menu marks the section being read", async ({ page }) => {
  await open(page, "es/voice-modes/");
  const menu = page.getByRole("navigation", { name: voice.sections.label });
  const marked = menu.locator("[aria-current]");
  await expect(marked).toHaveCount(0);

  // Followed by its link, and by moving to it, as when reading.
  for (const id of ["analog", "am", "tones", "digital", "compare"] as const) {
    await menu
      .getByRole("link", { name: voice.sections[id], exact: true })
      .click();
    await expect(marked).toHaveText(voice.sections[id]);
    await expect(marked).toBeInViewport({ ratio: 1 });
  }
  await page.locator("#fm").evaluate((section) => section.scrollIntoView());
  await expect(marked).toHaveText(voice.sections.fm);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(marked).toHaveCount(0);
});

test("phonetic alphabet: spells a call sign", async ({ page }) => {
  await open(page, "es/phonetic-alphabet/");
  await page.getByLabel(speller.speller.label).last().fill("hk4abc");

  const result = page.getByRole("list", { name: speller.speller.result });
  await expect(result.getByRole("listitem")).toHaveCount(6);
  await expect(result).toContainText(/Hotel.*Kilo.*Alfa.*Bravo.*Charlie/);

  await page.getByRole("button", { name: speller.speller.clear }).click();
  await expect(page.getByText(speller.speller.empty)).toBeVisible();
});
