import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "~/hooks/usecart";
import Modal from "~/components/ui/modal";
import Button from "~/components/ui/button";

// Функция для настройки метаданных страницы 
export function meta() {
    return [{ title: "Оформление заказа | Erarta Cafe" }];
}

// Компонент страницы оформления заказа
export default function CheckoutPage() {
    // Получаем данные корзины из хука useCart
    const { items, totalAmount, clearCart } = useCart();
    const navigate = useNavigate();

    // Состояния для хранения данных формы
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [comment, setComment] = useState("");
    const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    // Условный рендеринг: если корзина пуста, показываем сообщение и ссылку на меню
    if (items.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-100 mb-4">Нечего оформлять</h2>
                <Link to="/menu" className="text-sky-400 hover:underline text-lg">
                    Перейти в меню
                </Link>
            </div>
        );
    }

    // Обработчик отправки формы заказа
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Отменяем стандартное поведение формы (перезагрузку страницы)

        // Простая валидация: проверяем, что имя и телефон заполнены
        if (!name.trim() || !phone.trim()) {
            alert("Заполните имя и телефон");
            return;
        }

        // Включаем состояние обработки платежа (блокируем кнопку)
        setIsProcessing(true);

        // Имитация задержки обработки платежа (2 секунды)
        setTimeout(() => {
            setIsProcessing(false);
            setIsModalOpen(true);
        }, 2000);
    };

    // Обработчик закрытия модального окна (очистка корзины и переход на главную)
    const handleCloseModal = () => {
        setIsModalOpen(false);
        clearCart(); // Очищаем корзину после успешного заказа
        navigate("/"); // Переходим на главную страницу
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-slate-100 mb-8 text-center">
                Оформление заказа
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Поле для ввода имени */}
                <div>
                    <label className="block text-slate-300 font-medium mb-2">
                        Ваше имя *
                    </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Иван Иванов"
                    />
                </div>

                {/* Поле для ввода телефона */}
                <div>
                    <label className="block text-slate-300 font-medium mb-2">
                        Телефон *
                    </label>
                    <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="+7 (999) 123-45-67"
                    />
                </div>

                {/* Поле для комментария к заказу */}
                <div>
                    <label className="block text-slate-300 font-medium mb-2">
                        Комментарий к заказу
                    </label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows={3}
                        placeholder="Пожелания, аллергии..."
                    />
                </div>

                {/* Выбор способа оплаты (радиокнопки) */}
                <div>
                    <label className="block text-slate-300 font-medium mb-2">
                        Способ оплаты
                    </label>
                    <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                            <input
                                type="radio"
                                value="card"
                                checked={paymentMethod === "card"}
                                onChange={() => setPaymentMethod("card")}
                                className="accent-blue-600"
                            />
                            Картой онлайн
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                            <input
                                type="radio"
                                value="cash"
                                checked={paymentMethod === "cash"}
                                onChange={() => setPaymentMethod("cash")}
                                className="accent-blue-600"
                            />
                            Наличными
                        </label>
                    </div>
                </div>

                {/* Блок с составом заказа и итоговой суммой */}
                <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
                    <h3 className="font-bold text-white mb-3">Ваш заказ:</h3>
                    {items.map((item) => (
                        <div key={item.menuItem.id} className="flex justify-between text-slate-300 mb-2">
                            <span>{item.menuItem.name} × {item.quantity}</span>
                            <span className="text-sky-400">{item.menuItem.price * item.quantity} ₽</span>
                        </div>
                    ))}
                    <div className="border-t border-slate-700 mt-3 pt-3 flex justify-between font-bold text-lg text-white">
                        <span>Итого:</span>
                        <span className="text-sky-400">{totalAmount} ₽</span>
                    </div>
                </div>

                {/* Кнопка оплаты */}
                <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-4 text-lg"
                >
                    {isProcessing ? "Обработка платежа..." : "Оплатить заказ"}
                </Button>
            </form>

            {/* Модальное окно подтверждения заказа */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title="Заказ оформлен!"
            >
                <div className="text-center py-4">
                    <p className="text-lg text-slate-300 mb-2">
                        Спасибо, {name}!
                    </p>
                    <p className="text-slate-400 mb-6">
                        Ваш заказ на сумму {totalAmount} ₽ принят.
                        Мы свяжемся с вами по телефону {phone}.
                    </p>
                    <Button onClick={handleCloseModal} className="w-full">
                        На главную
                    </Button>
                </div>
            </Modal>
        </div>
    );
}