import { blockField, expect, focusField, noteText, test } from "./fixtures.mjs";

async function setFormula(page, latex) {
  await page.evaluate((latex) => {
    const editor = window.app.workspace.activeEditor.editor;
    editor.setValue(`$$\n${latex}\n$$`);
    editor.setCursor({ line: 0, ch: 0 });
    return true;
  }, latex);

  await expect(blockField(page)).toBeVisible();
}

test.describe("block formula line breaks", () => {
  test("wraps top-level line breaks for MathLive without changing the note", async ({ page }) => {
    const latex = String.raw`x = 1 \\ y = 2`;

    await setFormula(page, latex);

    await expect.poll(() => blockField(page).evaluate((field) => field.value)).toContain("\\displaylines");
    expect(await noteText(page)).toBe(`$$\n${latex}\n$$`);
  });

  test("restores top-level line breaks when the formula is edited", async ({ page }) => {
    const latex = String.raw`x = 1 \\ y = 2`;

    await setFormula(page, latex);

    const field = blockField(page);
    await focusField(field);
    await page.keyboard.press("End");
    await page.keyboard.type("+1");

    await expect.poll(() => noteText(page)).toContain("+1");
    expect(await noteText(page)).toMatch(/\$\$\s*x\s*=\s*1\s*\\\\\s*y\s*=\s*2\+1\s*\$\$/);
    expect(await noteText(page)).not.toContain("\\displaylines");
  });

  test("does not wrap line breaks inside aligned environments", async ({ page }) => {
    const latex = String.raw`\begin{aligned}x &= 1 \\ y &= 2\end{aligned}`;

    await setFormula(page, latex);

    await expect.poll(() => blockField(page).evaluate((field) => field.value)).not.toContain("\\displaylines");
    expect(await noteText(page)).toBe(`$$\n${latex}\n$$`);
  });

  test("does not wrap line breaks inside braces", async ({ page }) => {
    const latex = String.raw`\text{x \\ y}`;

    await setFormula(page, latex);

    await expect.poll(() => blockField(page).evaluate((field) => field.value)).not.toContain("\\displaylines");
  });

  test("does not wrap line breaks inside comments", async ({ page }) => {
    const latex = String.raw`x % comment \\` + "\n" + String.raw`y`;

    await setFormula(page, latex);

    await expect.poll(() => blockField(page).evaluate((field) => field.value)).not.toContain("\\displaylines");
  });

  test("does not treat escaped percent signs as comments", async ({ page }) => {
    const latex = String.raw`x = 1 \% \\ y = 2`;

    await setFormula(page, latex);

    await expect.poll(() => blockField(page).evaluate((field) => field.value))
      .toContain("\\displaylines");

    expect(await noteText(page)).toBe(`$$\n${latex}\n$$`);
  });

  test("preserves multiple top-level line breaks", async ({ page }) => {
    const latex = String.raw`x = 1 \\ y = 2 \\ z = 3`;

    await setFormula(page, latex);

    await expect.poll(() => blockField(page).evaluate((field) => field.value)).toContain("\\displaylines");
    expect(await noteText(page)).toBe(`$$\n${latex}\n$$`);
  });
});
