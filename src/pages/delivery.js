import React from "react";
import { useNavigate } from "react-router-dom";

const Delivery = () => {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: "100vh",
      background: "#fafbfc",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <div
        style={{
          color: "#bdbdbd",
          fontSize: 15,
          alignSelf: "flex-start",
          margin: "32px 0 24px 32px",
          cursor: "pointer"
        }}
        onClick={() => navigate("/home")}
      >
        Главная &nbsp; &gt; &nbsp; <span style={{ color: "#23223A" }}>Доставка</span>
      </div>
      <h1 style={{ fontWeight: 700, fontSize: 32, marginBottom: 16 }}>Доставка</h1>
      <div style={{ fontSize: 18, color: "#555", marginBottom: 32 }}>
        Мы осуществляем доставку по всему Кыргызстану.<br />
        Бесплатная доставка при заказе от 20 000 сом.<br />
        Срок доставки: 1-3 дня.
      </div>
      <div style={{
        background: "#fff",
        borderRadius: 14,
        boxShadow: "0 2px 12px #f3f3f3",
        padding: 32,
        minWidth: 320,
        fontSize: 17,
        marginBottom: 32
      }}>
        <div><b>Город:</b> Бишкек, Ош, и другие</div>
        <div><b>Самовывоз:</b> бесплатно</div>
        <div><b>Время доставки:</b> без одыха</div>
        <div><b>Оплата:</b> наличными, картой или онлайн</div>
      </div>
      <div style={{
        width: 600, maxWidth: "100%", margin: "0 auto", textAlign: "center"
      }}>
        <label style={{ display: "block", fontWeight: 500, fontSize: 18, marginBottom: 12, textAlign: "left" }}>
          Местоположение <span style={{ color: "#21C15B" }}>*</span>
        </label>
        <input
          type="text"
          placeholder="Бишкек"
          style={{
            width: "100%",
            padding: "12px 16px",
            border: "1px solid #e0e0e0",
            borderRadius: 8,
            fontSize: 16,
            marginBottom: 18
          }}
          defaultValue="Бишкек"
          readOnly
        />
        <a
          href="https://2gis.kg/bishkek?m=74.38494%2C40.942733%2F14.27"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            width: "100%",
            height: 340,
            borderRadius: 12,
            overflow: "hidden",
            boxShadow: "0 2px 8px #e0e0e0",
            background: "#eee",
            lineHeight: "340px",
            color: "#21C15B",
            fontWeight: 600,
            fontSize: 18,
            textDecoration: "none"
          }}
        >
          Открыть карту 2GIS
        </a>
      </div>
    </div>
  );
};

export default Delivery;
