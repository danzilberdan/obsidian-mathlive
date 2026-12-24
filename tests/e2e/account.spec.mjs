import fs from "node:fs";
import path from "node:path";
import { SCANNED_LATEX } from "./stub-scanner.mjs";
import {
	modalAiAction,
	expect,
	modalField,
	noteText,
	notices,
	openedUrls,
	putImageOnClipboard,
	recordOpenedUrls,
	runCommand,
	setSettings,
	test,
} from "./fixtures.mjs";

// The cloud scanner's account endpoints are stubbed on localhost:8502 too (stub-scanner.mjs).
const CLOUD = "http://127.0.0.1:8502";
const SITE = "http://127.0.0.1:8502/site";

const pluginSettings = (page) => page.evaluate(() => ({ ...window.app.plugins.plugins.mathlive.settings }));

async function scanInEditorWindow(page) {
	await runCommand(page, "mathlive:open-modal");
	await modalAiAction(page, "Scan clipboard image");
}

// The challenge in the newest /connect link the plugin opened.
async function connectChallenge(page) {
	const connectUrls = async () => (await openedUrls(page)).filter((url) => url.startsWith(`${SITE}/connect?`));
	await expect.poll(async () => (await connectUrls()).length).toBeGreaterThan(0);
	const url = new URL((await connectUrls()).at(-1));
	expect(url.searchParams.get("device")).toBe("vault on Linux");
	return url.searchParams.get("state");
}

const guidedFirstScan = (page) => page.locator(".mathlive-guided-first-scan-modal");
// The window that asks to connect once the first trial scan worked.
const trialPrompt = (page) => page.locator(".mathlive-connect-modal", { has: page.locator(".modal-title", { hasText: "That worked." }) });

// Connects the way a proactive button does, and approves it on the stub website.
async function connectAndApprove(page, scanner, src) {
	await page.evaluate((src) => {
		void window.app.plugins.plugins.mathlive.account.connect(undefined, src);
		return true;
	}, src);
	scanner.account.approve(await connectChallenge(page));
}

