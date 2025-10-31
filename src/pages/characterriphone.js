import React from "react";
import { useNavigate } from "react-router-dom";
import img3 from "../assets/Iphone 15.jpeg";

const CharacterrIphone = () => {
  const navigate = useNavigate();

  const product = {
    title: "iPhone 15 128GB Черный",
    image: img3,
    price: "49 500сом",
    originalPrice: "55 000сом",
    discount: "-10%"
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
        <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Характеристики iPhone 15</h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 32,
          marginBottom: 18,
          fontSize: 17
        }}>
            <img
        src={img3}
        alt="iPhone 15"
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
              <span style={{ color: "#888" }}>Диагональ экрана:</span> <b>6.1"</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Память:</span> <b>128 ГБ</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Камера:</span> <b>48 Мп + 12 Мп</b>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Процессор:</span> <b>A16 Bionic</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Батарея:</span> <b>3349 мАч</b>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: "#888" }}>Вес:</span> <b>171 г</b>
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
              <span style={{ color: "#888" }}>Состояние iphone 15 128gb:</span> <b>Хорошее</b>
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

export default CharacterrIphone;
