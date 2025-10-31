import React from "react";
import { useNavigate } from "react-router-dom";

const shops = [
  { name: "АВТОМИР", color: "#fff", logo: "", rating: 5, city: "Кыргызстан", url: "https://avtomir.kg" }, // авто
  { name: "220 ВОЛЬТ", color: "#ffb800", logo: "", rating: 5, city: "Кыргызстан", url: "https://220-volt.ru" }, // электроинструменты
  { name: "ЭКОЛАЙФ", color: "#21c15b", logo: "", rating: 5, city: "Кыргызстан", url: "https://eco-life.kg" }, // эко товары
  { name: "ВЕЛОМИР", color: "#ffe600", logo: "", rating: 5, city: "Кыргызстан", url: "https://velosite.ru" }, // велосипеды
  { name: "АВРОРА", color: "#3dbaff", logo: "", rating: 5, city: "Кыргызстан", url: "https://aurora-style.ru" }, // товары для дома
  { name: "СУПЕР БАЙК", color: "#bdbdbd", logo: "", rating: 5, city: "Кыргызстан", url: "https://superbike.ru" }, // мотоциклы
  { name: "ПОДАРКИ", color: "#ff3d3d", logo: "", rating: 5, city: "Кыргызстан", url: "https://podarki.ru" }, // подарки
  { name: "ДЕТСКИЙ МИР", color: "#00baff", logo: "", rating: 4, city: "Кыргызстан", url: "https://detmir.ru" }, // детские товары
  { name: "ТОП ШИНА", color: "#fff", logo: "", rating: 5, city: "Кыргызстан", url: "https://topshinashop.ru" }, // шины
  { name: "КНИГИ.РУ", color: "#ff9100", logo: "", rating: 5, city: "Кыргызстан", url: "https://labirint.ru" }, // книги
  { name: "М-ВИДЕО", color: "#ff3d3d", logo: "", rating: 5, city: "Кыргызстан", url: "https://mvideo.ru" }, // электроника
  { name: "КОТ-ОБОРОМОТ", color: "#ff9100", logo: "", rating: 5, city: "Кыргызстан", url: "https://zoopasport.ru" }, // зоотовары
  { name: "ИГРОЛЭНД", color: "#ffe6b0", logo: "", rating: 4, city: "Кыргызстан", url: "https://igroved.ru" }, // настольные игры
  { name: "ОРГАНИК ШОП", color: "#21c15b", logo: "", rating: 5, city: "Кыргызстан", url: "https://organic-shops.ru" }, // органика
  { name: "Л'ЭТУАЛЬ", color: "#e6f6ff", logo: "", rating: 5, city: "Кыргызстан", url: "https://letu.ru" }, // косметика
  { name: "XIAOMI", color: "#21c15b", logo: "", rating: 5, city: "Кыргызстан", url: "https://mi.com/ru" }, // электроника
  { name: "ДИВАНЫ ТУТ", color: "#21c15b", logo: "", rating: 5, city: "Кыргызстан", url: "https://divan.ru" }, // мебель
  { name: "ДЕТСКИЙ МИР", color: "#00baff", logo: "", rating: 5, city: "Кыргызстан", url: "https://detmir.ru" } // детские товары
];

const ShopCard = ({ shop }) => (
  <div style={{
    background: shop.color,
    borderRadius: 16,
    boxShadow: "0 2px 12px #f3f3f3",
    padding: 24,
    minWidth: 180,
    maxWidth: 220,
    margin: 8,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start"
  }}>
    <div style={{ fontSize: 36, marginBottom: 12 }}>{shop.logo}</div>
    <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 12 }}>{shop.name}</div>
    <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
      <span style={{ color: "#21C15B", fontWeight: 600, fontSize: 16, marginRight: 8 }}>
        {shop.rating} ★★★★★
      </span>
      <a
        href={shop.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: "#fff",
          color: "#21C15B",
          borderRadius: 8,
          padding: "4px 14px",
          fontWeight: 600,
          fontSize: 15,
          textDecoration: "none",
          border: "1px solid #21C15B",
          marginLeft: 8
        }}
      >
        {shop.city}
      </a>
    </div>
  </div>
);

const Shops = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: 32 }}>
      <div
        style={{
          color: "#bdbdbd",
          fontSize: 15,
          margin: "0 0 24px 0",
          cursor: "pointer",
          alignSelf: "flex-start"
        }}
        onClick={() => navigate("/home")}
      >
        Главная &nbsp; &gt; &nbsp; <span style={{ color: "#23223A" }}>Магазины</span>
      </div>
      <h1 style={{ fontWeight: 700, fontSize: 28, marginBottom: 8 }}>Все магазины</h1>
      <div style={{ color: "#bdbdbd", fontSize: 15, marginBottom: 24 }}>20,000 магазинов</div>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 0,
        alignItems: "flex-start"
      }}>
        {shops.map((shop, idx) => (
          <ShopCard shop={shop} key={idx} />
        ))}
      </div>
    </div>
  );
};

export default Shops;

