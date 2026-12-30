import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as news } from "./news-B6zH07a7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news-CfTzcjjz.js
var import_jsx_runtime = require_jsx_runtime();
function News() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fade-up space-y-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display italic",
			children: "Latest News"
		}) }), news.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "eyebrow mb-8 border-b border-[var(--rule)] pb-2",
			children: group.year
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-7",
			children: group.items.map((item, i) => {
				const highlight = item.highlight ?? "";
				const index = highlight ? item.text.indexOf(highlight) : -1;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "group flex gap-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "meta w-16 shrink-0 pt-1",
						children: [
							group.year,
							".",
							item.date
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[15px] leading-normal text-foreground/90 transition-colors group-hover:text-foreground",
						children: index === -1 ? item.text : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							item.text.slice(0, index),
							item.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.href,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "font-semibold text-foreground hover:underline underline-offset-4",
								children: highlight
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-semibold text-foreground",
								children: highlight
							}),
							item.text.slice(index + highlight.length)
						] })
					})]
				}, i);
			})
		})] }, group.year))]
	});
}
//#endregion
export { News as component };
