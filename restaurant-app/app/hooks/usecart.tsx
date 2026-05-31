import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { CartItem, MenuItem } from "~/types";

// Интерфейс значений, предоставляемых контекстом корзины (данные и функции для управления)
interface CartContextValue {
    items: CartItem[];                              // Массив товаров в корзине
    totalAmount: number;                            // Общая стоимость всех товаров
    totalCount: number;                             // Общее количество товаров (сумма quantity)
    addItem: (item: MenuItem) => void;              // Функция добавления товара в корзину
    updateQuantity: (id: number, newQty: number) => void; // Функция изменения количества
    removeItem: (id: number) => void;               // Функция удаления товара из корзины
    clearCart: () => void;                          // Функция полной очистки корзины
}

// Создание контекста (механизм для передачи данных без проброса через props)
const CartContext = createContext<CartContextValue | null>(null);

// Провайдер корзины — оборачивает приложение и предоставляет данные всем вложенным компонентам
export function CartProvider({ children }: { children: ReactNode }) {
    // Состояние — массив товаров в корзине (хранится на уровне провайдера)
    const [items, setItems] = useState<CartItem[]>([]);

    // Общая стоимость заказа (пересчитывается только при изменении items)
    const totalAmount = useMemo(
        () => items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0),
        [items]
    );

    // Общее количество товаров в корзине (пересчитывается только при изменении items)
    const totalCount = useMemo(
        () => items.reduce((sum, item) => sum + item.quantity, 0),
        [items]
    );

    // Добавление товара: если уже есть в корзине — увеличиваем количество, иначе — добавляем новый
    const addItem = (menuItem: MenuItem) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.menuItem.id === menuItem.id);
            if (existing) {
                return prev.map((item) =>
                    item.menuItem.id === menuItem.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { menuItem, quantity: 1 }];
        });
    };

    // Изменение количества товара: если новое количество <= 0 — товар автоматически удаляется
    const updateQuantity = (id: number, newQty: number) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.menuItem.id === id ? { ...item, quantity: newQty } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Удаление товара из корзины по его id
    const removeItem = (id: number) => {
        setItems((prev) => prev.filter((item) => item.menuItem.id !== id));
    };

    // Полная очистка корзины 
    const clearCart = () => {
        setItems([]);
    };

    // Предоставление данных и функций через провайдер контекста 
    return (
        <CartContext.Provider
            value={{ items, totalAmount, totalCount, addItem, updateQuantity, removeItem, clearCart }}
        >
            {children}
        </CartContext.Provider>
    );
}

// Кастомный хук для удобного доступа к корзине из любого компонента
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}