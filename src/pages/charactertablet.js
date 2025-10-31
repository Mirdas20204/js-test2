import React from "react";
import { useNavigate } from "react-router-dom";
import img from "../assets/Frame 78.svg";

const CharacterrTablet = () => {
  const navigate = useNavigate();

  const product = {
    title: "Tablet",
    image: img,
    price: "20 000сом",
    originalPrice: "25 000сом",
    discount: "-20%"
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
      <img
        src={img}
        alt="Tablet"
        style={{
          width: 160,
          height: 180,
          objectFit: "cover",
          borderRadius: 16,
          display: "block",
          margin: "0 auto 24px auto"
        }}
      />
      <div style={{
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 2px 12px #f3f3f3",
        padding: 32,
        fontFamily: "inherit"
      }}>
        <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Характеристики Tablet</h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 32,
          marginBottom: 18,
          fontSize: 17
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Диагональ экрана:</span> <b>10.1"</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Память:</span> <b>64 ГБ</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Оперативная память:</span> <b>4 ГБ</b>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Батарея:</span> <b>7000 мАч</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>ОС:</span> <b>Android 12</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Вес:</span> <b>500 г</b>
            </div>
          </div>
        </div>
             <div>
            <div>
              <span style={{ color: "#888" }}>Год выпуска:</span> <b>2024</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Количество сим-карт:</span> <b>2</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Состояние Tablet:</span> <b>Хорошее</b>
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


export default CharacterrTablet;
