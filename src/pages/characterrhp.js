import React from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../assets/HP 255 g8.jpg";

const CharacterrHP = () => {
  const navigate = useNavigate();

  const product = {
    title: "HP 255 G8",
    image: img1,
    price: "40 050сом",
    originalPrice: "45 000сом",
    discount: "-11%"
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
        <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Характеристики HP 255 G8</h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 32,
          marginBottom: 18,
          fontSize: 17
        }}>
    <img
          src={img1}
          alt="HP 255 G8"
          style={{
            width: 160,
            height: 180,
            objectFit: "cover",
            borderRadius: 16,
            display: "block",
            margin: "32px auto 0 auto"
          }}
        />
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Диагональ экрана:</span> <b>15.6"</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Процессор:</span> <b>AMD Athlon 3020e до 2,6 ГГц</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Оперативная память:</span> <b>16 ГБ</b>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>SSD:</span> <b>256 ГБ</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>ОС:</span> <b>Windows 10</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Вес:</span> <b>1.74 кг</b>
            </div>
          </div>
        </div>
        <div>
            <div>
              <span style={{ color: "#888" }}>Год выпуска:</span> <b>2023</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Количество сим-карт:</span> <b>2</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Состояние HP 255 G8:</span> <b>Хорошее</b>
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

export default CharacterrHP;
