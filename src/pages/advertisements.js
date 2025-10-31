import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const categories = [
  "Смартфоны",
  "Мобильные телефоны",
  "Кнопочные телефоны",
  "Запчасти для мобильных телефонов",
  "Наушники и гарнитуры",
  "Зарядные устройства",
  "Кабели и адаптеры",
  "Внешние аккумуляторы",
  "Чехлы",
  "Держатели",
  "Стикеры",
  "Пленки"
];

const productsByCategory = {
  "Смартфоны": [
    {
      title: "Смартфон HUAWEI",
      price: "14500 сом",
      city: "Бишкек",
      image: require("../assets/huawei.jpg"),
      isNew: true
    },
    {
      title: "Samsung Galaxy",
      price: "114 990 сом",
      city: "Бишкек",
      image: require("../assets/img_0_77_4230_3_1.jpg"),
      isNew: true
    }
  ],
  "Мобильные телефоны": [
    {
      title: "Телефон Xiaomi Redmi",
      price: "11 690 сом",
      city: "Бишкек",
      image: require("../assets/r10blue-1.webp"),
      isNew: true
    },
    {
      title: "Iphon 12 mini",
      price: "49 900 сом",
      city: "Бишкек",
      image: require("../assets/10716.jpg_w800_h800_resize.jpg"),
      isNew: true
    }
  ],
  "Кнопочные телефоны": [
    {
      title: "Nokia 105",
      price: "2 390 сом",
      city: "Бишкек",
      image: require("../assets/nokia-105ss-black.webp"),
      isNew: true
    },
    {
      title: "Philips E106",
      price: "5 000 сом",
      city: "Бишкек",
      image: require("../assets/philips e106.jpeg"),
      isNew: true
    }
  ],
  "Запчасти для мобильных телефонов": [
    {
      title: "Дисплей для iPhone 12",
      price: "2 061 сом",
      city: "Бишкек",
      image: require("../assets/f91f21b6e38d88e7de24a20f0c8a832c_large.webp"),
      isNew: true
    }
  ],
  "Наушники и гарнитуры": [
    {
      title: "Apple AirPods",
      price: "20 990 сом",
      city: "Бишкек",
      image: require("../assets/21498.970.webp"),
      isNew: true
    }
  ],
  "Зарядные устройства": [
    {
      title: "Зарядка Samsung",
      price: "600 сом",
      city: "Бишкек",
      image: require("../assets/25w.webp"),
      isNew: true
    }
  ],
  "Кабели и адаптеры": [
    {
      title: "Кабель USB-C",
      price: "869 сом",
      city: "Бишкек",
      image: require("../assets/2479344385_w640_h640_2479344385.jpg"),
      isNew: true
    }
  ],
  "Внешние аккумуляторы": [
    {
      title: "PowerBank 10000mAh",
      price: "1 299 сом",
      city: "Бишкек",
      image: require("../assets/power_bank_xiaomi_225w_10000_mah_pb100dzm_chernyj_8.webp"),
      isNew: true
    }
  ],
  "Чехлы": [
    {
      title: "Чехол для iPhone 12",
      price: "474 сом",
      city: "Бишкек",
      image: require("../assets/hoco-transparent-tpu-magnetic-protective-case-for-iphone-12-12mini-12pro-12promax.jpg"),
      isNew: true
    }
  ],
  "Держатели": [
    {
      title: "Держатель в авто",
      price: "550 сом",
      city: "Бишкек",
      image: require("../assets/1899c5a942972c9fc2d49127dc0f0053.jpg"),
      isNew: true
    }
  ],
  "Стикеры": [
    {
      title: "Стикеры для телефона",
      price: "6 239 сом",
      city: "Бишкек",
      image: require("../assets/3d.jpeg"),
      isNew: true
    }
  ],
  "Пленки": [
    {
      title: "Защитная пленка",
      price: "317 сом",
      city: "Бишкек",
      image: require("../assets/166736_1607249067_1.jpg"),
      isNew: true
    }
  ]
};

