// Set at build time (webpack.config.js): production, or staging for test builds.
declare const MATHLIVE_ORIGIN: string;

export interface PluginSettings {
	apiKey: string | null;
	// How the key got here: "device" by connecting, "trial" for the free trial, null when pasted.
	// The plugin only deletes its own device and trial keys from the server.
	apiKeySource: "device" | "trial" | null;
	useLocalInference: boolean;
	localInferenceUrl: string;
	enableInlineEditorMode: boolean;
	enableInlineMathWidgets: boolean;
	enableBlockMathWidgets: boolean;
	hideRenderedInlineMath: boolean;
	hideRenderedBlockMath: boolean;
	immediateInlineUpdate: boolean;
	arrowKeyNavigation: boolean;
	// Formulas stay drawn by Obsidian, and only the one with the cursor in it is editable (#27).
	editOnlyAtCursor: boolean;
	// Scans from the screen can box anything on it, other apps included, not just Obsidian.
	scanOtherApps: boolean;
	// Quick Latex style shorthands: its default set, the user's own list in its format, and whether
	// they also work in typed LaTeX ("auto": only when Quick Latex and Latex Suite are off).
	shorthandPreset: boolean;
	shorthands: string;
	shorthandsInSource: "auto" | "on" | "off";
	// The offer to import Quick Latex's shorthands shows once.
	quickLatexImportOffered: boolean;
	// The welcome window shows once, on a fresh install.
	welcomeShown: boolean;
	// The connect prompt after the first successful trial scan shows once, ever.
	trialConnectPromptShown: boolean;
	// The 1-trial-credit-left notice shows once, ever.
	trialLowNoticeShown: boolean;
	// The guided first-scan window after connecting shows once, ever.
	guidedFirstScanShown: boolean;
	// The tip pointing at help shows once, the first time someone edits a formula.
	helpTipShown: boolean;
	// The phone or tablet paired for Draw formula (phone-link.ts), until unpaired.
	drawPairing: { id: string; device: string | null } | null;
	// Not in the settings tab: where the cloud scanner and website are, so tests can point the
	// plugin at stand-ins.
	cloudScannerUrl: string;
	websiteUrl: string;
}

export const DEFAULT_SETTINGS: PluginSettings = {
	apiKey: null,
	apiKeySource: null,
	useLocalInference: false,
	localInferenceUrl: "http://localhost:8502",
	enableInlineEditorMode: true,
	enableInlineMathWidgets: true,
	enableBlockMathWidgets: true,
	hideRenderedInlineMath: true,
	hideRenderedBlockMath: true,
	immediateInlineUpdate: true,
	arrowKeyNavigation: true,
	editOnlyAtCursor: false,
	scanOtherApps: true,
	shorthandPreset: false,
	shorthands: "",
	shorthandsInSource: "auto",
	quickLatexImportOffered: false,
	welcomeShown: false,
	trialConnectPromptShown: false,
	trialLowNoticeShown: false,
	guidedFirstScanShown: false,
	helpTipShown: false,
	drawPairing: null,
	cloudScannerUrl: `${MATHLIVE_ORIGIN}/ocr`,
	websiteUrl: MATHLIVE_ORIGIN,
};
