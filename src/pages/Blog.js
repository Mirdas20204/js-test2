import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Blog = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(stored);
  }, []);

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const total = cart.reduce((sum, item) => {
    const priceStr = String(item.price).replace(/[^\d]/g, "");
    const price = Number(priceStr);
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  const handleBuy = () => {
    navigate("/gmaill");
  };

  return (
    <div style={{ background: "#fff", minHeight: "100vh", padding: "0 0 40px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 32 }}>
        <div style={{ color: "#bdbdbd", fontSize: 15, marginBottom: 16 }}>
          <span
            style={{ color: "#21C15B", textDecoration: "none", cursor: "pointer" }}
            onClick={() => navigate("/home")}
          >
            Главная страница
          </span>
          &nbsp; &gt; &nbsp; Корзина
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 700, margin: "24px 0" }}>Корзина</h1>
        {cart.length === 0 ? (
          <div style={{ color: "#bdbdbd", fontSize: 18 }}>Корзина пуста</div>
        ) : (
          <div>
            {cart.map((item, idx) => (
              <div key={idx} style={{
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
                  src={item.image || "https://via.placeholder.com/100"}
                  alt={item.title}
                  style={{ width: 80, height: 90, objectFit: "cover", borderRadius: 8 }}
                />
                <div>
                  <div style={{ color: "#bdbdbd", fontSize: 14, marginBottom: 4 }}>Товар</div>
                  <div style={{ fontWeight: 500, fontSize: 18 }}>{item.title || "Без названия"}</div>
                </div>
                <div style={{ fontWeight: 600, fontSize: 18, marginLeft: "auto" }}>
                  {item.price ? `${item.price} ` : ""}
                </div>
                <button
                  onClick={() => removeFromCart(idx)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#bdbdbd",
                    fontSize: 22,
                    cursor: "pointer",
                    marginLeft: 16
                  }}
                  title="Удалить"
                >удалить</button>
              </div>
            ))}
            <div style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 24,
              marginTop: 32
            }}>
              <div style={{ fontSize: 22, fontWeight: 700 }}>
                Общая сумма: {total.toLocaleString()} сом
              </div>
              <button
                style={{
                  background: "#21C15B",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontSize: 18,
                  fontWeight: 500,
                  padding: "14px 40px",
                  cursor: "pointer"
                }}
                onClick={handleBuy}>
                Купить
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
