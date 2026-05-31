import type { ButtonHTMLAttributes, ReactNode } from "react";

// Интерфейс свойств компонента кнопки
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;     // Содержимое кнопки (текст, иконки, другие элементы)
    variant?: "primary" | "secondary";   // Вариант оформления кнопки
}

// Функциональный компонент переиспользуемой кнопки
export default function Button({
    children,
    variant = "primary",
    className = "",
    ...props
}: ButtonProps) {
    // Базовые CSS-классы, применяемые ко всем кнопкам
    const baseClass = "px-6 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50";
    // Объект с вариантами стилей оформления кнопок
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
        secondary: "bg-slate-700 text-slate-200 hover:bg-slate-600",
    };

    return (
        <button
            className={`${baseClass} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}   
        </button>
    );
}