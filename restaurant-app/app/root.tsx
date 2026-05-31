import {
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
} from "react-router";
import Header from "~/components/header";
import Footer from "~/components/footer";
import { CartProvider } from "~/hooks/usecart";
import "./app.css";

// Корневой компонент — обёртка для всего приложения (главный макет)
export default function RootLayout() {
    return (
        <html lang="ru">
            <head>
                {/* Кодировка и настройка вьюпорта для адаптивности */}
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                {/* Компоненты React Router для метаинформации и подключения ресурсов */}
                <Meta />
                <Links />
            </head>
            <body>
                {/* Провайдер корзины — обеспечивает доступ к данным корзины во всем приложении */}
                <CartProvider>
                    {/* Flex-контейнер для прижатия футера к низу страницы */}
                    <div className="min-h-screen flex flex-col">
                        {/* Верхняя навигационная панель (шапка) */}
                        <Header />
                        {/* Основной контент страницы — место для рендеринга текущего маршрута */}
                        <main className="flex-grow max-w-6xl mx-auto px-4 py-8 w-full">
                            <Outlet />
                        </main>
                        {/* Нижняя часть страницы (подвал) */}
                        <Footer />
                    </div>
                </CartProvider>
                {/* Восстановление позиции прокрутки при переходах между страницами */}
                <ScrollRestoration />
                {/* Подключение клиентских скриптов приложения */}
                <Scripts />
            </body>
        </html>
    );
}