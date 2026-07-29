import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as useScroll, r as motion, t as useTransform } from "../_libs/framer-motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Cf9qLLcN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var social_baug_logo_default = "/assets/social-baug-logo-DVpr6Ntp.png";
var links = [
	{
		label: "About",
		href: "#about"
	},
	{
		label: "Vision",
		href: "#vision"
	},
	{
		label: "Experiences",
		href: "#experiences"
	},
	{
		label: "Roadmap",
		href: "#roadmap"
	},
	{
		label: "Contact",
		href: "#contact"
	}
];
function Navbar() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	const { scrollYProgress } = useScroll();
	const progressHeight = useTransform(scrollYProgress, (v) => `${v * 100}%`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.header, {
		initial: false,
		animate: {
			backgroundColor: scrolled ? "rgba(15,45,34,0.92)" : "rgba(15,45,34,0)",
			backdropFilter: scrolled ? "blur(10px)" : "blur(0px)",
			borderBottomColor: scrolled ? "rgba(201,162,75,0.25)" : "rgba(201,162,75,0)"
		},
		transition: {
			duration: .4,
			ease: "easeOut"
		},
		className: "fixed top-0 left-0 right-0 z-50 border-b",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8 md:py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-3 group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: social_baug_logo_default,
						alt: "Social Baug",
						className: "h-10 w-10 rounded-full object-cover ring-1 ring-gold/40",
						width: 40,
						height: 40
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden sm:flex flex-col leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-gold-bright text-sm tracking-[0.3em]",
							children: "SOCIAL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-devanagari text-gold text-xs -mt-0.5",
							children: "बाग"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden md:flex items-center gap-8",
					children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: l.href,
						className: "relative text-sm text-ivory/80 hover:text-gold-bright transition-colors font-sans tracking-wide after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full",
						children: l.label
					}, l.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#contact",
					className: "hidden md:inline-flex items-center rounded-full border border-gold/60 px-4 py-2 text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-forest-deep transition-colors",
					children: "Enquire"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#contact",
					className: "md:hidden inline-flex items-center rounded-full border border-gold/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-gold",
					children: "Enquire"
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed left-0 top-0 h-full w-[3px] z-40 pointer-events-none hidden md:block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-full bg-gold/10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			style: { height: progressHeight },
			className: "absolute top-0 left-0 w-full bg-gradient-to-b from-gold-bright via-gold to-gold-dark shadow-[0_0_12px_rgba(232,201,122,0.6)]"
		})]
	})] });
}
var hero_banyan_default = "/assets/hero-banyan-TM3FiLbp.jpg";
function GoldDivider({ label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-center gap-4 my-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { scaleX: 0 },
				whileInView: { scaleX: 1 },
				viewport: {
					once: true,
					margin: "-80px"
				},
				transition: {
					duration: 1.1,
					ease: "easeOut"
				},
				className: "h-px w-24 md:w-40 origin-right bg-gradient-to-l from-gold to-transparent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-devanagari text-gold text-lg select-none",
				children: label ?? "❦"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { scaleX: 0 },
				whileInView: { scaleX: 1 },
				viewport: {
					once: true,
					margin: "-80px"
				},
				transition: {
					duration: 1.1,
					ease: "easeOut"
				},
				className: "h-px w-24 md:w-40 origin-left bg-gradient-to-r from-gold to-transparent"
			})
		]
	});
}
function Fireflies({ count = 18 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-0 overflow-hidden",
		children: Array.from({ length: count }).map((_, i) => {
			const left = i * 53 % 100;
			const top = i * 37 % 100;
			const dur = 6 + i % 5 * 1.4;
			const delay = i % 7 * .6;
			const size = 2 + i % 3;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				initial: {
					opacity: .1,
					y: 0
				},
				animate: {
					opacity: [
						.15,
						.9,
						.2
					],
					y: [
						-8,
						-34,
						-8
					],
					x: [
						0,
						10,
						-6,
						0
					]
				},
				transition: {
					duration: dur,
					repeat: Infinity,
					delay,
					ease: "easeInOut"
				},
				style: {
					left: `${left}%`,
					top: `${top}%`,
					width: size,
					height: size,
					boxShadow: "0 0 8px 2px rgba(232,201,122,0.7)"
				},
				className: "absolute block rounded-full bg-gold-bright"
			}, i);
		})
	});
}
function Hero() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"]
	});
	const y1 = useTransform(scrollYProgress, [0, 1], [0, 120]);
	const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
	const opacity = useTransform(scrollYProgress, [0, .8], [1, 0]);
	const title = "SOCIAL".split("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		ref,
		className: "relative min-h-[100svh] w-full overflow-hidden forest-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: { y: y1 },
				className: "absolute inset-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_banyan_default,
					alt: "Banyan tree wedding setup at dusk",
					className: "h-full w-full object-cover opacity-40",
					width: 1920,
					height: 1200
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/60 to-forest-deep" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: { y: y2 },
				className: "pointer-events-none absolute inset-0",
				"aria-hidden": true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-40 left-1/4 h-[120vh] w-[30vw] rotate-12 bg-gradient-to-b from-gold-bright/10 to-transparent blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-40 right-1/5 h-[120vh] w-[25vw] -rotate-6 bg-gradient-to-b from-gold-bright/8 to-transparent blur-3xl" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fireflies, { count: 22 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: { opacity },
				className: "relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 pt-24 pb-16 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
						src: social_baug_logo_default,
						alt: "Social Baug — golden banyan tree logo on forest green",
						width: 220,
						height: 220,
						initial: {
							opacity: 0,
							scale: .6,
							filter: "blur(12px)"
						},
						animate: {
							opacity: 1,
							scale: 1,
							filter: "blur(0px)"
						},
						transition: {
							duration: 1.6,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "h-40 w-40 md:h-56 md:w-56 rounded-full object-cover ring-1 ring-gold/40 shadow-[0_0_60px_rgba(232,201,122,0.25)]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 flex items-baseline gap-3 md:gap-5",
						children: title.map((ch, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							initial: {
								y: 40,
								opacity: 0
							},
							animate: {
								y: 0,
								opacity: 1
							},
							transition: {
								delay: .9 + i * .08,
								duration: .9,
								ease: "easeOut"
							},
							className: "font-display text-gold-gradient text-5xl md:text-7xl tracking-[0.25em] md:tracking-[0.35em]",
							children: ch
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-center gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								initial: { scaleX: 0 },
								animate: { scaleX: 1 },
								transition: {
									delay: 1.7,
									duration: .9
								},
								className: "block h-px w-16 md:w-24 origin-right bg-gold"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								initial: {
									opacity: 0,
									y: 12
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									delay: 1.9,
									duration: .8
								},
								className: "font-devanagari text-gold-bright text-3xl md:text-5xl",
								children: "बाग"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								initial: { scaleX: 0 },
								animate: { scaleX: 1 },
								transition: {
									delay: 1.7,
									duration: .9
								},
								className: "block h-px w-16 md:w-24 origin-left bg-gold"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: {
							opacity: 0,
							y: 12
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: 2.2,
							duration: 1
						},
						className: "mt-8 max-w-xl font-serif italic text-lg md:text-2xl text-ivory/85",
						children: "Where nature becomes the setting."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: 2.5,
							duration: .9
						},
						className: "mt-10 flex flex-col sm:flex-row items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#about",
							className: "group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm uppercase tracking-[0.22em] text-forest-deep font-medium shadow-[0_10px_30px_-10px_rgba(201,162,75,0.6)] hover:bg-gold-bright transition-all hover:-translate-y-0.5",
							children: ["Discover Social Baug", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "transition-transform group-hover:translate-x-1",
								children: "→"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							className: "inline-flex items-center rounded-full border border-gold/60 px-7 py-3 text-sm uppercase tracking-[0.22em] text-gold-bright hover:bg-gold/10 transition-colors",
							children: "Enquire Now"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: {
					delay: 3,
					duration: 1
				},
				className: "absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gold/80",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] uppercase tracking-[0.4em]",
					children: "Scroll"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					animate: { y: [
						0,
						8,
						0
					] },
					transition: {
						repeat: Infinity,
						duration: 1.8,
						ease: "easeInOut"
					},
					className: "block h-8 w-px bg-gradient-to-b from-gold to-transparent"
				})]
			})
		]
	});
}
var paragraphs = [
	"Social Baug is an experiential event space created to bring people closer to nature, culture and meaningful celebration.",
	"Designed as more than just a venue, it is a living, breathing space where every gathering feels immersive — surrounded by greenery, shaped by thoughtful design, and offered as a refreshing alternative to conventional banquet halls and party plots.",
	"From weddings and intimate celebrations to concerts, cultural showcases and curated experiences, Social Baug is a versatile canvas that transforms with every occasion."
];
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "relative bg-ivory paper-texture py-24 md:py-36",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: {
						opacity: 0,
						y: 14
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-100px"
					},
					transition: { duration: .8 },
					className: "text-center text-xs uppercase tracking-[0.4em] text-gold-dark",
					children: "About Social Baug"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h2, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-100px"
					},
					transition: {
						duration: .9,
						delay: .1
					},
					className: "mt-4 text-center font-display text-4xl md:text-6xl text-forest-deep leading-[1.05]",
					children: [
						"Where nature ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "font-serif italic text-gold-dark",
							children: "becomes"
						}),
						" the setting."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldDivider, { label: "॥" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-2xl space-y-6",
					children: paragraphs.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: {
							opacity: 0,
							y: 14
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-80px"
						},
						transition: {
							duration: .8,
							delay: i * .15
						},
						className: "text-lg md:text-xl text-forest-deep/80 leading-relaxed font-sans",
						children: p
					}, i))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.blockquote, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: { duration: 1 },
					className: "relative mt-20 mx-auto max-w-3xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -top-8 left-1/2 -translate-x-1/2 text-6xl text-gold/40 font-display",
							children: "“"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif italic text-2xl md:text-3xl text-forest-deep leading-snug",
							children: "The most memorable celebrations are not created by decoration alone — they are created through atmosphere, emotion, food, music, nature and the people who come together."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex items-center justify-center gap-3 text-gold-dark",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gold-dark/60" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs tracking-[0.3em] uppercase",
									children: "Our belief"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gold-dark/60" })
							]
						})
					]
				})
			]
		})
	});
}
var pillars = [
	{
		title: "Intimate Weddings",
		desc: "Ceremonies that feel personal, held under a canopy of greenery and warm light.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 48 48",
			className: "h-8 w-8",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M24 6c-4 8-14 10-14 20a14 14 0 0028 0c0-10-10-12-14-20z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M24 26v14M18 34h12" })]
		})
	},
	{
		title: "Soulful Concerts",
		desc: "Small-format music experiences where every note is close, honest and heard.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 48 48",
			className: "h-8 w-8",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "18",
					cy: "34",
					r: "4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "34",
					cy: "30",
					r: "4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 34V12l16-4v22" })
			]
		})
	},
	{
		title: "Rooted Cultural Events",
		desc: "Traditions, stories and craft — reframed with modern care and calm attention.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			viewBox: "0 0 48 48",
			className: "h-8 w-8",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M24 6l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" })
		})
	}
];
function Vision() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "vision",
		className: "relative overflow-hidden forest-bg py-24 md:py-36 text-ivory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fireflies, { count: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: { opacity: 0 },
					whileInView: { opacity: 1 },
					viewport: { once: true },
					transition: { duration: .7 },
					className: "text-center text-xs uppercase tracking-[0.4em] text-gold",
					children: "Our Vision"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h2, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: { duration: .9 },
					className: "mt-4 text-center font-display text-4xl md:text-6xl leading-[1.05] text-ivory",
					children: [
						"Celebrations that feel ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "italic text-gold-bright",
							children: "rooted"
						}),
						",",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "hidden md:block" }),
						" personal and unforgettable."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldDivider, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: {
						opacity: 0,
						y: 14
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: { duration: .9 },
					className: "mx-auto max-w-2xl text-center text-lg text-ivory/75 leading-relaxed",
					children: "Social Baug brings the openness of nature together with the comfort, detailing and hospitality of a thoughtfully managed destination — a setting that complements the environment rather than overpowering it. Step away from the noise of the city and into something calm, authentic and full of character."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 grid gap-6 md:grid-cols-3",
					children: pillars.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
						initial: {
							opacity: 0,
							y: 30
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-60px"
						},
						transition: {
							duration: .8,
							delay: i * .15
						},
						whileHover: { y: -6 },
						className: "group relative rounded-2xl border border-gold/20 bg-forest-deep/60 backdrop-blur-sm p-8 overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-b from-gold/10 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative text-gold-bright",
								children: p.icon
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "relative mt-6 font-display text-2xl text-ivory",
								children: p.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "relative mt-3 text-ivory/70 leading-relaxed",
								children: p.desc
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative mt-6 h-px w-0 bg-gold group-hover:w-full transition-all duration-700" })
						]
					}, p.title))
				})
			]
		})]
	});
}
var items = [
	{
		img: "/assets/exp-wedding-BoST7Il_.jpg",
		tag: "01",
		title: "Weddings & Private Celebrations",
		desc: "Ceremonies and receptions designed around the story of two people."
	},
	{
		img: "/assets/exp-concert-D0h1ktBi.jpg",
		tag: "02",
		title: "Live Music & Intimate Concerts",
		desc: "Acoustic sets and small-format shows under open skies."
	},
	{
		img: "/assets/exp-cultural-BCX4RBOj.jpg",
		tag: "03",
		title: "Cultural & Experiential Shows",
		desc: "Classical, contemporary and folk performances staged with intent."
	},
	{
		img: "/assets/exp-festive-B3qqHSR7.jpg",
		tag: "04",
		title: "Festive & Community Gatherings",
		desc: "Seasonal celebrations that bring people together around tradition."
	},
	{
		img: "/assets/exp-corporate-DYUJha3E.jpg",
		tag: "05",
		title: "Corporate & Brand Showcases",
		desc: "Considered experiences for launches, retreats and premieres."
	},
	{
		img: "/assets/exp-dining-ezdLvtQd.jpg",
		tag: "06",
		title: "Food-led Events & Curated Dining",
		desc: "Chef tables, tasting menus and long-table dinners in the garden."
	},
	{
		img: "/assets/exp-private-BtNPYfci.jpg",
		tag: "07",
		title: "Private, Invitation-only Parties",
		desc: "Discreet celebrations for those who prefer the quieter details."
	}
];
function Experiences() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "experiences",
		className: "relative bg-ivory py-24 md:py-36",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-[0.4em] text-gold-dark",
						children: "What We Host"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-4 font-display text-4xl md:text-6xl text-forest-deep leading-[1.05]",
						children: [
							"More than an ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "italic text-gold-dark",
								children: "event venue"
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldDivider, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto max-w-2xl text-forest-deep/75 text-lg leading-relaxed",
						children: "Rather than a fixed format, each event at Social Baug is designed around its purpose, audience and story."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
					initial: {
						opacity: 0,
						y: 30
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-60px"
					},
					transition: {
						duration: .8,
						delay: i % 3 * .1
					},
					whileHover: { y: -8 },
					className: "group relative overflow-hidden rounded-2xl bg-forest-deep shadow-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[4/5] overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.img,
								alt: item.title,
								loading: "lazy",
								width: 1200,
								height: 900,
								className: "h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-gold/20 to-transparent" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-x-0 bottom-0 p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 text-gold text-xs tracking-[0.3em]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.tag }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gold/60" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-display text-2xl text-ivory leading-tight",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-ivory/70 text-sm leading-relaxed max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500",
								children: item.desc
							})
						]
					})]
				}, item.title))
			})]
		})
	});
}
var steps = [
	{
		year: "Phase I",
		title: "The Garden Takes Root",
		desc: "Social Baug opens its doors as an experiential venue in Ahmedabad — weddings, concerts and private celebrations shaped by nature."
	},
	{
		year: "Phase II",
		title: "Signature Event Properties",
		desc: "Curated originals across music, food and culture — intimate concerts, seasonal gatherings, dining series and artistic showcases created for Social Baug."
	},
	{
		year: "Phase III",
		title: "Creative Collaborations",
		desc: "Working with artists, chefs, designers, musicians and performers to bring original concepts to the city."
	},
	{
		year: "Phase IV",
		title: "A Cultural Destination",
		desc: "Social Baug grows into a recognised cultural and social destination — a place people return to for experiences, not just events."
	}
];
function Roadmap() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const lineH = useTransform(scrollYProgress, [.1, .9], ["0%", "100%"]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "roadmap",
		className: "relative overflow-hidden forest-bg py-24 md:py-36 text-ivory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fireflies, { count: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-[0.4em] text-gold",
						children: "The Long View"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-4 font-display text-4xl md:text-6xl leading-[1.05]",
						children: [
							"Our plans for ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "italic text-gold-bright",
								children: "Social Baug"
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldDivider, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto max-w-2xl text-ivory/75 text-lg leading-relaxed",
						children: "The beginning of a larger vision — a destination that continues to evolve with new experiences, formats and creative collaborations."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref,
				className: "relative mt-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gold/15" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						style: { height: lineH },
						className: "absolute left-4 md:left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-gold-bright via-gold to-gold-dark shadow-[0_0_12px_rgba(232,201,122,0.5)]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-16",
						children: steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 40
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: true,
								margin: "-100px"
							},
							transition: { duration: .8 },
							className: `relative grid md:grid-cols-2 gap-6 md:gap-16 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `pl-12 md:pl-0 ${i % 2 ? "md:text-left md:pl-16" : "md:text-right md:pr-16"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-gold text-xs tracking-[0.35em] uppercase",
											children: s.year
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-display text-2xl md:text-3xl text-ivory",
											children: s.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-ivory/70 leading-relaxed",
											children: s.desc
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:block" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									initial: { scale: 0 },
									whileInView: { scale: 1 },
									viewport: {
										once: true,
										margin: "-100px"
									},
									transition: {
										duration: .5,
										delay: .2
									},
									className: "absolute left-4 md:left-1/2 top-2 -translate-x-1/2 h-4 w-4 rounded-full bg-gold shadow-[0_0_18px_4px_rgba(232,201,122,0.5)] ring-4 ring-forest-deep"
								})
							]
						}, s.year))
					})
				]
			})]
		})]
	});
}
var closing_banyan_default = "/assets/closing-banyan-D3aDxrxV.jpg";
function Closing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative min-h-[80vh] overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: closing_banyan_default,
				alt: "Lantern-lit banyan tree at dusk",
				loading: "lazy",
				width: 1920,
				height: 1088,
				className: "absolute inset-0 h-full w-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/50 to-forest-deep/85" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-tr from-gold/10 via-transparent to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto flex min-h-[80vh] max-w-4xl flex-col items-center justify-center px-6 py-32 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: { opacity: 0 },
						whileInView: { opacity: 1 },
						viewport: { once: true },
						transition: { duration: .9 },
						className: "text-xs uppercase tracking-[0.4em] text-gold-bright",
						children: "A New Kind of Celebration"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h2, {
						initial: {
							opacity: 0,
							y: 24
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-80px"
						},
						transition: { duration: 1.1 },
						className: "mt-6 font-display text-3xl md:text-6xl text-ivory leading-[1.1]",
						children: [
							"A space where",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "italic text-gold-bright",
								children: "nature sets the mood"
							}),
							", creativity shapes the experience, and every celebration finds its own identity."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.a, {
						href: "#contact",
						initial: {
							opacity: 0,
							y: 16
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: { once: true },
						transition: {
							duration: .9,
							delay: .3
						},
						className: "mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 text-sm uppercase tracking-[0.22em] text-forest-deep font-medium hover:bg-gold-bright transition-colors",
						children: "Begin the Conversation →"
					})
				]
			})
		]
	});
}
var eventTypes = [
	"Wedding",
	"Concert",
	"Corporate",
	"Private Party",
	"Cultural Event",
	"Other"
];
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "group block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-xs uppercase tracking-[0.3em] text-gold/80 mb-2",
			children: label
		}), children]
	});
}
function Contact() {
	const [sent, setSent] = (0, import_react.useState)(false);
	const inputCls = "w-full bg-transparent border-0 border-b border-gold/30 text-ivory placeholder-ivory/40 focus:border-gold-bright focus:outline-none py-2 transition-colors";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "contact",
		className: "relative overflow-hidden forest-bg py-24 md:py-32 text-ivory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fireflies, { count: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-16 md:grid-cols-2 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-[0.4em] text-gold",
						children: "Enquire"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-4 font-display text-4xl md:text-5xl leading-[1.05]",
						children: [
							"Bringing people, nature and",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "italic text-gold-bright",
								children: "celebration"
							}),
							" together."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldDivider, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-ivory/75 leading-relaxed max-w-md",
						children: "Tell us about your celebration. We craft each occasion around its purpose and its people — share a few details and we'll be in touch."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 space-y-4 text-sm text-ivory/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-gold text-xs uppercase tracking-[0.3em] mb-1",
								children: "Location"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ahmedabad, Gujarat, India" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-gold text-xs uppercase tracking-[0.3em] mb-1",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "mailto:hello@socialbaug.in",
								className: "hover:text-gold-bright transition-colors",
								children: "hello@socialbaug.in"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-gold text-xs uppercase tracking-[0.3em] mb-1",
								children: "Follow"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://instagram.com",
								className: "inline-flex items-center gap-2 hover:text-gold-bright transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									className: "h-5 w-5",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
											x: "3",
											y: "3",
											width: "18",
											height: "18",
											rx: "5"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "12",
											cy: "12",
											r: "4"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "17.5",
											cy: "6.5",
											r: "1",
											fill: "currentColor"
										})
									]
								}), "@socialbaug"]
							})] })
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.form, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-100px"
					},
					transition: { duration: .8 },
					onSubmit: (e) => {
						e.preventDefault();
						setSent(true);
					},
					className: "relative rounded-2xl border border-gold/20 bg-forest-deep/50 backdrop-blur-sm p-8 md:p-10 space-y-6",
					children: sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center py-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto h-14 w-14 rounded-full border border-gold/40 flex items-center justify-center text-gold-bright text-2xl",
								children: "✓"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-6 font-display text-2xl text-ivory",
								children: "Thank you."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-ivory/70",
								children: "Your note has reached us. We'll respond within one working day."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Name",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									className: inputCls,
									placeholder: "Your full name"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phone",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									type: "tel",
									className: inputCls,
									placeholder: "+91"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Event Type",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									required: true,
									className: `${inputCls} appearance-none cursor-pointer`,
									defaultValue: "",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										disabled: true,
										className: "bg-forest-deep",
										children: "Select"
									}), eventTypes.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: t,
										className: "bg-forest-deep",
										children: t
									}, t))]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Preferred Date",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									className: `${inputCls} [color-scheme:dark]`
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Message",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 4,
								className: "w-full bg-transparent border-0 border-b border-gold/30 text-ivory placeholder-ivory/40 focus:border-gold-bright focus:outline-none py-2 transition-colors resize-none",
								placeholder: "Tell us about your celebration…"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "w-full rounded-full bg-gold py-3 text-sm uppercase tracking-[0.25em] text-forest-deep font-medium hover:bg-gold-bright transition-colors",
							children: "Send Enquiry"
						})
					] })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "mt-24 pt-10 border-t border-gold/15 flex flex-col md:flex-row items-center justify-between gap-6 text-ivory/60 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: social_baug_logo_default,
						alt: "",
						className: "h-9 w-9 rounded-full ring-1 ring-gold/30",
						width: 36,
						height: 36
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-gold-bright tracking-[0.3em]",
						children: ["SOCIAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-devanagari",
							children: "बाग"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs",
						children: "Where nature becomes the setting."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Social Baug. All rights reserved."
					]
				})]
			})]
		})]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative bg-ivory text-forest-deep",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vision, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experiences, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Roadmap, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Closing, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {})
		]
	});
}
//#endregion
export { Index as component };
