import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as allNews } from "./news-BbpWJsyl.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CZeMZcjH.js
var import_jsx_runtime = require_jsx_runtime();
var focus = [
	{
		k: "Robustness",
		v: "Handle noisy, imperfect data, and bias — training that stays reliable when the data is not."
	},
	{
		k: "Steerability",
		v: "Adapt to feedback and evolving context at inference time, without retraining."
	},
	{
		k: "Agency",
		v: "Reason and act on complex, real-world tasks as a collaborative partner."
	}
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fade-up mx-auto w-full max-w-2xl space-y-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display mb-8 max-w-xl text-2xl font-light italic leading-snug tracking-tight text-foreground",
				children: "Reliable and Adaptive AI for Biomedicine"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6 text-[17px] leading-relaxed text-foreground/90",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"I am a Senior Research Scientist at ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://about.google/",
							className: "link-quiet",
							children: "Google"
						}),
						", working on foundational AI for healthcare.  I am also an incoming tenure-track Assistant Professor at ",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://www.jhu.edu/",
							className: "link-quiet",
							children: "Johns Hopkins University"
						}),
						". Previously, I was a Postdoctoral Researcher at",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://stanford.edu",
							className: "link-quiet",
							children: "Stanford University"
						}),
						", working with Prof. James Zou and Prof. Lei Xing. I earned my PhD in Data Science from New York University, where I was fortunate to work with Prof. Carlos Fernandez-Granda, Narges Razavian, and Kyunghyun Cho."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "My research focuses on building reliable and auditable AI systems that can reason, adapt, and act in complex real-world environments. I develop methods for robust learning, controllable inference, and agentic AI, with a particular emphasis on scientific discovery and biomedicine. My long-term goal is to build AI that accelerate scientific discovery, deepen our understanding of diseases, and guide the development of new treatments, particularly in the areas of metabolism, aging, and neurodegenerative diseases." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Outside of academia, I play tennis and am a certified scuba diver and surfer. Some of that lives on the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/gallery",
							className: "link-quiet",
							children: "Elsewhere"
						}),
						" page."
					] })
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex items-baseline justify-between border-b border-[var(--rule)] pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "section-heading",
					children: "News Highlights"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/news",
					className: "meta link-quiet",
					children: "View all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-7",
				children: allNews.filter((item) => item.featured).slice(0, 6).map((item) => {
					const highlight = item.highlight ?? "";
					const index = highlight ? item.text.indexOf(highlight) : -1;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "group flex gap-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "meta w-16 shrink-0 pt-1",
							children: [
								item.year,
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
					}, `${item.year}-${item.date}-${item.text}`);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "section-heading mb-8 border-b border-[var(--rule)] pb-2",
				children: "From Autopilot to Copilot"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-10",
				children: focus.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group cursor-default",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "mb-2 font-display text-xl font-medium transition-colors group-hover:text-primary",
						children: f.k
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[15px] leading-relaxed text-foreground/90",
						children: f.v
					})]
				}, f.k))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "border border-[var(--rule)] bg-card p-10 text-center shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl italic",
						children: "Interested in collaboration?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-foreground/90",
						children: "We are actively seeking students and collaborators with a background in machine learning, large foundation models, AI agents, or AI for medicine."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "mailto:shengl@stanford.edu",
						className: "mt-8 inline-block bg-primary px-8 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary-foreground transition-colors duration-300 hover:bg-foreground",
						children: "Send an Inquiry"
					})
				]
			})
		]
	});
}
//#endregion
export { Home as component };
