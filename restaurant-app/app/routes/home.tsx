import { Link } from "react-router";
import { restaurantInfo } from "~/data/restaurant";

export function meta() {
    return [{ title: "Erarta Cafe" }];
}

export default function HomePage() {
    return (
        <div className="text-center space-y-8">
            {/* Заголовок - БЕЛЫЙ и КРУПНЫЙ */}
            <h1 className="text-6xl font-bold text-white mt-12">
                Erarta Cafe
            </h1>
            {/* Описание - СВЕТЛО-СЕРЫЙ */}
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Уникальное пространство, где искусство встречается с гастрономией
            </p>
            <Link
                to="/menu"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg hover:bg-blue-700 transition-colors"
            >
                Смотреть меню
            </Link>
        </div>
    );
}