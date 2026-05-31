import restaurantImage from "~/assets/space.jpg";

export function meta() {
    return [{ title: "О нас | Erarta" }];
}

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <section className="bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-700">
                {/* Заголовок - БЕЛЫЙ */}
                <h1 className="text-3xl font-bold text-white mb-4">О нас</h1>
                <p className="text-lg text-gray-300 leading-relaxed">
                    Erarta — это уникальное пространство, где искусство встречается с гастрономией. 
                    Мы вдохновляемся современным искусством и создаем блюда, которые радуют не только вкус, 
                    но и глаз. Наша команда использует только свежие и качественные продукты, чтобы каждый 
                    гость получил незабываемые впечатления.
                </p>
            </section>

            <section className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-800 p-8 shadow-sm border border-slate-700">
                    <h2 className="text-2xl font-semibold text-white mb-3">Наши преимущества</h2>
                    <ul className="space-y-3 text-gray-300">
                        <li>✓ Авторская кухня от шеф-повара</li>
                        <li>✓ Уютная атмосфера в стиле арт-кафе</li>
                        <li>✓ Проведение выставок и творческих вечеров</li>
                        <li>✓ Идеальное место для встреч с друзьями</li>
                    </ul>
                </div>

                <div className="rounded-3xl bg-slate-800 p-8 shadow-sm border border-slate-700 flex items-center justify-center">
                    <img 
                        src={restaurantImage} 
                        alt="Десерт space в Erarta" 
                        className="w-full h-auto rounded-2xl object-cover"
                    />
                </div>
            </section>
        </div>
    );
}