import type { Page } from "@playwright/test";
import { ranges, usePermissions } from "../app/modules/spectrum/allocations";
import { bands, isOpen, situations } from "../app/modules/spectrum/bands";
import { es } from "../app/modules/spectrum/i18n/es";
import { expect, open, test } from "./site";

const section = (page: Page, id: string) => page.locator(`section#${id}`);

test("spectrum: every range tells what its uses are", async ({ page }) => {
  await open(page, "es/spectrum/");
  const map = section(page, "map");

  for (const range of ranges) {
    const name = es.map.names[range.id];
    await map
      .getByRole("group", { name: es.map.ranges })
      .getByRole("button", { name })
      .click();
    await expect(map.getByRole("heading", { level: 3 })).toContainText(name);

    for (const [index, { id, segments }] of range.uses.entries()) {
      await map
        .locator("li button[aria-pressed]:has([data-track])")
        .nth(index)
        .click({
          position: { x: 60, y: 14 },
        });
      await expect(
        map.getByText(es.uses[id].text).filter({ visible: true }),
      ).toBeVisible();
      await expect(
        map
          .getByRole("group", { name: es.map.segments })
          .filter({ visible: true })
          .getByRole("button"),
      ).toHaveCount(segments.length);
    }
  }
});

test("spectrum: a permission says what it means", async ({ page }) => {
  await open(page, "es/spectrum/");
  const map = section(page, "map");
  const { name, text } = es.permissions.free;
  expect(Object.values(usePermissions)).toContain("free");

  await map.getByRole("button", { name }).last().click();
  await expect(page.getByRole("dialog", { name })).toContainText(text);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("spectrum: the opening leads to how far a signal goes", async ({
  page,
}) => {
  await open(page, "es/spectrum/");
  const reach = section(page, "reach");
  await page.getByRole("link", { name: "UHF" }).click();
  await expect(reach).toBeInViewport();
  await expect(reach.getByRole("heading", { level: 3 })).toHaveText(
    es.reach.uhf.title,
  );
  await reach.getByRole("button", { name: /^VHF/ }).click();
  await expect(
    reach.getByRole("list", { name: es.reach.listeners }),
  ).toContainText(`${es.reach.straight.repeater}${es.reach.yes}`);
});

test("spectrum: each situation says where you can talk", async ({ page }) => {
  await open(page, "es/spectrum/");
  const talk = section(page, "talk");
  const needs = es.talk;

  for (const situation of situations) {
    await talk
      .getByRole("button", { name: es.situations[situation.id].name })
      .click();
    for (const band of bands) {
      const label = band.size ?? es.talk.itinerant;
      await talk
        .getByRole("group", {
          name: es.talk.bandsOf.replace("{{range}}", band.range.toUpperCase()),
          exact: true,
        })
        .getByRole("button", { name: new RegExp(`^${label},`) })
        .click();
      await expect(talk.getByText(es.bands[band.id].who)).toBeVisible();
      await expect(
        talk.getByText(/^(Para hablar aquí|Tu licencia)/),
      ).toHaveCount(isOpen(band, situation) ? 0 : 1);
    }
  }

  // A license does not cover 11 m: that is what people get wrong.
  await talk.getByRole("button", { name: /^11 m,/ }).click();
  await expect(talk.getByText(needs.needsBoth)).toBeVisible();
});
