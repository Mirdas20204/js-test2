import React from "react";
import { useNavigate } from "react-router-dom";

const Catalog = () => {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: "100vh",
      background: "#fafbfc",
      padding: "40px 0",
      maxWidth: 900,
      margin: "0 auto"
    }}>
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
        Главная &nbsp; &gt; &nbsp; <span style={{ color: "#23223A" }}>Каталог</span>
      </div>
      <h1 style={{ fontWeight: 700, fontSize: 32, marginBottom: 24, textAlign: "center" }}>Каталог товаров</h1>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 32,
        justifyContent: "center"
      }}>
        <div style={{
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 2px 12px #f3f3f3",
          padding: 32,
          minWidth: 220,
          maxWidth: 260,
          textAlign: "center"
        }}>
          <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 10 }}>Смартфоны</div>
          <div style={{ color: "#888", fontSize: 16 }}>Apple, Samsung, Xiaomi и др.</div>
        </div>
        <div style={{
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 2px 12px #f3f3f3",
          padding: 32,
          minWidth: 220,
          maxWidth: 260,
          textAlign: "center"
        }}>
          <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 10 }}>Планшеты</div>
          <div style={{ color: "#888", fontSize: 16 }}>iPad, Samsung, Lenovo и др.</div>
        </div>
        <div style={{
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 2px 12px #f3f3f3",
          padding: 32,
          minWidth: 220,
          maxWidth: 260,
          textAlign: "center"
        }}>
          <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 10 }}>Ноутбуки</div>
          <div style={{ color: "#888", fontSize: 16 }}>HP, Asus, Lenovo и др.</div>
        </div>
        <div style={{
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 2px 12px #f3f3f3",
          padding: 32,
          minWidth: 220,
          maxWidth: 260,
          textAlign: "center"
        }}>
          <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 10 }}>Аксессуары</div>
          <div style={{ color: "#888", fontSize: 16 }}>Чехлы, зарядки, кабели и др.</div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
