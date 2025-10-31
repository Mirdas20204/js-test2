import React from 'react';

export const translations = {
  ru: {
    main: "Главная",
    catalog: "Каталог",
    discounts: "Акции",
    delivery: "Доставка",
    contacts: "Контакты",
    repair: "ремонт",
    cart: "корзина",
    searchPlaceholder: "Поиск товаров...",
    searchBtn: "Поиск",
    heroTitle: "Современные смартфоны\nпо выгодным ценам",
    heroDesc: "Получите скидку до 50% на популярные модели",
    heroBtn: "Подробнее",
    all: "Все",
    smartphones: "Смартфоны",
    tablets: "Планшеты",
    laptops: "Ноутбуки",
    buy: "Купить",
    viewRedmi: "Смотреть характеристики redmi",
    viewHP: "Смотреть характеристики HP",
    viewIphone: "Смотреть характеристики iPhone",
    viewTablet: "Смотреть характеристики Tablet",
    popularBrands: "Популярные бренды",
    reviews: "Отзывы",
    newsletterTitle: "Будь в курсе!",
    newsletterDesc: "Подпишитесь на рассылку и получайте информацию о новинках и акциях",
    newsletterBtn: "Подписаться",
    board: "Доска объявлений",
    ads: "Объявления",
    shops: "Магазины",
    charity: "Благотворительность",
    service: "Сервисный центр",
    serviceAddresses: "Адреса сервисных центров",
    shop: "Интернет-магазин",
    catalogGoods: "Каталог товаров",
    deliveryPayment: "Доставка и оплата",
    basket: "Корзина",
    contactsTitle: "Контакты",
    phone: "тел: 8 (800) 123-45-67",
    email: "email: info@smartfonD.ru",
    address: "Москва, ул. Ленина, 10",
    copyright: "© 2025 SmartfonD. Все права защищены.",
    discountsForAll: "Скидки для всех",
    discountsText: "Получите дополнительную скидку 50% на первый заказ",
    freeDelivery: "Бесплатная доставка",
    freeDeliveryText: "При заказе от 20 000 сом",
    newIphone: "Новые iPhone 15",
    popularSmartphones: "Популярные смартфоны",
    tabletsSection: "Планшеты",
    noProduct: "К сожалению, у нас нет такого товара",
    subscribeEmail: "Ваш email",
    language: "Язык",
    russian: "Русский",
    english: "Английский"
  },
  en: {
    main: "Home",
    catalog: "Catalog",
    discounts: "Discounts",
    delivery: "Delivery",
    contacts: "Contacts",
    repair: "Repair",
    cart: "Cart",
    searchPlaceholder: "Search products...",
    searchBtn: "Search",
    heroTitle: "Modern smartphones\nat great prices",
    heroDesc: "Get up to 50% off popular models",
    heroBtn: "Learn more",
    all: "All",
    smartphones: "Smartphones",
    tablets: "Tablets",
    laptops: "Laptops",
    buy: "Buy",
    viewRedmi: "View redmi specs",
    viewHP: "View HP specs",
    viewIphone: "View iPhone specs",
    viewTablet: "View Tablet specs",
    popularBrands: "Popular brands",
    reviews: "Reviews",
    newsletterTitle: "Stay tuned!",
    newsletterDesc: "Subscribe to get updates on new arrivals and promotions",
    newsletterBtn: "Subscribe",
    board: "Bulletin board",
    ads: "Ads",
    shops: "Shops",
    charity: "Charity",
    service: "Service center",
    serviceAddresses: "Service center addresses",
    shop: "Online shop",
    catalogGoods: "Product catalog",
    deliveryPayment: "Delivery & payment",
    basket: "Basket",
    contactsTitle: "Contacts",
    phone: "tel: 8 (800) 123-45-67",
    email: "email: info@smartfonD.ru",
    address: "Moscow, Lenin st., 10",
    copyright: "© 2025 SmartfonD. All rights reserved.",
    discountsForAll: "Discounts for everyone",
    discountsText: "Get an extra 50% off your first order",
    freeDelivery: "Free delivery",
    freeDeliveryText: "For orders over 20,000 som",
    newIphone: "New iPhone 15",
    popularSmartphones: "Popular smartphones",
    tabletsSection: "Tablets",
    noProduct: "Sorry, we don't have such a product",
    subscribeEmail: "Your email",
    language: "Language",
    russian: "Russian",
    english: "English"
  }
};

const LangContext = React.createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = React.useState('ru');
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return React.useContext(LangContext);
}

export const LanguageSwitcher = ({ lang, setLang }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0 8px 16px' }}>
    <span>{translations[lang].language}:</span>
    <button onClick={() => setLang('ru')} disabled={lang === 'ru'}>
      {translations[lang].russian}
    </button>
    <button onClick={() => setLang('en')} disabled={lang === 'en'}>
      {translations[lang].english}
    </button>
  </div>
);
