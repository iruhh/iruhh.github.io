import fs from "node:fs";
import path from "node:path";

/**
 * Load font for the specified locale, downloading and caching it if necessary.
 * @param locale locale code
 * @returns ArrayBuffer of the font data
 */
export async function loadFont(_locale: string) {
	const filePath = path.resolve(process.cwd(), "node_modules", "katex", "dist", "fonts", "KaTeX_Main-Bold.ttf");
	return fs.promises.readFile(filePath).then(buffer => buffer.buffer);
}
