import { App, Modal, Setting } from "obsidian";
import { CAN_SCAN_SCREEN } from "./mathlive-shared";

// Shown once, right after someone connects an account before ever scanning: the next step is a
// scan, not a toast. People who connected from a trial have already scanned, and people whose
// scan was waiting for the account go straight back to it, so neither sees this (main.ts decides).
export class GuidedFirstScanModal extends Modal {
	constructor(
		app: App,
		private readonly scan: () => void,
		private readonly trySample: () => void
	) {
		super(app);
	}

	onOpen() {
		this.modalEl.addClass("mathlive-guided-first-scan-modal");
		this.setTitle("Connected — 10 free credits");
		const { contentEl } = this;
		contentEl.empty();

		contentEl.createEl("p", {
			text: CAN_SCAN_SCREEN
				? "Scan your first formula: drag a box around a formula anywhere on your screen, and it lands in your note as editable LaTeX. Each scan uses one credit."
				: "Scan your first formula: take a photo of a formula on paper or a whiteboard, and it lands in your note as editable LaTeX. Each scan uses one credit.",
		});
		contentEl.createEl("p", {
			cls: "mathlive-guided-first-scan-detail",
			text: "No formula handy? Try a sample instead — it uses 1 credit, like any scan.",
		});

		new Setting(contentEl)
			.addButton((button) => button.setButtonText("Not now").onClick(() => this.close()))
			.addButton((button) =>
				button.setButtonText("Try a sample").onClick(() => {
					this.close();
					this.trySample();
				})
			)
			.addButton((button) =>
				button
					.setButtonText(CAN_SCAN_SCREEN ? "Scan from screen" : "Scan a photo")
					.setCta()
					.onClick(() => {
						this.close();
						this.scan();
					})
			);
	}

	onClose() {
		this.contentEl.empty();
	}
}

// The sample formula, drawn rather than shipped as a picture file: the quadratic formula, big
// and plain, the way it looks in a textbook. Scanning it is a real scan and uses one credit.
export async function sampleFormulaImage(): Promise<Blob | null> {
	const canvas = createEl("canvas");
	canvas.width = 1200;
	canvas.height = 420;
	const context = canvas.getContext("2d");
	if (!context) {
		return null;
	}
	context.fillStyle = "#ffffff";
	context.fillRect(0, 0, canvas.width, canvas.height);
	context.fillStyle = "#000000";
	context.textAlign = "center";
	context.textBaseline = "middle";
	const font = (size: number) => `italic ${size}px Georgia, "Times New Roman", serif`;
	context.font = font(110);
	context.fillText("x =", 170, 210);
	context.fillText("-b ± √(b² - 4ac)", 680, 130);
	context.fillText("2a", 680, 300);
	// The fraction bar between the two.
	context.fillRect(380, 206, 600, 6);
	return await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
}
