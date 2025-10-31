import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

function Cart() {
  const [quantity, setQuantity] = useState(1);
  const price = 70000;
  const discount = 5400;
  const total = price * quantity - discount;

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <header style={{ borderBottom: "1px solid #eaeaea", background: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", padding: "12px 40px 0 40px", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
            <nav style={{ display: "flex", gap: 30 }}>
              <a href="#" style={{ color: "#23223A", textDecoration: "none" }}>Доска объявлений</a>
              <a href="#" style={{ color: "#23223A", textDecoration: "none" }}>Сервисный центр</a>
              <a href="#" style={{ color: "#21C15B", fontWeight: 600, textDecoration: "none" }}>Интернет-магазин Dily.ru</a>
              <a href="#" style={{ color: "#23223A", textDecoration: "none" }}>Скупка</a>
            </nav>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <nav>
             <a href='#'>Кыргызстан</a>
            <a href='#'>Бишкек</a>
            </nav>
            <span style={{ color: "#23223A" }}>Вход/ регистрация</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", padding: "12px 40px", gap: 24 }}>
          <span style={{ fontWeight: 500, cursor: "pointer" }}>Каталог товаров</span>
          <span style={{ color: "#23223A" }}>Доставка и оплата</span>
          <form style={{ flex: 1, display: "flex", alignItems: "center", maxWidth: 350, marginLeft: 40 }}>
            <input
              type="text"
              placeholder="Я хочу купить"
              style={{
                flex: 1,
                border: "1px solid #e0e0e0",
                borderRadius: "6px 0 0 6px",
                padding: "8px 12px",
                fontSize: 15,
                outline: "none"
              }}
            />
            <button
              type="submit"
              style={{
                background: "#eaeaea",
                border: "1px solid #e0e0e0",
                borderLeft: "none",
                borderRadius: "0 6px 6px 0",
                padding: "8px 24px",
                fontSize: 15,
                cursor: "pointer"
              }}
            >Найти</button>
          </form>
          <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 18 }}>
            <a href="#" style={{ color: "#23223A", textDecoration: "none" }}>Поддержка</a>
          </span>
        </div>
      </header>

      <div style={{ maxWidth: 1200, margin: "32px auto 0", color: "#bdbdbd", fontSize: 15 }}>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 40, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, margin: "24px 0" }}>Корзина</h1>
          <div style={{
            display: "flex",
            alignItems: "center",
            background: "#fff",
            borderRadius: 12,
            boxShadow: "0 2px 8px #f3f3f3",
            padding: 24,
            gap: 24,
            marginBottom: 32
          }}>
            <img
              src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-12-green-select-2020?wid=470&hei=556&fmt=jpeg&qlt=95&.v=1604343704000"
              alt="iPhone 12"
              style={{ width: 80, height: 90, objectFit: "cover", borderRadius: 8 }}
            />
            <div>
              <div style={{ color: "#bdbdbd", fontSize: 14, marginBottom: 4 }}>Смартфон</div>
              <div style={{ fontWeight: 500, fontSize: 18 }}>Apple Iphone 12 mini 64 GB Green</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", marginLeft: "auto", gap: 16 }}>
              <button
                onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                style={{
                  width: 32, height: 32, border: "1px solid #e0e0e0", background: "#fff", borderRadius: 6, fontSize: 20, cursor: "pointer"
                }}
              >-</button>
              <span style={{ minWidth: 24, textAlign: "center", fontSize: 16 }}>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  width: 32, height: 32, border: "1px solid #e0e0e0", background: "#fff", borderRadius: 6, fontSize: 20, cursor: "pointer"
                }}
              >+</button>
              <span style={{ fontWeight: 600, fontSize: 18, marginLeft: 24 }}>{(price * quantity).toLocaleString()} ₽</span>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "#bdbdbd",
                  fontSize: 22,
                  cursor: "pointer",
                  marginLeft: 16
                }}
                title="Удалить"
              ></button>
            </div>
          </div>
          <button
            style={{
              background: "#21C15B",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontSize: 18,
              fontWeight: 500,
              padding: "16px 0",
              width: 320,
              marginTop: 16,
              cursor: "pointer"
            }}
          >
            Перейти к оформлению
          </button>
        </div>
        <div style={{
          background: "#fff",
          borderRadius: 12,
          boxShadow: "0 2px 8px #f3f3f3",
          padding: 32,
          minWidth: 320
        }}>
          <input
            type="text"
            placeholder="Промокод"
            style={{
              width: "100%",
              border: "1px solid #e0e0e0",
              borderRadius: 6,
              padding: "10px 12px",
              fontSize: 16,
              marginBottom: 16
            }}
          />
          <button
            style={{
              width: "100%",
              background: "#21C15B",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              fontSize: 16,
              fontWeight: 500,
              padding: "12px 0",
              marginBottom: 24,
              cursor: "pointer"
            }}
          >
            Применить
          </button>
          <div style={{ color: "#bdbdbd", fontSize: 16, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
            <span>Скидки и бонусы</span>
            <span>- {discount.toLocaleString()} ₽</span>
          </div>
          <div style={{ borderTop: "1px solid #e0e0e0", margin: "16px 0" }}></div>
          <div style={{ fontWeight: 700, fontSize: 20, display: "flex", justifyContent: "space-between" }}>
            <span>Всего</span>
            <span>{total.toLocaleString()} ₽</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
