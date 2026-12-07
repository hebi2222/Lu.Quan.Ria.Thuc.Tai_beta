import { spawn } from "node:child_process";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./dist/", import.meta.url));
const args = process.argv.slice(2);
const port = Number(args.find((arg) => arg !== "--open") || 8765);
const contentTypes = {
	".html": "text/html; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".json": "application/json",
	".png": "image/png",
};

const server = createServer(async (request, response) => {
	const pathname = new URL(request.url, "http://127.0.0.1").pathname;
	const name = pathname === "/" ? "index.html" : pathname.slice(1);
	if (!/^[a-zA-Z0-9][a-zA-Z0-9.-]*$/.test(name)) {
		response.writeHead(404).end();
		return;
	}
	const path = join(root, name);
	try {
		const file = await stat(path);
		if (!file.isFile()) {
			response.writeHead(404).end();
			return;
		}
		response.writeHead(200, {
			"Content-Type": contentTypes[name.slice(name.lastIndexOf("."))] || "application/octet-stream",
			"Content-Length": file.size,
		});
		if (request.method === "HEAD") response.end();
		else createReadStream(path).on("error", () => response.destroy()).pipe(response);
	} catch {
		response.writeHead(404).end();
	}
});

server.listen(port, "127.0.0.1", () => {
	const url = "http://127.0.0.1:" + server.address().port + "/";
	console.log("Mo game tai " + url);
	if (args.includes("--open") && process.platform === "win32") {
		const browser = spawn("rundll32.exe", ["url.dll,FileProtocolHandler", url], {
			detached: true,
			stdio: "ignore",
			windowsHide: true,
		});
		browser.on("error", () => {});
		browser.unref();
	}
});
