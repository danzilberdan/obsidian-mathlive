// Obsidian's MathJax draws `\\` between the lines of a $$ formula, but MathLive only draws line
// breaks inside an environment, and shows a bare `\\` as an error. So a formula with such breaks
// opens in MathLive wrapped in \displaylines{…}, and is saved without the wrapper again, so the
// note keeps the LaTeX it had (#93).

const DISPLAYLINES = "\\displaylines";

// Calls `visit` with the offset of every `\\` that is not inside braces,
// an environment, or a comment.
function forEachTopLevelBreak(latex: string, visit: (offset: number) => void) {
	let braces = 0;
	let environments = 0;
	let comment = false;

	for (let index = 0; index < latex.length; index += 1) {
		const char = latex[index];

		if (comment) {
			if (char === "\n") {
				comment = false;
			}
			continue;
		}

		if (char === "\\") {
			const rest = latex.slice(index + 1, index + 7);
			if (rest.startsWith("begin")) {
				environments += 1;
			} else if (rest.startsWith("end")) {
				environments = Math.max(0, environments - 1);
			} else if (latex[index + 1] === "\\" && braces === 0 && environments === 0) {
				visit(index);
			}

			index += 1;
		} else if (char === "%") {
			comment = true;
		} else if (char === "{") {
			braces += 1;
		} else if (char === "}") {
			braces = Math.max(0, braces - 1);
		}
	}
}


export function hasTopLevelLineBreak(latex: string): boolean {
	let found = false;
	forEachTopLevelBreak(latex, () => {
		found = true;
	});
	return found;
}

// The LaTeX to show in MathLive for a $$ formula from the note.
export function toEditorLatex(latex: string): string {
	if (!hasTopLevelLineBreak(latex)) {
		return latex;
	}
	return `${DISPLAYLINES}{${latex.trim()}}`;
}

// The offset of the brace that closes the one at `open`, or -1.
function closingBrace(latex: string, open: number): number {
	let depth = 0;
	for (let index = open; index < latex.length; index += 1) {
		const char = latex[index];
		if (char === "\\") {
			index += 1;
		} else if (char === "{") {
			depth += 1;
		} else if (char === "}") {
			depth -= 1;
			if (depth === 0) {
				return index;
			}
		}
	}
	return -1;
}

// The LaTeX to save in the note for a $$ formula MathLive gives back. A formula that didn't use
// \displaylines in the note gets its lines back as plain `\\` breaks, one line each, and keeps
// the blank lines it had around it inside the $$.
export function toNoteLatex(value: string, original: string): string {
	let latex = value;
	const trimmed = value.trim();
	if (!original.includes(DISPLAYLINES) && /^\\displaylines\s*\{/.test(trimmed)) {
		const open = trimmed.indexOf("{", DISPLAYLINES.length);
		if (closingBrace(trimmed, open) === trimmed.length - 1) {
			const inner = trimmed.slice(open + 1, -1).trim();
			const breaks: number[] = [];
			forEachTopLevelBreak(inner, (offset) => breaks.push(offset));
			let lines = "";
			let start = 0;
			for (const offset of breaks) {
				lines += `${`${inner.slice(start, offset).trim()} \\\\`.trimStart()}\n`;
				start = offset + 2;
			}
			latex = lines + inner.slice(start).trim();
		}
	}

	const before = /^\s*/.exec(original)?.[0] ?? "";
	const after = /\s*$/.exec(original)?.[0] ?? "";
	if (latex.trim().length > 0 && (before.includes("\n") || after.includes("\n"))) {
		return before + latex.trim() + after;
	}
	return latex;
}
