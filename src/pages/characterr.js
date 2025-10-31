import React from "react";
import { useNavigate } from "react-router-dom";
import img from "../assets/image 23.svg";

const Characterr = () => {
  const navigate = useNavigate();

  const product = {
    title: "Xiaomi Redmi 9 зеленый",
    image: img,
    price: "12 690сом",
    originalPrice: "10 000сом",
    discount: "-21%"
  };

  const handleBuy = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    navigate("/gmaill");
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto" }}>
      <div
        style={{
          color: "#bdbdbd",
          fontSize: 15,
          margin: "0 0 24px 0",
          cursor: "pointer"
        }}
        onClick={() => navigate("/home")}
      >
        Главная &nbsp; &gt; &nbsp; <span style={{ color: "#23223A" }}>Характеристики</span>
      </div>
     
      <div style={{
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 2px 12px #f3f3f3",
        padding: 32,
        fontFamily: "inherit"
      }}>
        <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Основные характеристики Xiaomi Redmi 9</h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 32,
          marginBottom: 18,
          fontSize: 17
        }}>
             <img
        src={img}
        alt="Xiaomi Redmi 9"
        style={{
          width: 160,
          height: 180,
          objectFit: "cover",
          borderRadius: 16,
          display: "block",
          margin: "0 auto 24px auto"
        }}
      />
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Диагональ:</span> <b>6.53 дюйм</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Объем встроенной памяти:</span> <b>32 ГБ</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Объем оперативной памяти:</span> <b>3 ГБ</b>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Год выпуска:</span> <b>2020</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Количество сим-карт:</span> <b>2</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Состояние телефона:</span> <b>Хорошее</b>
            </div>
          </div>
        </div>
        <div style={{
          borderTop: "1px solid #eee",
          paddingTop: 18,
          fontSize: 16
        }}>
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: "#888" }}>Категория:</span> <b>Телефоны и аксессуары</b>
          </div>
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: "#888" }}>Подкатегория:</span> <b>Смартфоны</b>
          </div>
          <div>
            <span style={{ color: "#888" }}>Состояние товара:</span> <b>Хорошее</b>
          </div>
        </div>
         <div
          style={{ color: "#21C15B", fontWeight: 500, marginBottom: 24, cursor: "pointer" }}
          onClick={handleBuy}
        >
          купить
        </div>
      </div>
    </div>
  );
};

export default Characterr;
