import { Link, NavLink } from "react-router";

export default function Header() {
    return (
        <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50 border-b border-blue-500/50">
            <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
                {/* Логотип - БЕЛЫЙ */}
                <Link to="/" className="text-2xl font-bold text-white tracking-wide">
                    Erarta
                </Link>

                <div className="flex gap-8 text-md font-medium">
                    <NavLink
                        to="/"
                        className={({ isActive }) => 
                            isActive ? "text-blue-400 border-b-2 border-blue-400" : "text-gray-300 hover:text-blue-400 transition-colors"
                        }
                    >
                        Главная
                    </NavLink>
                    <NavLink
                        to="/menu"
                        className={({ isActive }) => 
                            isActive ? "text-blue-400 border-b-2 border-blue-400" : "text-gray-300 hover:text-blue-400 transition-colors"
                        }
                    >
                        Меню
                    </NavLink>
                    <NavLink
                        to="/cart"
                        className={({ isActive }) => 
                            isActive ? "text-blue-400 border-b-2 border-blue-400" : "text-gray-300 hover:text-blue-400 transition-colors"
                        }
                    >
                        Корзина
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) => 
                            isActive ? "text-blue-400 border-b-2 border-blue-400" : "text-gray-300 hover:text-blue-400 transition-colors"
                        }
                    >
                        О нас
                    </NavLink>
                </div>
            </nav>
        </header>
    );
}