const Advertisements = () => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  const shownProducts = productsByCategory[selectedCategory] || [];

  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    return Number(priceStr.replace(/[^\d]/g, ""));
  };

  const handleBuy = (product) => {
    const price = parsePrice(product.price);
    const newTotal = total + price;
    setTotal(newTotal);
    navigate("/gmaill", { state: { product, total: newTotal } });
  };

  return (
    <div className="advertisements-bg" style={{ minHeight: "100vh", background: "#fafbfc" }}>
      <div style={{ display: "flex", background: "#fafbfc", minHeight: "100vh" }}>
        <div style={{ position: "absolute", top: 24, left: 24, zIndex: 2 }}>
          <nav style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16 }}>
            <Link to="/home" style={{ color: "#00b956", textDecoration: "none", fontWeight: 600 }}>Главная</Link>
            <span style={{ color: "#888" }}>/</span>
            <span style={{ color: "#23223A", fontWeight: 600 }}>Объявления</span>
          </nav>
        </div>
        <aside style={{ width: 280, background: "#fff", padding: 24, borderRadius: 12, margin: 24, marginTop: 64 }}>
          <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 16 }}>Все категории</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {categories.map((cat, idx) => (
              <li key={idx} style={{ marginBottom: 8 }}>
                <button
                  style={{
                    background: selectedCategory === cat ? "#e6f9ef" : "none",
                    border: "none",
                    color: "#23223A",
                    fontWeight: selectedCategory === cat ? 700 : 400,
                    cursor: "pointer",
                    width: "100%",
                    textAlign: "left",
                    padding: "6px 8px",
                    borderRadius: 6
                  }}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 32 }}>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>Цена</div>
            <input type="range" min="0" max="100" style={{ width: "100%" }} />
          </div>
          <div style={{ marginTop: 24 }}>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>Формат покупки</div>
            <div>
              <input type="checkbox" id="all" defaultChecked /> <label htmlFor="all">Все объявления</label>
            </div>
            <div>
              <input type="checkbox" id="best" /> <label htmlFor="best">Лучшая цена</label>
            </div>
            <div>
              <input type="checkbox" id="auction" /> <label htmlFor="auction">Аукцион</label>
            </div>
            <div>
              <input type="checkbox" id="buy" /> <label htmlFor="buy">Купить сейчас</label>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <button style={{ width: "100%", background: "#00b956", color: "#fff", border: "none", borderRadius: 8, padding: 8, fontWeight: 600 }}>
              Сбросить фильтры
            </button>
          </div>
        </aside>
        <main style={{ flex: 1, margin: 24 }}>
          <h1 style={{ fontWeight: 700, fontSize: 28, marginBottom: 16 }}>Телефоны и аксессуары</h1>
          {/* Общая сумма */}
          <div style={{ fontWeight: 700, fontSize: 24, margin: "16px 0" }}>
            Общая сумма: {total.toLocaleString()} сом
          </div>
          <h2 style={{ fontWeight: 600, fontSize: 22, margin: "32px 0 16px" }}>{selectedCategory}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
              flexWrap: "wrap"
            }}
          >
            {shownProducts.length === 0 ? (
              <div style={{ color: "#bdbdbd", fontSize: 22 }}>Нет объявлений</div>
            ) : (
              shownProducts.map((p, idx) => (
                <div key={idx} style={{
                  background: "#fff",
                  borderRadius: 12,
                  boxShadow: "0 2px 8px #0001",
                  width: "100%",
                  padding: 16,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginBottom: 16,
                  position: "relative"
                }}>
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{
                      width: "100%",
                      maxWidth: 180,
                      height: 180,
                      objectFit: "contain",
                      borderRadius: 8,
                      background: "#f5f5f5"
                    }}
                  />
                  <div style={{ fontWeight: 600, marginTop: 12, textAlign: "center" }}>{p.title}</div>
                  <div style={{ color: "#00b956", fontWeight: 700, fontSize: 18 }}>{p.price}</div>
                  <div style={{ color: "#888", fontSize: 14 }}>{p.city}</div>
                  <div style={{ display: "flex", alignItems: "center", marginTop: 8 }}>
                    <button
                      style={{
                        background: "#00b956",
                        color: "#fff",
                        border: "none",
                        borderRadius: 6,
                        padding: "6px 18px",
                        fontWeight: 600,
                        cursor: "pointer"
                      }}
                      onClick={() => handleBuy(p)}
                    >
                      Купить
                    </button>
                  </div>
                  <div style={{ position: "absolute", top: 12, right: 12, color: "#00b956", fontSize: 22 }}>♥</div>
                </div>
              ))
            )}
          </div>
          <h2 style={{ fontWeight: 600, fontSize: 22, margin: "32px 0 16px" }}>Горячие скидки</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
              flexWrap: "wrap"
            }}
          >
            {shownProducts.map((p, idx) => (
              <div key={idx} style={{
                background: "#fff",
                borderRadius: 12,
                boxShadow: "0 2px 8px #0001",
                width: "100%",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginBottom: 16,
                position: "relative"
              }}>
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    width: "100%",
                    maxWidth: 180,
                    height: 180,
                    objectFit: "contain",
                    borderRadius: 8,
                    background: "#f5f5f5"
                  }}
                />
                <div style={{ fontWeight: 600, marginTop: 12, textAlign: "center" }}>{p.title}</div>
                <div style={{ color: "#00b956", fontWeight: 700, fontSize: 18 }}>{p.price}</div>
                <div style={{ color: "#888", fontSize: 14 }}>{p.city}</div>
                <div style={{ display: "flex", alignItems: "center", marginTop: 8 }}>
                  <button
                    style={{
                      background: "#00b956",
                      color: "#fff",
                      border: "none",
                      borderRadius: 6,
                      padding: "6px 18px",
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                    onClick={() => handleBuy(p)}
                  >
                    Купить
                  </button>
                </div>
                <div style={{ position: "absolute", top: 12, right: 12, color: "#00b956", fontSize: 22 }}>♥</div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Advertisements;
