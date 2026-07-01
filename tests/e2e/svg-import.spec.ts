import { expect, type Page, test } from "@playwright/test";
import { PNG } from "pngjs";

const sampleSvgPath = "C:/Users/USER/Downloads/Group 517347117.svg";

test("imports the sample SVG and renders a nonblank 3D viewport", async ({ page }) => {
  await page.goto("/");

  await page.locator('input[type="file"]').setInputFiles(sampleSvgPath);

  await expect(page.getByText("Group 517347117.svg")).toBeVisible();
  await expect(page.getByTestId("layout-object-count")).not.toHaveText("0");
  const legend = page.getByTestId("legend").first();
  await expect(legend.getByRole("heading", { name: "Legend" })).toBeVisible();
  await expect(legend.getByText("Chair")).toBeVisible();
  await expect(legend.getByText("Table")).toBeVisible();
  await expect(legend.getByText("Showcase")).toBeVisible();
  await expect(page.getByText("Color rules")).toHaveCount(0);
  await expect(page.getByText("Floors")).toHaveCount(0);
  await expect(page.getByText("Walls")).toHaveCount(0);
  await expect(page.getByText("Fixtures")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /wireframe/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /fullscreen/i })).toBeVisible();

  const canvas = page.locator("canvas").first();
  await expect(canvas).toBeVisible();
  await expect.poll(async () => getCanvasFit(page)).toEqual({ widthDelta: 0, heightDelta: 0 });

  await expect
    .poll(async () => countNearBlackPixels(await page.getByTestId("store-viewport").screenshot()))
    .toBeLessThan(100);

  await page.getByRole("button", { name: /fullscreen/i }).click();
  await expect(page.getByTestId("fullscreen-layout")).toBeVisible();
  await expect(
    page.getByTestId("fullscreen-layout").getByTestId("legend").getByRole("heading", { name: "Legend" }),
  ).toBeVisible();
  await expect(page.getByTestId("fullscreen-layout").locator("canvas")).toBeVisible();
});

async function getCanvasFit(page: Page) {
  return page.evaluate(() => {
    const viewport = document.querySelector('[data-testid="store-viewport"]');
    const canvas = document.querySelector("canvas");

    if (!viewport || !canvas) {
      return { widthDelta: Number.POSITIVE_INFINITY, heightDelta: Number.POSITIVE_INFINITY };
    }

    const canvasBox = canvas.getBoundingClientRect();

    return {
      widthDelta: Math.round(Math.abs(viewport.clientWidth - canvasBox.width)),
      heightDelta: Math.round(Math.abs(viewport.clientHeight - canvasBox.height)),
    };
  });
}

function countNearBlackPixels(buffer: Buffer) {
  const png = PNG.sync.read(buffer);
  let blackPixels = 0;

  for (let index = 0; index < png.data.length; index += 64) {
    const red = png.data[index];
    const green = png.data[index + 1];
    const blue = png.data[index + 2];
    const alpha = png.data[index + 3];

    if (alpha > 0 && red < 24 && green < 24 && blue < 24) {
      blackPixels += 1;
    }
  }

  return blackPixels;
}
