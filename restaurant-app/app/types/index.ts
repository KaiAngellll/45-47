export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    category: "Закуски" | "Основные блюда" | "Десерты" | "Напитки";
    image: string;
}

export interface CartItem {
    menuItem: MenuItem;
    quantity: number;
}

export interface RestaurantInfo {
    name: string;
    address: string;
    phone: string;
    workHours: string;
}

export interface OrderData {
    items: CartItem[];
    total: number;
    customerName: string;
}