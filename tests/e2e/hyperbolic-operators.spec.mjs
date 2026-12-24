// Hyperbolic and inverse trig operators missing from MathLive 0.111's built-in tables.
import {
	blockField,
	expect,
	focusField,
	noteText,
	runCommand,
	setBlockFormula,
	test,
	unknownCommands,
	waitForModalField,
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

// Clears the editor window's formula so each typed shortcut starts from a fresh buffer.
const clearField = async (field) => {
	await field.evaluate((element) => {
		element.value = "";
		element.focus();
	});
	await expect(field).toHaveJSProperty("value", "");
};

test.describe("hyperbolic and inverse trig operators", () => {
	test("typing missing operators expands cleanly instead of mangling", async ({ page }) => {
		const field = await openEmptyEditor(page);
		const operators = [
			["csch", "\\operatorname{csch}"],
			["arccot", "\\operatorname{arccot}"],
			["arcsinh", "\\operatorname{arcsinh}"],
			["arccoth", "\\operatorname{arccoth}"],
			["arsech", "\\operatorname{arsech}"],
			["arcsch", "\\operatorname{arcsch}"],
			["arcoth", "\\operatorname{arcoth}"],
			// Built-in shortcuts stay intact alongside the added ones.
			["sech", "\\operatorname{sech}"],
			["arcsech", "\\operatorname{arcsech}"],
			["arccsch", "\\operatorname{arccsch}"],
			["sin", "\\sin"],
		];
		for (const [typed, expected] of operators) {
			await clearField(field);
			await page.keyboard.type(typed, { delay: 25 });
			await expect(field).toHaveJSProperty("value", expected);
		}

		// Reciprocal hyperbolic inverse notation with superscript -1 matches built-in sech^-1.
		for (const [typed, expected] of [
			["sech^-1", "\\operatorname{\\mathrm{sech}}^{-1}"],
			["csch^-1", "\\operatorname{\\mathrm{csch}}^{-1}"],
			["coth^-1", "\\coth^{-1}"],
		]) {
			await clearField(field);
			await page.keyboard.type(typed, { delay: 25 });
			await expect(field).toHaveJSProperty("value", expected);
		}
	});

	test("inline short a-forms stay variable a times the function, with acsch de-mangled", async ({ page }) => {
		const field = await openEmptyEditor(page);
		const cases = [
			["asech", "a\\operatorname{\\mathrm{sech}}"],
			["acsch", "a\\operatorname{\\mathrm{csch}}"],
			["acoth", "a\\coth"],
			["asin", "a\\sin"],
		];
		for (const [typed, expected] of cases) {
			await clearField(field);
			await page.keyboard.type(typed, { delay: 25 });
			await expect(field).toHaveJSProperty("value", expected);
		}
	});

	test("formulas with missing operator \\commands draw without errors and keep built-in macros", async ({ page }) => {
		const latex = [
			"\\sech x",
			"\\csch x",
			"\\arccot x",
			"\\arcsinh x",
			"\\arccosh x",
			"\\arctanh x",
			"\\arccoth x",
			"\\arsech x",
			"\\arcsch x",
			"\\arcoth x",
			"\\asech x",
			"\\acsch x",
			"\\acoth x",
			"\\argmax x",
		].join("+");
		await setBlockFormula(page, latex);
		const field = blockField(page);
		expect(await unknownCommands(field)).toBe(0);

		// Editing the formula writes MathJax-safe \operatorname{...} names back to the note.
		await focusField(field);
		await page.keyboard.press("End");
		await page.keyboard.type("+1", { delay: 40 });
		await expect.poll(() => noteText(page)).toContain("+1");
		const saved = await noteText(page);
		for (const name of [
			"sech",
			"csch",
			"arccot",
			"arcsinh",
			"arccosh",
			"arctanh",
			"arccoth",
			"arsech",
			"arcsch",
			"arcoth",
			"asech",
			"acsch",
			"acoth",
		]) {
			expect(saved).toContain(`\\operatorname{${name}}`);
		}
	});

	test("typing \\arccoth, \\csch and \\asech in LaTeX mode commits cleanly and saves for MathJax", async ({ page }) => {
		await setBlockFormula(page, "y=");
		const field = blockField(page);
		await focusField(field);
		await page.keyboard.press("End");
		for (const command of ["\\arccoth", "\\csch", "\\asech"]) {
			await page.keyboard.type(command, { delay: 30 });
			await page.keyboard.press("Enter");
			await page.keyboard.type("+", { delay: 30 });
		}
		await page.keyboard.type("1", { delay: 30 });
		expect(await unknownCommands(field)).toBe(0);
		await expect
			.poll(() => noteText(page))
			.toContain("y=\\operatorname{arccoth}+\\operatorname{csch}+\\operatorname{asech}+1");
	});
});
