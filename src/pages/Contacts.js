import React from "react";
import { useNavigate } from "react-router-dom";

const Contacts = () => {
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
          margin: "32px 0 0 32px",
          cursor: "pointer"
        }}
        onClick={() => navigate("/home")}
      >
        Главная &nbsp; &gt; &nbsp; <span style={{ color: "#00C65E" }}>Контакт</span>
      </div>
      <h1 style={{ fontWeight: 700, fontSize: 32, marginBottom: 16 }}>Остались вопросы?</h1>
      <div style={{ fontSize: 18, color: "#555", marginBottom: 32 }}>
        Оставьте заявку и нам менеджер свяжется с вами
      </div>
      <form style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginBottom: 32
      }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <label style={{ fontWeight: 500, fontSize: 16, marginBottom: 8 }}>Телефон</label>
          <input
            type="tel"
            placeholder="+996 (123)-123-123"
            style={{
              width: 220,
              padding: "12px 16px",
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              fontSize: 16,
              background: "#fff"
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            background: "#21C15B",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 18,
            fontWeight: 500,
            padding: "14px 36px",
            cursor: "pointer"
          }}
        >
          Заказать звонок
        </button>
      </form>
      <div style={{ fontSize: 17, color: "#23223A", marginTop: 12 }}>
        Или позвоните сами &nbsp;
        &nbsp; <span style={{ fontWeight: 600 }}>+996 (123)-123-123</span>
      </div>
    </div>
  );
};

export default Contacts;