import { useState } from "react";
import { menuData } from "~/data/menu";
import MenuCard from "~/components/menucard";
import { useCart } from "~/hooks/usecart";
import type { MenuItem } from "~/types";

// Функция для настройки метаданных страницы (заголовок вкладки браузера)
export function meta() {
    return [{ title: "Меню | Erarta" }];
}

// Компонент страницы меню с фильтрацией по категориям
export default function MenuPage() {
    // Массив категорий для фильтрации блюд
    const categories = ["Все", "Закуски", "Основные блюда", "Десерты"];
    // Состояние для хранения текущей выбранной категории
    const [activeCategory, setActiveCategory] = useState("Все");
    // Получаем количество товаров в корзине и функцию добавления из хука useCart
    const { totalCount, addItem } = useCart();

    // Фильтрация меню в зависимости от выбранной категории
    const filteredMenu = activeCategory === "Все"
        ? menuData
        : menuData.filter(item => item.category === activeCategory);

    // Функция-обработчик добавления блюда в корзину
    const addToCart = (item: MenuItem) => {
        addItem(item);
    };

    return (
        <div>
            {/* Верхняя часть страницы: заголовок и счетчик блюд в корзине */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-slate-100">Меню</h1>
                <span className="bg-slate-700 text-slate-300 px-4 py-2 rounded-full">
                    {totalCount} блюд
                </span>
            </div>

            {/* Блок кнопок фильтрации по категориям */}
            <div className="flex gap-3 mb-8 flex-wrap">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-5 py-2 rounded-full border transition-colors ${
                            activeCategory === cat
                                ? "bg-blue-600 text-white border-blue-600"  // Активная категория
                                : "bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600" // Неактивная категория
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Сетка с карточками блюд (3 колонки на больших экранах) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMenu.map((item) => (
                    <MenuCard key={item.id} item={item} onAddToCart={addToCart} />
                ))}
            </div>
        </div>
    );
}