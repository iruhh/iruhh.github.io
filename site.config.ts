import siteConfig from "./src/lib/config";

const config = siteConfig({
	title: "拾页札记",
	prologue: "An observation captures only a fragment of the whole,\nso draw conclusions with care and make the underlying assumptions explicit.",
	author: {
		name: "iruhh",
		link: "https://github.com/iruhh"
	},
	description: "信息源、阅读清单、技术笔记，以及值得留下的想法。",
	copyright: {
		type: "CC BY-NC-ND 4.0",
		year: "2026"
	},
	timezone: "Asia/Shanghai",
	i18n: {
		locales: ["zh-cn"],
		defaultLocale: "zh-cn"
	},
	pagination: {
		note: 10,
		jotting: 24
	},
	heatmap: {
		unit: "day",
		weeks: 20
	},
	feed: {
		section: ["note", "jotting"],
		limit: 20
	},
	latest: ["note", "jotting"]
});

export const monolocale = Number(config.i18n.locales.length) === 1;

export default config;