test.describe("account", () => {
	test.beforeEach(async ({ page, scanner }) => {
		scanner.requests.length = 0;
		scanner.account.reset();
		await setSettings(page, {
			useLocalInference: false,
			apiKey: null,
			apiKeySource: null,
			cloudScannerUrl: CLOUD,
			websiteUrl: SITE,
		});
		await recordOpenedUrls(page);
		expect(await putImageOnClipboard(page)).toBe(true);
	});

	test("the first scan starts a free trial without an account", async ({ page, scanner }) => {
		await scanInEditorWindow(page);
		await expect(notices(page).filter({ hasText: "free trial: 3 credits, no account needed" })).toBeVisible();
		await expect(modalField(page)).toHaveJSProperty("value", SCANNED_LATEX);
		expect(await pluginSettings(page)).toMatchObject({ apiKey: "trial-key", apiKeySource: "trial" });
		expect(scanner.requests.filter((request) => request.url === "/predict/").map((request) => request.apiKey)).toEqual(["trial-key"]);
	});

	test("the first trial scan that works asks once to connect, after the formula is in", async ({ page, scanner }) => {
		await scanInEditorWindow(page);
		const prompt = trialPrompt(page);
		await expect(prompt.locator(".modal-title")).toHaveText("That worked.");
		await expect(prompt).toContainText("keep the trial credits you have left and get 10 more free credits. No card needed.");
		// The scan wasn't held back: its formula is already in the editor window.
		await expect(modalField(page)).toHaveJSProperty("value", SCANNED_LATEX);
		expect(await pluginSettings(page)).toMatchObject({ trialConnectPromptShown: true });
		// A window now, not the old notice.
		await expect(notices(page).filter({ hasText: "That worked." })).toHaveCount(0);

		await prompt.getByRole("button", { name: "Not now" }).click();
		await expect(prompt).toHaveCount(0);
		expect(await openedUrls(page)).toHaveLength(0);

		// The next scan works too, and isn't asked about again.
		const statusChecks = () => scanner.requests.filter((request) => request.url === "/access-status").length;
		const before = statusChecks();
		await modalField(page).evaluate((field) => (field.value = ""));
		await modalAiAction(page, "Scan clipboard image");
		await expect(modalField(page)).toHaveJSProperty("value", SCANNED_LATEX);
		expect(scanner.requests.filter((request) => request.url === "/predict/")).toHaveLength(2);
		await expect.poll(statusChecks).toBeGreaterThan(before);
		await page.waitForTimeout(500);
		await expect(trialPrompt(page)).toHaveCount(0);
	});

	test("connecting from the first-scan prompt keeps the trial and is labelled plugin_trial_first", async ({ page, scanner }) => {
		await scanInEditorWindow(page);
		const prompt = trialPrompt(page);
		await prompt.getByRole("button", { name: "Connect" }).click();
		const challenge = await connectChallenge(page);
		const connectUrl = new URL((await openedUrls(page)).at(-1));
		expect(connectUrl.searchParams.get("src")).toBe("plugin_trial_first");
		await expect(prompt).toContainText("Finish in your browser");

		scanner.account.approve(challenge);
		await expect(prompt).toHaveCount(0, { timeout: 15_000 });
		expect(scanner.account.claims).toEqual([{ src: "plugin_trial_first", trialKey: "trial-key" }]);
		expect(await pluginSettings(page)).toMatchObject({ apiKey: "device-key", apiKeySource: "device" });
	});

	test("someone who already saw the first-scan prompt isn't asked again", async ({ page, scanner }) => {
		await setSettings(page, { apiKey: "trial-key", apiKeySource: "trial", trialConnectPromptShown: true });
		await scanInEditorWindow(page);
		await expect(modalField(page)).toHaveJSProperty("value", SCANNED_LATEX);
		await expect.poll(() => scanner.requests.filter((request) => request.url === "/access-status").length).toBeGreaterThan(0);
		await page.waitForTimeout(500);
		await expect(trialPrompt(page)).toHaveCount(0);
	});

	test("when the trial is used up, connecting finishes the scan that was waiting", async ({ page, scanner }) => {
		await setSettings(page, { apiKey: "trial-used", apiKeySource: "trial" });
		await scanInEditorWindow(page);
		const dialog = page.locator(".mathlive-connect-modal");
		await expect(dialog.locator(".modal-title")).toHaveText("Your trial credits are used up");
		await dialog.getByRole("button", { name: "Connect" }).click();
		await expect(dialog).toContainText("Finish in your browser");

		// The user approves on the website; the plugin notices on its own within a few seconds.
		scanner.account.approve(await connectChallenge(page));
		await expect(dialog).toHaveCount(0, { timeout: 15_000 });
		await expect(notices(page).filter({ hasText: "MathLive is connected to ada@example.com." })).toBeVisible();
		expect(await pluginSettings(page)).toMatchObject({ apiKey: "device-key", apiKeySource: "device" });
		await expect(modalField(page)).toHaveJSProperty("value", SCANNED_LATEX);
		// The waiting scan was the next step, so no guided first-scan window interrupts it.
		await expect(guidedFirstScan(page)).toHaveCount(0);
		expect(await pluginSettings(page)).toMatchObject({ guidedFirstScanShown: false });
		// The trial key isn't needed anymore.
		await expect.poll(() => scanner.account.forgotten).toEqual(["trial-used"]);
	});

	test("coming back from the browser connects right away", async ({ page, scanner }) => {
		await page.evaluate(() => {
			void window.app.plugins.plugins.mathlive.account.connect();
			return true;
		});
		const challenge = await connectChallenge(page);
		scanner.account.approve(challenge);
		const started = Date.now();
		// What obsidian://mathlive-auth?state=… does.
		await page.evaluate((state) => window.app.plugins.plugins.mathlive.account.handleReturn({ action: "mathlive-auth", state }), challenge);
		expect(await pluginSettings(page)).toMatchObject({ apiKey: "device-key", apiKeySource: "device" });
		expect(Date.now() - started).toBeLessThan(1500);
		// Connecting with nothing waiting offers the first scan instead of only a notice.
		await expect(guidedFirstScan(page).locator(".modal-title")).toHaveText("Connected — 10 free credits");
		await guidedFirstScan(page).getByRole("button", { name: "Not now" }).click();
		await expect(guidedFirstScan(page)).toHaveCount(0);
	});

	test("a network with no trials left asks to connect and sends no scan", async ({ page, scanner }) => {
		scanner.account.trialAvailable = false;
		await scanInEditorWindow(page);
		const dialog = page.locator(".mathlive-connect-modal");
		await expect(dialog.locator(".modal-title")).toHaveText("Connect MathLive to scan");
		await dialog.getByRole("button", { name: "Not now" }).click();
		await expect(dialog).toHaveCount(0);
		expect(scanner.requests.filter((request) => request.url === "/predict/")).toHaveLength(0);
		expect(await pluginSettings(page)).toMatchObject({ apiKey: null });
	});

	test("a device disconnected on the website asks to connect again", async ({ page }) => {
		await setSettings(page, { apiKey: "unauthorized", apiKeySource: "device" });
		await scanInEditorWindow(page);
		await expect(page.locator(".mathlive-connect-modal .modal-title")).toHaveText("Connect MathLive again");
		expect(await pluginSettings(page)).toMatchObject({ apiKey: null, apiKeySource: null });
	});

	test("an account running low hears about it after a scan", async ({ page }) => {
		await page.evaluate(() => {
			window.app.plugins.plugins.mathlive.account.lowScansWarnedAt = 0;
			return true;
		});
		// The stub answers this key's status as an account with 2 scans left.
		await setSettings(page, { apiKey: "low-key", apiKeySource: "device" });
		await scanInEditorWindow(page);
		const notice = notices(page).filter({ hasText: "2 free credits left this month. Unlimited is $39 a year." });
		await expect(notice).toBeVisible();
		await notice.getByRole("button", { name: "Go unlimited" }).click();
		// The plans open in Obsidian, with a one-click checkout: no website sign-in on the way.
		const dialog = page.locator(".mathlive-upgrade-modal");
		await expect(dialog.locator(".modal-title")).toHaveText("Upgrade MathLive");
		await expect(dialog).not.toContainText("You've used all your free credits");
		await dialog.locator(".mathlive-upgrade-plan.is-featured").getByRole("button", { name: "Go unlimited" }).click();
		await expect.poll(() => openedUrls(page)).toContain("https://checkout.example/go?plan=annual&src=plugin_low");
		expect(await openedUrls(page)).not.toContain(`${SITE}/pricing?src=plugin_low`);
		await dialog.getByRole("button", { name: "Close" }).click();
		await expect(dialog).toHaveCount(0);
	});

	test("out of scans offers the plans, and buying one finishes the refused scan", async ({ page, scanner }) => {
		await setSettings(page, { apiKey: "out-key", apiKeySource: "device" });
		await scanInEditorWindow(page);
		const dialog = page.locator(".mathlive-upgrade-modal");
		await expect(dialog.locator(".modal-title")).toHaveText("You're out of free credits");
		await expect(dialog).toContainText("You're topped up to 5 again on");
		// Unlimited shows yearly first, with a switch to monthly, and Lifetime beside it.
		const unlimited = dialog.locator(".mathlive-upgrade-plan.is-featured");
		await expect(unlimited).toContainText("Unlimited");
		await expect(unlimited.getByRole("button", { name: "Yearly" })).toHaveAttribute("aria-pressed", "true");
		await expect(unlimited.locator(".mathlive-upgrade-plan-price")).toHaveText("$39/yr");
		await expect(unlimited).toContainText("$3.25 a month, billed yearly");
		await unlimited.getByRole("button", { name: "Monthly" }).click();
		await expect(unlimited.locator(".mathlive-upgrade-plan-price")).toHaveText("$6/mo");
		await unlimited.getByRole("button", { name: "Yearly" }).click();
		await expect(dialog.locator(".mathlive-upgrade-plan", { hasText: "Lifetime" })).toContainText("$69");

		await unlimited.getByRole("button", { name: "Go unlimited" }).click();
		await expect.poll(() => openedUrls(page)).toContain("https://checkout.example/go?plan=annual&src=plugin_out");
		const linkRequest = scanner.requests.find((request) => request.url === "/checkout-link");
		expect(linkRequest.apiKey).toBe("out-key");
		await expect(dialog).toContainText("Finish paying in your browser");
		expect(scanner.requests.filter((request) => request.url === "/predict/")).toHaveLength(1);

		// Paid in the browser: the window notices on its own, closes and runs the scan.
		scanner.account.paid = true;
		await expect(dialog).toHaveCount(0, { timeout: 15_000 });
		await expect(modalField(page)).toHaveJSProperty("value", SCANNED_LATEX);
		expect(scanner.requests.filter((request) => request.url === "/predict/")).toHaveLength(2);
	});

	test("out of scans can wait for next month", async ({ page, scanner }) => {
		await setSettings(page, { apiKey: "out-key", apiKeySource: "device" });
		await scanInEditorWindow(page);
		const dialog = page.locator(".mathlive-upgrade-modal");
		await dialog.getByRole("button", { name: /^Wait until / }).click();
		await expect(dialog).toHaveCount(0);
		expect(scanner.requests.filter((request) => request.url === "/checkout-link")).toHaveLength(0);
		expect(await openedUrls(page)).toHaveLength(0);
	});

	test("settings connect, show the account and disconnect", async ({ obsidian, page, scanner }) => {
		await page.evaluate(() => {
			window.app.setting.open();
			window.app.setting.openTabById("mathlive");
			return true;
		});
		// Settings open in a window of their own, or inside the main window.
		let settingsWindow;
		await expect
			.poll(async () => {
				for (const candidate of obsidian.context.pages()) {
					if ((await candidate.locator(".mathlive-account-setting").count()) > 0) {
						settingsWindow = candidate;
						return true;
					}
				}
				return false;
			})
			.toBe(true);
		const row = settingsWindow.locator(".mathlive-account-setting");
		await expect(row).toContainText("Your first scans need no account.");
		// Record what the settings window opens too.
		await settingsWindow.evaluate(() => {
			window.__e2eOriginalOpen ??= window.open;
			window.__e2eOpenedUrls = [];
			window.open = (url) => window.__e2eOpenedUrls.push(String(url));
			return true;
		});
		await row.getByRole("button", { name: "Connect" }).click();
		await expect(row).toContainText("Finish in your browser");
		await expect.poll(() => settingsWindow.evaluate(() => window.__e2eOpenedUrls.length)).toBe(1);
		const opened = new URL(await settingsWindow.evaluate(() => window.__e2eOpenedUrls[0]));
		scanner.account.approve(opened.searchParams.get("state"));

		await expect(row).toContainText("Connected as ada@example.com · 9 credits left.", { timeout: 15_000 });
		// Connecting from settings, before any scan, offers the guided first scan in the main window.
		await expect(guidedFirstScan(page).locator(".modal-title")).toHaveText("Connected — 10 free credits");
		await expect(guidedFirstScan(page).getByRole("button", { name: "Scan from screen" })).toBeVisible();
		await guidedFirstScan(page).getByRole("button", { name: "Not now" }).click();
		await expect(guidedFirstScan(page)).toHaveCount(0);
		expect(await pluginSettings(page)).toMatchObject({ guidedFirstScanShown: true });
		await row.getByRole("button", { name: "Disconnect" }).click();
		await expect(row.getByRole("button", { name: "Connect" })).toBeVisible();
		// The key is forgotten on the server in the background, after the row already shows Connect.
		await expect.poll(() => scanner.account.forgotten).toEqual(["device-key"]);
		expect(await pluginSettings(page)).toMatchObject({ apiKey: null, apiKeySource: null });
		const saved = JSON.parse(fs.readFileSync(path.join(obsidian.vault, ".obsidian", "plugins", "mathlive", "data.json"), "utf8"));
		expect(saved.apiKey).toBeNull();
	});

	test("connecting from the welcome window offers a sample scan, into a new note when none is open", async ({ page, scanner }) => {
		await setSettings(page, { welcomeShown: false });
		await page.evaluate(async () => {
			await window.app.plugins.disablePlugin("mathlive");
			await window.app.plugins.enablePlugin("mathlive");
			return true;
		});
		const welcome = page.locator(".mathlive-welcome-modal");
		await expect(welcome.locator(".modal-title")).toHaveText("Welcome to MathLive");
		await welcome.getByRole("button", { name: "Connect account" }).click();
		scanner.account.approve(await connectChallenge(page));

		const guided = guidedFirstScan(page);
		await expect(guided.locator(".modal-title")).toHaveText("Connected — 10 free credits", { timeout: 15_000 });
		await expect(guided).toContainText("it uses 1 credit, like any scan");
		// No note open: the sample makes one instead of dead-ending.
		await page.evaluate(() => {
			for (const leaf of window.app.workspace.getLeavesOfType("markdown")) {
				leaf.detach();
			}
			return true;
		});
		await guided.getByRole("button", { name: "Try a sample" }).click();

		await expect(notices(page).filter({ hasText: "Scanned formula added to the note" })).toBeVisible();
		await expect.poll(() => noteText(page)).toContain(SCANNED_LATEX);
		const scans = scanner.requests.filter((request) => request.url === "/predict/");
		expect(scans).toHaveLength(1);
		expect(scans[0]).toMatchObject({ apiKey: "device-key", hasPng: true });
		expect(scans[0].client.source).toBe("sample");
		expect(await pluginSettings(page)).toMatchObject({ guidedFirstScanShown: true });
		await page.evaluate(async () => {
			const file = window.app.vault.getAbstractFileByPath("MathLive first scan.md");
			if (file) {
				await window.app.vault.delete(file);
			}
			return true;
		});
	});

	test("the guided window's main button scans from the screen into the note", async ({ page, scanner }) => {
		await setSettings(page, { scanOtherApps: false });
		await connectAndApprove(page, scanner, "plugin_settings");
		const guided = guidedFirstScan(page);
		await expect(guided.locator(".modal-title")).toHaveText("Connected — 10 free credits", { timeout: 15_000 });
		await guided.getByRole("button", { name: "Scan from screen" }).click();

		await expect(page.locator(".mathlive-capture-overlay")).toBeVisible();
		await page.mouse.move(400, 200);
		await page.mouse.down();
		await page.mouse.move(500, 240, { steps: 3 });
		await page.mouse.move(600, 280, { steps: 3 });
		await expect(page.locator(".mathlive-capture-box")).toBeVisible();
		await page.mouse.up();

		await expect(notices(page).filter({ hasText: "Scanned formula added to the note" })).toBeVisible();
		await expect.poll(() => noteText(page)).toContain(SCANNED_LATEX);
		const scans = scanner.requests.filter((request) => request.url === "/predict/");
		expect(scans).toHaveLength(1);
		expect(scans[0].client.source).toBe("screen");
	});

	test("the guided first scan shows once, ever", async ({ page, scanner }) => {
		await connectAndApprove(page, scanner, "plugin_settings");
		await expect(guidedFirstScan(page)).toBeVisible({ timeout: 15_000 });
		await guidedFirstScan(page).getByRole("button", { name: "Not now" }).click();
		await expect(guidedFirstScan(page)).toHaveCount(0);

		await page.evaluate(async () => {
			await window.app.plugins.plugins.mathlive.account.disconnect();
			return true;
		});
		await recordOpenedUrls(page);
		await connectAndApprove(page, scanner, "plugin_settings");
		await expect(notices(page).filter({ hasText: "MathLive is connected to ada@example.com." })).toBeVisible();
		await expect(guidedFirstScan(page)).toHaveCount(0);
		expect(await pluginSettings(page)).toMatchObject({ apiKey: "device-key", guidedFirstScanShown: true });
	});

	test("connecting from a trial does not offer the guided first scan", async ({ page, scanner }) => {
		await setSettings(page, { apiKey: "trial-key", apiKeySource: "trial" });
		await connectAndApprove(page, scanner, "plugin_trial_first");
		await expect(notices(page).filter({ hasText: "MathLive is connected to ada@example.com." })).toBeVisible();
		await expect(guidedFirstScan(page)).toHaveCount(0);
		expect(await pluginSettings(page)).toMatchObject({ apiKey: "device-key", guidedFirstScanShown: false });
	});
});

test("a fresh install says welcome once and opens the editor from there", async ({ page }) => {
	await setSettings(page, { welcomeShown: false });
	await page.evaluate(async () => {
		await window.app.plugins.disablePlugin("mathlive");
		await window.app.plugins.enablePlugin("mathlive");
		return true;
	});
	const welcome = page.locator(".mathlive-welcome-modal");
	await expect(welcome.locator(".modal-title")).toHaveText("Welcome to MathLive");
	await expect(welcome).toContainText("Your first scans need no account.");
	await expect(welcome.getByRole("button", { name: "See everything" })).toBeVisible();
	await welcome.getByRole("button", { name: "Try the editor" }).click();
	await expect(page.locator(".mathlive-modal-title")).toHaveText("Edit math block");
	expect(await pluginSettings(page)).toMatchObject({ welcomeShown: true });
	await page.keyboard.press("Escape");
});
