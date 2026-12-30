import net from "node:net";
import { expect, test } from "@playwright/test";
import { startStubScanner } from "./stub-scanner.mjs";

function freePort() {
	return new Promise((resolve, reject) => {
		const server = net.createServer();
		server.on("error", reject);
		server.listen(0, "127.0.0.1", () => {
			const { port } = server.address();
			server.close(() => resolve(port));
		});
	});
}

test("a draw wait that times out does not answer a later event", async () => {
	const port = await freePort();
	const base = `http://127.0.0.1:${port}`;
	const headers = { "api-key": "device-key", "content-type": "application/json" };
	const scanner = await startStubScanner(port);
	try {
		const session = await (
			await fetch(`${base}/draw/sessions`, { method: "POST", headers, body: "{}" })
		).json();

		const waitResponse = await fetch(`${base}/draw/sessions/${session.id}/wait?after=0`, { headers });
		expect(waitResponse.status).toBe(200);
		expect(await waitResponse.json()).toMatchObject({ events: [], closed: false });

		const token = new URL(session.phoneUrl).hash.replace("#t=", "");
		const claim = await fetch(`${base}/draw/sessions/${session.id}/claim`, {
			method: "POST",
			headers,
			body: JSON.stringify({ token }),
			signal: AbortSignal.timeout(3000),
		});
		expect(claim.status).toBe(200);

		const later = await (
			await fetch(`${base}/draw/sessions/${session.id}/wait?after=0`, { headers })
		).json();
		expect(later.events.map((event) => event.type)).toEqual(["phone_connected"]);
	} finally {
		await scanner.close();
	}
});

test("a draw wait whose client goes away is forgotten before its timeout", async () => {
	const port = await freePort();
	const base = `http://127.0.0.1:${port}`;
	const headers = { "api-key": "device-key", "content-type": "application/json" };
	const scanner = await startStubScanner(port);
	try {
		const { id } = await (await fetch(`${base}/draw/sessions`, { method: "POST", headers, body: "{}" })).json();
		const session = scanner.draw.latest();
		const abort = new AbortController();
		const wait = fetch(`${base}/draw/sessions/${id}/wait?after=0`, { headers, signal: abort.signal }).catch((error) => error.name);
		await expect.poll(() => session.waiters.length).toBe(1);

		abort.abort();
		expect(await wait).toBe("AbortError");
		// Well before the 2 seconds after which the wait would answer by itself.
		await expect.poll(() => session.waiters.length, { timeout: 1000 }).toBe(0);
	} finally {
		await scanner.close();
	}
});
