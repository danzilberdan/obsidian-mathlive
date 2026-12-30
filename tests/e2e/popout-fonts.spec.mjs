// The first popout window of an Obsidian session drew formulas with the system's fonts, so \not showed
// an empty box (#114). Later popouts were fine, so this starts an Obsidian of its own.
import { blockField, expect, slashWidths, test } from "./fixtures.mjs";
import { launchObsidian } from "./obsidian.mjs";

const NOTE = "$$\n\\not\\exists s \\qquad \\not\\Rightarrow\n$$\n";
const SLASHES = ["0.778", "0.778"];

test("#114: the first popout window draws formulas with MathLive's fonts, so \\not shows its slash", async () => {
	test.setTimeout(180_000);
	const { page, context, close } = await launchObsidian();
	try {
		await page.evaluate(async (note) => {
			const file = window.app.vault.getAbstractFileByPath("Test.md");
			await window.app.vault.modify(file, note);
			await window.app.workspace.getLeaf(false).openFile(file, { state: { mode: "source", source: false } });
			return true;
		}, NOTE);
		await expect.poll(() => slashWidths(blockField(page))).toEqual(SLASHES);
		// The bug showed only once the main window had been painted with the fonts.
		await page.screenshot();

		const [popout] = await Promise.all([
			context.waitForEvent("page"),
			page.evaluate(async () => {
				const leaf = window.app.workspace.openPopoutLeaf();
				await leaf.openFile(window.app.vault.getAbstractFileByPath("Test.md"), { state: { mode: "source", source: false } });
				return true;
			}),
		]);
		await expect(blockField(popout)).toBeVisible();
		await expect.poll(() => slashWidths(blockField(popout))).toEqual(SLASHES);
	} finally {
		await close();
	}
});
