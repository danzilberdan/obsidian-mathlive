// Typing `t` (for `t`, `theta`, `tau`, etc.) after `sin` or `arcsin` should not trigger MathLive's
// `int` integral shortcut, even when `sin` follows a letter, big operator, accent or symbol.
import {
	blockField,
	expect,
	focusField,
	inlineField,
	noteText,
	runCommand,
	setBlockFormula,
	test,
	unknownCommands,
	waitForModalField,
	waitForStableWidgets,
} from "./fixtures.mjs";

const openEmptyEditor = async (page) => {
	await page.evaluate(() => {
		const editor = window.app.workspace.activeEditor.editor;
		editor.setCursor({ line: editor.lastLine(), ch: editor.getLine(editor.lastLine()).length });
		return true;
	});
	await runCommand(page, "mathlive:open-modal-inline");
	return waitForModalField(page);
};

// Resets the modal mathfield to `initial` with the cursor at the end and a fresh shortcut buffer.
const resetField = async (field, initial = "") => {
	await field.evaluate((element, value) => {
		element.value = value;
		element.focus();
		element.executeCommand("moveToMathfieldEnd");
	}, initial);
	await expect(field).toHaveJSProperty("value", initial);
};

test.describe("sin followed by t does not trigger the integral shortcut", () => {
	test("sint and sintheta expand cleanly after letters, operators, accents and symbols", async ({ page }) => {
		const field = await openEmptyEditor(page);
		const cases = [
			["", "sint", "\\sin t"],
			["", "sintheta", "\\sin\\theta"],
			["", "rsint", "r\\sin t"],
			["", "rsintheta", "r\\sin\\theta"],
			["", "r sintheta", "r\\sin\\theta"],
			["", "xsintheta", "x\\sin\\theta"],
			["", "asintheta", "a\\sin\\theta"],
			["", "r^2sintheta", "r^2\\sin\\theta"],
			["", "rhosintheta", "\\rho\\sin\\theta"],
			["", "costhetasintheta", "\\cos\\theta\\sin\\theta"],
			["", "rsintau", "r\\sin\\tau"],
			["", "2sintheta", "2\\sin\\theta"],
			["", "x+sintheta", "x+\\sin\\theta"],
			["", "y=sintheta", "y=\\sin\\theta"],
			["", "(sintheta", "\\left(\\sin\\theta\\right)"],
			["\\int ", "sintheta", "\\int\\sin\\theta"],
			["\\sum ", "sintheta", "\\sum\\sin\\theta"],
			["\\vec{r}", "sintheta", "\\vec{r}\\sin\\theta"],
			["\\partial", "sintheta", "\\partial\\sin\\theta"],
		];
		for (const [initial, typed, expected] of cases) {
			await resetField(field, initial);
			await page.keyboard.type(typed, { delay: 20 });
			await expect(field, `init=${JSON.stringify(initial)} typed=${JSON.stringify(typed)}`).toHaveJSProperty("value", expected);
		}
	});

	test("arcsint and arcsintheta preserve \\arcsin instead of triggering \\int or arc\\sin", async ({ page }) => {
		const field = await openEmptyEditor(page);
		const cases = [
			["", "arcsint", "\\arcsin t"],
			["", "arcsintheta", "\\arcsin\\theta"],
			["", "arcsintau", "\\arcsin\\tau"],
			["", "rarcsintheta", "r\\arcsin\\theta"],
			["\\int ", "arcsintheta", "\\int\\arcsin\\theta"],
		];
		for (const [initial, typed, expected] of cases) {
			await resetField(field, initial);
			await page.keyboard.type(typed, { delay: 20 });
			await expect(field, `init=${JSON.stringify(initial)} typed=${JSON.stringify(typed)}`).toHaveJSProperty("value", expected);
		}
	});

	test("intentional int shortcuts still insert an integral", async ({ page }) => {
		const field = await openEmptyEditor(page);
		const cases = [
			["", "int", "\\int_{\\placeholder{}}^{\\placeholder{}}"],
			["", "2int", "2\\int_{\\placeholder{}}^{\\placeholder{}}"],
			["", "x=int", "x=\\int_{\\placeholder{}}^{\\placeholder{}}"],
			["", "a int", "a\\int_{\\placeholder{}}^{\\placeholder{}}"],
			["", "s int", "s\\int_{\\placeholder{}}^{\\placeholder{}}"],
			["", "sinint", "\\sin\\int_{\\placeholder{}}^{\\placeholder{}}"],
			["", "arcsinint", "\\arcsin\\int_{\\placeholder{}}^{\\placeholder{}}"],
		];
		for (const [initial, typed, expected] of cases) {
			await resetField(field, initial);
			await page.keyboard.type(typed, { delay: 20 });
			await expect(field, `init=${JSON.stringify(initial)} typed=${JSON.stringify(typed)}`).toHaveJSProperty("value", expected);
		}
	});

	test("typing rsintheta and arcsintheta in inline and block formulas saves cleanly, and text mode stays literal", async ({ page }) => {
		await setBlockFormula(page, "y=");
		const field = blockField(page);
		await focusField(field);
		await page.keyboard.press("End");
		await page.keyboard.type("rsintheta+arcsintheta", { delay: 25 });
		expect(await unknownCommands(field)).toBe(0);
		await expect(field).toHaveJSProperty("value", "y=r\\sin\\theta+\\arcsin\\theta");
		await expect.poll(() => noteText(page)).toContain("y=r\\sin\\theta+\\arcsin\\theta");

		await waitForStableWidgets(page);
		const inline = inlineField(page, 1);
		await focusField(inline);
		await page.keyboard.press("End");
		await page.keyboard.type("sintheta", { delay: 25 });
		await expect(inline).toHaveJSProperty("value", "\\alpha+\\beta\\sin\\theta");
		await expect.poll(() => noteText(page)).toContain("$\\alpha+\\beta\\sin\\theta$");

		const modal = await openEmptyEditor(page);
		await resetField(modal, "");
		await modal.evaluate((element) => {
			element.mode = "text";
		});
		await page.keyboard.type("sinter", { delay: 20 });
		await expect(modal).toHaveJSProperty("value", "\\text{sinter}");
	});
});
