import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { Link, Links, Meta, NavLink, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, useNavigate } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
import { createContext, useContext, useMemo, useState } from "react";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/@react-router/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	return new Promise((resolve, reject) => {
		let shellRendered = false;
		let userAgent = request.headers.get("user-agent");
		let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
		let timeoutId = setTimeout(() => abort(), 6e3);
		const { pipe, abort } = renderToPipeableStream(/* @__PURE__ */ jsx(ServerRouter, {
			context: routerContext,
			url: request.url
		}), {
			[readyOption]() {
				shellRendered = true;
				const body = new PassThrough({ final(callback) {
					clearTimeout(timeoutId);
					timeoutId = void 0;
					callback();
				} });
				const stream = createReadableStreamFromReadable(body);
				responseHeaders.set("Content-Type", "text/html");
				pipe(body);
				resolve(new Response(stream, {
					headers: responseHeaders,
					status: responseStatusCode
				}));
			},
			onShellError(error) {
				reject(error);
			},
			onError(error) {
				responseStatusCode = 500;
				if (shellRendered) console.error(error);
			}
		});
	});
}
//#endregion
//#region app/components/header.tsx
function Header() {
	return /* @__PURE__ */ jsx("header", {
		className: "bg-slate-900 text-white shadow-lg sticky top-0 z-50 border-b border-blue-500/50",
		children: /* @__PURE__ */ jsxs("nav", {
			className: "max-w-6xl mx-auto px-4 py-4 flex justify-between items-center",
			children: [/* @__PURE__ */ jsxs(Link, {
				to: "/",
				className: "text-2xl font-bold tracking-wide flex items-center gap-2",
				children: [/* @__PURE__ */ jsx("span", { className: "text-3xl" }), /* @__PURE__ */ jsx("span", {
					className: "text-sky-400",
					children: "Erarta"
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex gap-8 text-md font-medium",
				children: [
					/* @__PURE__ */ jsx(NavLink, {
						to: "/",
						className: ({ isActive }) => isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors",
						children: "Главная"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/menu",
						className: ({ isActive }) => isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors",
						children: "Меню"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/cart",
						className: ({ isActive }) => isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors",
						children: "Корзина"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/about",
						className: ({ isActive }) => isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors",
						children: "О нас"
					})
				]
			})]
		})
	});
}
//#endregion
//#region app/data/restaurant.ts
var restaurantInfo = {
	name: "Erarta",
	address: "г. Новосибирск, ул. Пушкина, 10",
	phone: "+7 (383) 123-45-67",
	workHours: "Ежедневно с 11:00 до 23:00"
};
//#endregion
//#region app/components/footer.tsx
function Footer() {
	return /* @__PURE__ */ jsx("footer", {
		className: "bg-slate-950 text-slate-400 py-8 mt-16 border-t border-blue-900/50",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4 text-center",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "text-lg font-bold text-sky-400 mb-2",
					children: "Гёдзе"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm",
					children: restaurantInfo.address
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm mt-1",
					children: restaurantInfo.phone
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm mt-1",
					children: restaurantInfo.workHours
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-xs text-slate-600 mt-4",
					children: "© 2026 Erarta — сладкий рай"
				})
			]
		})
	});
}
//#endregion
//#region app/hooks/usecart.tsx
var CartContext = createContext(null);
function CartProvider({ children }) {
	const [items, setItems] = useState([]);
	const totalAmount = useMemo(() => items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0), [items]);
	const totalCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
	const addItem = (menuItem) => {
		setItems((prev) => {
			if (prev.find((item) => item.menuItem.id === menuItem.id)) return prev.map((item) => item.menuItem.id === menuItem.id ? {
				...item,
				quantity: item.quantity + 1
			} : item);
			return [...prev, {
				menuItem,
				quantity: 1
			}];
		});
	};
	const updateQuantity = (id, newQty) => {
		setItems((prev) => prev.map((item) => item.menuItem.id === id ? {
			...item,
			quantity: newQty
		} : item).filter((item) => item.quantity > 0));
	};
	const removeItem = (id) => {
		setItems((prev) => prev.filter((item) => item.menuItem.id !== id));
	};
	const clearCart = () => {
		setItems([]);
	};
	return /* @__PURE__ */ jsx(CartContext.Provider, {
		value: {
			items,
			totalAmount,
			totalCount,
			addItem,
			updateQuantity,
			removeItem,
			clearCart
		},
		children
	});
}
function useCart() {
	const context = useContext(CartContext);
	if (!context) throw new Error("useCart must be used within a CartProvider");
	return context;
}
//#endregion
//#region app/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({ default: () => root_default });
var root_default = UNSAFE_withComponentProps(function RootLayout() {
	return /* @__PURE__ */ jsxs("html", {
		lang: "ru",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			/* @__PURE__ */ jsx(CartProvider, { children: /* @__PURE__ */ jsxs("div", {
				className: "min-h-screen flex flex-col",
				children: [
					/* @__PURE__ */ jsx(Header, {}),
					/* @__PURE__ */ jsx("main", {
						className: "flex-grow max-w-6xl mx-auto px-4 py-8 w-full",
						children: /* @__PURE__ */ jsx(Outlet, {})
					}),
					/* @__PURE__ */ jsx(Footer, {})
				]
			}) }),
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
});
//#endregion
//#region app/routes/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({
	default: () => home_default,
	meta: () => meta$4
});
function meta$4() {
	return [{ title: "Erarta" }];
}
var home_default = UNSAFE_withComponentProps(function HomePage() {
	return /* @__PURE__ */ jsxs("div", {
		className: "text-center space-y-8",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-5xl font-bold text-slate-100 mt-12",
				children: restaurantInfo.name
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-xl text-slate-300 max-w-2xl mx-auto",
				children: "Аутентичная азиатская кухня в центре города"
			}),
			/* @__PURE__ */ jsx(Link, {
				to: "/menu",
				className: "inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg hover:bg-blue-700 transition-colors",
				children: "Смотреть меню"
			})
		]
	});
});
//#endregion
//#region app/data/menu.ts
var menuData = [
	{
		id: 1,
		name: "Andalusian gazpacho with smoked paprika chips",
		description: "Освежающий андалузский гаспачо с чипсами из копченой паприки",
		price: 450,
		image: new URL("../assets/Andalusian gazpacho with smoked paprika chips.jpg", import.meta.url).href,
		category: "Закуски"
	},
	{
		id: 2,
		name: "Scallop tartare",
		description: "Тартар из гребешка с цитрусовым соусом",
		price: 580,
		image: new URL("../assets/Scallop tartare.jpg", import.meta.url).href,
		category: "Закуски"
	},
	{
		id: 3,
		name: "Quail with cherry cream",
		description: "Перепелка с вишневым кремом и трюфельным ароматом",
		price: 890,
		image: new URL("../assets/Quail with cherry cream.jpg", import.meta.url).href,
		category: "Основные блюда"
	},
	{
		id: 4,
		name: "Moose with honey dressing and smoked nuts",
		description: "Лось с медовой заправкой и копчеными орехами",
		price: 1250,
		image: new URL("../assets/Moose with honey dressing and smoked nuts.jpg", import.meta.url).href,
		category: "Основные блюда"
	},
	{
		id: 5,
		name: "Chocolate pie with praline",
		description: "Шоколадный пирог с пралине и карамелью",
		price: 420,
		image: new URL("../assets/Chocolate pie with praline.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 6,
		name: "The Black Forest",
		description: "Торт «Черный лес» с вишней и шоколадом",
		price: 480,
		image: new URL("../assets/The Black Forest.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 7,
		name: "The caramel sphere",
		description: "Карамельная сфера с муссом и ягодным кули",
		price: 520,
		image: new URL("../assets/The caramel sphere.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 8,
		name: "Crispy Orange and Chocolate Dessert",
		description: "Хрустящий десерт с апельсином и шоколадом",
		price: 390,
		image: new URL("../assets/Crispy Orange and Chocolate Dessert.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 9,
		name: "Green tea Fondue",
		description: "Фондю из зеленого чая с фруктами и ягодами",
		price: 560,
		image: new URL("../assets/Green tea Fondue.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 10,
		name: "Kassata al Agrumi",
		description: "Кассата с цитрусовыми цукатами и рикоттой",
		price: 440,
		image: new URL("../assets/Kassata al Agrumi.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 11,
		name: "Pickled pear segments with olive ice cream and caramel",
		description: "Маринованная груша с оливковым мороженым и карамелью",
		price: 510,
		image: new URL("../assets/Pickled pear segments with olive ice cream and caramel.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 12,
		name: "Pina Colada Dessert",
		description: "Десерт «Пина Колада» с ананасом и кокосом",
		price: 430,
		image: new URL("../assets/Pina Colada Dessert.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 13,
		name: "Tropical fruit sorbet",
		description: "Сорбет из тропических фруктов",
		price: 350,
		image: new URL("../assets/Tropical fruit sorbet.jpg", import.meta.url).href,
		category: "Десерты"
	},
	{
		id: 14,
		name: "Cosmos (Space)",
		description: "Десерт «Космос» с небесным вкусом",
		price: 290,
		image: new URL("../assets/space.jpg", import.meta.url).href,
		category: "Десерты"
	}
];
//#endregion
//#region app/components/menucard.tsx
function MenuCard({ item, onAddToCart }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-700 hover:-translate-y-1",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative h-48 overflow-hidden",
			children: [/* @__PURE__ */ jsx("img", {
				src: item.image,
				alt: item.name,
				className: "w-full h-full object-cover hover:scale-105 transition-transform duration-300"
			}), /* @__PURE__ */ jsx("span", {
				className: "absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full",
				children: item.category
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "p-5",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex justify-between items-start mb-2",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "font-bold text-lg text-white",
						children: item.name
					}), /* @__PURE__ */ jsxs("span", {
						className: "text-sky-400 font-bold text-lg",
						children: [item.price, " ₽"]
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-400 mb-4 leading-relaxed",
					children: item.description
				}),
				/* @__PURE__ */ jsx("button", {
					onClick: () => onAddToCart(item),
					className: "w-full bg-blue-600 text-white py-2.5 rounded-xl hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2",
					children: "В корзину"
				})
			]
		})]
	});
}
//#endregion
//#region app/routes/menu.tsx
var menu_exports = /* @__PURE__ */ __exportAll({
	default: () => menu_default,
	meta: () => meta$3
});
function meta$3() {
	return [{ title: "Меню | Erarta" }];
}
var menu_default = UNSAFE_withComponentProps(function MenuPage() {
	const categories = [
		"Все",
		"Закуски",
		"Основные блюда",
		"Десерты"
	];
	const [activeCategory, setActiveCategory] = useState("Все");
	const { totalCount, addItem } = useCart();
	const filteredMenu = activeCategory === "Все" ? menuData : menuData.filter((item) => item.category === activeCategory);
	const addToCart = (item) => {
		addItem(item);
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "flex justify-between items-center mb-8",
			children: [/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-slate-100",
				children: "Меню"
			}), /* @__PURE__ */ jsxs("span", {
				className: "bg-slate-700 text-slate-300 px-4 py-2 rounded-full",
				children: [totalCount, " блюд"]
			})]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex gap-3 mb-8 flex-wrap",
			children: categories.map((cat) => /* @__PURE__ */ jsx("button", {
				onClick: () => setActiveCategory(cat),
				className: `px-5 py-2 rounded-full border transition-colors ${activeCategory === cat ? "bg-blue-600 text-white border-blue-600" : "bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600"}`,
				children: cat
			}, cat))
		}),
		/* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
			children: filteredMenu.map((item) => /* @__PURE__ */ jsx(MenuCard, {
				item,
				onAddToCart: addToCart
			}, item.id))
		})
	] });
});
//#endregion
//#region app/routes/cart.tsx
var cart_exports = /* @__PURE__ */ __exportAll({
	default: () => cart_default,
	meta: () => meta$2
});
function meta$2() {
	return [{ title: "Корзина | Erarta" }];
}
var cart_default = UNSAFE_withComponentProps(function CartPage() {
	const { items, totalAmount, updateQuantity } = useCart();
	if (items.length === 0) return /* @__PURE__ */ jsxs("div", {
		className: "text-center py-20",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "text-2xl font-bold text-slate-100 mb-4",
			children: "Корзина пуста"
		}), /* @__PURE__ */ jsx(Link, {
			to: "/menu",
			className: "text-sky-400 hover:underline text-lg",
			children: "Перейти в меню"
		})]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-2xl mx-auto",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-slate-100 mb-8",
				children: "Корзина"
			}),
			items.map((item) => /* @__PURE__ */ jsxs("div", {
				className: "bg-slate-800 rounded-xl p-4 mb-4 shadow-sm flex items-center gap-4 border border-slate-700",
				children: [
					/* @__PURE__ */ jsx("img", {
						src: item.menuItem.image,
						alt: item.menuItem.name,
						className: "w-20 h-20 object-cover rounded-lg"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex-grow",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "font-bold text-white",
							children: item.menuItem.name
						}), /* @__PURE__ */ jsxs("p", {
							className: "text-sky-400",
							children: [item.menuItem.price, " ₽"]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ jsx("button", {
								onClick: () => updateQuantity(item.menuItem.id, item.quantity - 1),
								className: "w-8 h-8 bg-slate-700 rounded-full text-white hover:bg-slate-600",
								children: "-"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "w-8 text-center text-white",
								children: item.quantity
							}),
							/* @__PURE__ */ jsx("button", {
								onClick: () => updateQuantity(item.menuItem.id, item.quantity + 1),
								className: "w-8 h-8 bg-slate-700 rounded-full text-white hover:bg-slate-600",
								children: "+"
							})
						]
					})
				]
			}, item.menuItem.id)),
			/* @__PURE__ */ jsxs("div", {
				className: "bg-slate-800 rounded-xl p-6 mt-6 border border-slate-700",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex justify-between text-xl font-bold mb-4 text-white",
					children: [/* @__PURE__ */ jsx("span", { children: "Итого:" }), /* @__PURE__ */ jsxs("span", {
						className: "text-sky-400",
						children: [totalAmount, " ₽"]
					})]
				}), /* @__PURE__ */ jsx(Link, {
					to: "/checkout",
					className: "block text-center w-full bg-blue-600 text-white py-3 rounded-xl text-lg hover:bg-blue-700 transition-colors",
					children: "Оформить заказ"
				})]
			})
		]
	});
});
//#endregion
//#region app/components/ui/modal.tsx
function Modal({ isOpen, onClose, children, title }) {
	if (!isOpen) return null;
	return /* @__PURE__ */ jsxs("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center",
		children: [/* @__PURE__ */ jsx("div", {
			className: "absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer",
			onClick: onClose
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative bg-slate-800 rounded-2xl p-8 max-w-lg w-full mx-4 shadow-2xl border border-slate-700",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex justify-between items-center mb-4",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-xl font-bold text-sky-400",
					children: title
				}), /* @__PURE__ */ jsx("button", {
					onClick: onClose,
					className: "text-slate-500 hover:text-red-400 text-2xl leading-none transition-colors",
					children: "✕"
				})]
			}), children]
		})]
	});
}
//#endregion
//#region app/components/ui/button.tsx
function Button({ children, variant = "primary", className = "", ...props }) {
	return /* @__PURE__ */ jsx("button", {
		className: `px-6 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 ${{
			primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
			secondary: "bg-slate-700 text-slate-200 hover:bg-slate-600"
		}[variant]} ${className}`,
		...props,
		children
	});
}
//#endregion
//#region app/routes/checkout.tsx
var checkout_exports = /* @__PURE__ */ __exportAll({
	default: () => checkout_default,
	meta: () => meta$1
});
function meta$1() {
	return [{ title: "Оформление заказа | Erarta Cafe" }];
}
var checkout_default = UNSAFE_withComponentProps(function CheckoutPage() {
	const { items, totalAmount, clearCart } = useCart();
	const navigate = useNavigate();
	const [name, setName] = useState("");
	const [phone, setPhone] = useState("");
	const [comment, setComment] = useState("");
	const [paymentMethod, setPaymentMethod] = useState("card");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isProcessing, setIsProcessing] = useState(false);
	if (items.length === 0) return /* @__PURE__ */ jsxs("div", {
		className: "text-center py-20",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "text-2xl font-bold text-slate-100 mb-4",
			children: "Нечего оформлять"
		}), /* @__PURE__ */ jsx(Link, {
			to: "/menu",
			className: "text-sky-400 hover:underline text-lg",
			children: "Перейти в меню"
		})]
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!name.trim() || !phone.trim()) {
			alert("Заполните имя и телефон");
			return;
		}
		setIsProcessing(true);
		setTimeout(() => {
			setIsProcessing(false);
			setIsModalOpen(true);
		}, 2e3);
	};
	const handleCloseModal = () => {
		setIsModalOpen(false);
		clearCart();
		navigate("/");
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-2xl mx-auto",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-slate-100 mb-8 text-center",
				children: "Оформление заказа"
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "space-y-6",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-slate-300 font-medium mb-2",
						children: "Ваше имя *"
					}), /* @__PURE__ */ jsx("input", {
						type: "text",
						value: name,
						onChange: (e) => setName(e.target.value),
						required: true,
						className: "w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500",
						placeholder: "Иван Иванов"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-slate-300 font-medium mb-2",
						children: "Телефон *"
					}), /* @__PURE__ */ jsx("input", {
						type: "tel",
						value: phone,
						onChange: (e) => setPhone(e.target.value),
						required: true,
						className: "w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500",
						placeholder: "+7 (999) 123-45-67"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-slate-300 font-medium mb-2",
						children: "Комментарий к заказу"
					}), /* @__PURE__ */ jsx("textarea", {
						value: comment,
						onChange: (e) => setComment(e.target.value),
						className: "w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500",
						rows: 3,
						placeholder: "Пожелания, аллергии..."
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-slate-300 font-medium mb-2",
						children: "Способ оплаты"
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex gap-6",
						children: [/* @__PURE__ */ jsxs("label", {
							className: "flex items-center gap-2 cursor-pointer text-slate-300",
							children: [/* @__PURE__ */ jsx("input", {
								type: "radio",
								value: "card",
								checked: paymentMethod === "card",
								onChange: () => setPaymentMethod("card"),
								className: "accent-blue-600"
							}), "Картой онлайн"]
						}), /* @__PURE__ */ jsxs("label", {
							className: "flex items-center gap-2 cursor-pointer text-slate-300",
							children: [/* @__PURE__ */ jsx("input", {
								type: "radio",
								value: "cash",
								checked: paymentMethod === "cash",
								onChange: () => setPaymentMethod("cash"),
								className: "accent-blue-600"
							}), "Наличными"]
						})]
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-slate-800 rounded-2xl p-5 border border-slate-700",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-white mb-3",
								children: "Ваш заказ:"
							}),
							items.map((item) => /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-slate-300 mb-2",
								children: [/* @__PURE__ */ jsxs("span", { children: [
									item.menuItem.name,
									" × ",
									item.quantity
								] }), /* @__PURE__ */ jsxs("span", {
									className: "text-sky-400",
									children: [item.menuItem.price * item.quantity, " ₽"]
								})]
							}, item.menuItem.id)),
							/* @__PURE__ */ jsxs("div", {
								className: "border-t border-slate-700 mt-3 pt-3 flex justify-between font-bold text-lg text-white",
								children: [/* @__PURE__ */ jsx("span", { children: "Итого:" }), /* @__PURE__ */ jsxs("span", {
									className: "text-sky-400",
									children: [totalAmount, " ₽"]
								})]
							})
						]
					}),
					/* @__PURE__ */ jsx(Button, {
						type: "submit",
						disabled: isProcessing,
						className: "w-full py-4 text-lg",
						children: isProcessing ? "Обработка платежа..." : "Оплатить заказ"
					})
				]
			}),
			/* @__PURE__ */ jsx(Modal, {
				isOpen: isModalOpen,
				onClose: handleCloseModal,
				title: "Заказ оформлен!",
				children: /* @__PURE__ */ jsxs("div", {
					className: "text-center py-4",
					children: [
						/* @__PURE__ */ jsxs("p", {
							className: "text-lg text-slate-300 mb-2",
							children: [
								"Спасибо, ",
								name,
								"!"
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "text-slate-400 mb-6",
							children: [
								"Ваш заказ на сумму ",
								totalAmount,
								" ₽ принят. Мы свяжемся с вами по телефону ",
								phone,
								"."
							]
						}),
						/* @__PURE__ */ jsx(Button, {
							onClick: handleCloseModal,
							className: "w-full",
							children: "На главную"
						})
					]
				})
			})
		]
	});
});
//#endregion
//#region app/assets/space.jpg
var space_default = "/assets/space-BMnrnGBJ.jpg";
//#endregion
//#region app/routes/about.tsx
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => about_default,
	meta: () => meta
});
function meta() {
	return [{ title: "О нас | Erarta" }];
}
var about_default = UNSAFE_withComponentProps(function AboutPage() {
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto space-y-8",
		children: [/* @__PURE__ */ jsxs("section", {
			className: "bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-700",
			children: [/* @__PURE__ */ jsx("h1", {
				className: "text-3xl font-bold text-slate-100 mb-4",
				children: "О нас"
			}), /* @__PURE__ */ jsx("p", {
				className: "text-lg text-slate-300 leading-relaxed",
				children: "Erarta — это уникальное пространство, где искусство встречается с гастрономией. Мы вдохновляемся современным искусством и создаем блюда, которые радуют не только вкус, но и глаз. Наша команда использует только свежие и качественные продукты, чтобы каждый гость получил незабываемые впечатления."
			})]
		}), /* @__PURE__ */ jsxs("section", {
			className: "grid gap-6 md:grid-cols-2",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "rounded-3xl bg-slate-800 p-8 shadow-sm border border-slate-700",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-2xl font-semibold text-slate-100 mb-3",
					children: "Наши преимущества"
				}), /* @__PURE__ */ jsxs("ul", {
					className: "space-y-3 text-slate-300",
					children: [
						/* @__PURE__ */ jsx("li", { children: "Авторская кухня от шеф-повара" }),
						/* @__PURE__ */ jsx("li", { children: "Уютная атмосфера в стиле арт-кафе" }),
						/* @__PURE__ */ jsx("li", { children: "Проведение выставок и творческих вечеров" }),
						/* @__PURE__ */ jsx("li", { children: "Идеальное место для встреч с друзьями" })
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "rounded-3xl bg-slate-800 p-8 shadow-sm border border-slate-700 flex items-center justify-center",
				children: /* @__PURE__ */ jsx("img", {
					src: space_default,
					alt: "Десерт Space в Erarta",
					className: "w-full h-auto rounded-2xl object-cover"
				})
			})]
		})]
	});
});
//#endregion
//#region \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-CLhJKN1g.js",
		"imports": ["/assets/jsx-runtime-CBv39-mO.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-DfrjBzZo.js",
			"imports": [
				"/assets/jsx-runtime-CBv39-mO.js",
				"/assets/restaurant-YVux-bQD.js",
				"/assets/usecart-C0MakcIK.js"
			],
			"css": ["/assets/root-BHfFuSRP.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/home": {
			"id": "routes/home",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/home-6zPl3tHm.js",
			"imports": ["/assets/jsx-runtime-CBv39-mO.js", "/assets/restaurant-YVux-bQD.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/menu": {
			"id": "routes/menu",
			"parentId": "root",
			"path": "menu",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/menu-DEUaIXrg.js",
			"imports": ["/assets/jsx-runtime-CBv39-mO.js", "/assets/usecart-C0MakcIK.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/cart": {
			"id": "routes/cart",
			"parentId": "root",
			"path": "cart",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/cart-DvcnKS4w.js",
			"imports": ["/assets/jsx-runtime-CBv39-mO.js", "/assets/usecart-C0MakcIK.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/checkout": {
			"id": "routes/checkout",
			"parentId": "root",
			"path": "checkout",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/checkout-XB3Fap_-.js",
			"imports": ["/assets/jsx-runtime-CBv39-mO.js", "/assets/usecart-C0MakcIK.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/about": {
			"id": "routes/about",
			"parentId": "root",
			"path": "about",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/about-CSwZxN0T.js",
			"imports": ["/assets/jsx-runtime-CBv39-mO.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-b1b7c2be.js",
	"version": "b1b7c2be",
	"sri": void 0
};
//#endregion
//#region \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_optimizeDeps": false,
	"v8_passThroughRequests": true,
	"v8_trailingSlashAwareDataRequests": true,
	"unstable_previewServerPrerendering": false,
	"v8_middleware": true,
	"v8_splitRouteModules": true,
	"v8_viteEnvironmentApi": true
};
var ssr = true;
var isSpaMode = false;
var prerender = [];
var routeDiscovery = {
	"mode": "lazy",
	"manifestPath": "/__manifest"
};
var publicPath = "/";
var entry = { module: entry_server_node_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/home": {
		id: "routes/home",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: home_exports
	},
	"routes/menu": {
		id: "routes/menu",
		parentId: "root",
		path: "menu",
		index: void 0,
		caseSensitive: void 0,
		module: menu_exports
	},
	"routes/cart": {
		id: "routes/cart",
		parentId: "root",
		path: "cart",
		index: void 0,
		caseSensitive: void 0,
		module: cart_exports
	},
	"routes/checkout": {
		id: "routes/checkout",
		parentId: "root",
		path: "checkout",
		index: void 0,
		caseSensitive: void 0,
		module: checkout_exports
	},
	"routes/about": {
		id: "routes/about",
		parentId: "root",
		path: "about",
		index: void 0,
		caseSensitive: void 0,
		module: about_exports
	}
};
var allowedActionOrigins = false;
//#endregion
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr };
