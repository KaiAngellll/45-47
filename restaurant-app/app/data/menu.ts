import type { MenuItem } from "~/types";

export const menuData: MenuItem[] = [
  // ЗАКУСКИ
  {
    id: 1,
    name: "Andalusian gazpacho with smoked paprika chips",
    description: "Освежающий андалузский гаспачо с чипсами из копченой паприки",
    price: 450,
    image: new URL('../assets/Andalusian gazpacho with smoked paprika chips.jpg', import.meta.url).href,
    category: "Закуски"
  },
  {
    id: 2,
    name: "Scallop tartare",
    description: "Тартар из гребешка с цитрусовым соусом",
    price: 580,
    image: new URL('../assets/Scallop tartare.jpg', import.meta.url).href,
    category: "Закуски"
  },

  // ОСНОВНЫЕ БЛЮДА
  {
    id: 3,
    name: "Quail with cherry cream",
    description: "Перепелка с вишневым кремом и трюфельным ароматом",
    price: 890,
    image: new URL('../assets/Quail with cherry cream.jpg', import.meta.url).href,
    category: "Основные блюда"
  },
  {
    id: 4,
    name: "Moose with honey dressing and smoked nuts",
    description: "Лось с медовой заправкой и копчеными орехами",
    price: 1250,
    image: new URL('../assets/Moose with honey dressing and smoked nuts.jpg', import.meta.url).href,
    category: "Основные блюда"
  },

  // ДЕСЕРТЫ (все остальные блюда)
  {
    id: 5,
    name: "Chocolate pie with praline",
    description: "Шоколадный пирог с пралине и карамелью",
    price: 420,
    image: new URL('../assets/Chocolate pie with praline.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 6,
    name: "The Black Forest",
    description: "Торт «Черный лес» с вишней и шоколадом",
    price: 480,
    image: new URL('../assets/The Black Forest.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 7,
    name: "The caramel sphere",
    description: "Карамельная сфера с муссом и ягодным кули",
    price: 520,
    image: new URL('../assets/The caramel sphere.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 8,
    name: "Crispy Orange and Chocolate Dessert",
    description: "Хрустящий десерт с апельсином и шоколадом",
    price: 390,
    image: new URL('../assets/Crispy Orange and Chocolate Dessert.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 9,
    name: "Green tea Fondue",
    description: "Фондю из зеленого чая с фруктами и ягодами",
    price: 560,
    image: new URL('../assets/Green tea Fondue.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 10,
    name: "Kassata al Agrumi",
    description: "Кассата с цитрусовыми цукатами и рикоттой",
    price: 440,
    image: new URL('../assets/Kassata al Agrumi.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 11,
    name: "Pickled pear segments with olive ice cream and caramel",
    description: "Маринованная груша с оливковым мороженым и карамелью",
    price: 510,
    image: new URL('../assets/Pickled pear segments with olive ice cream and caramel.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 12,
    name: "Pina Colada Dessert",
    description: "Десерт «Пина Колада» с ананасом и кокосом",
    price: 430,
    image: new URL('../assets/Pina Colada Dessert.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 13,
    name: "Tropical fruit sorbet",
    description: "Сорбет из тропических фруктов",
    price: 350,
    image: new URL('../assets/Tropical fruit sorbet.jpg', import.meta.url).href,
    category: "Десерты"
  },
  {
    id: 14,
    name: "Cosmos (Space)",
    description: "Десерт «Космос» с небесным вкусом",
    price: 290,
    image: new URL('../assets/space.jpg', import.meta.url).href,
    category: "Десерты"
  }
];