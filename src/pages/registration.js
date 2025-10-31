import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const [phone, setPhone] = useState("");
  const [disabled, setDisabled] = useState(true);
  const navigate = useNavigate();

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 9) value = value.slice(0, 9);
    setPhone(value);
    setDisabled(value.length < 9);
  };

  const handleContinue = (e) => {
    e.preventDefault();
    if (!disabled) {
      navigate("/entrance");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      position: "relative"
    }}>
      <div style={{
        position: "absolute", left: 0, top: 0, width: "100%", height: "100%", pointerEvents: "none"
      }}>
        <svg width="100%" height="100%">
          <path d="M40,60 Q80,20 120,60" stroke="#00b956" strokeWidth="3" fill="none"/>
          <path d="M400,80 Q440,120 480,80" stroke="#ff914d" strokeWidth="3" fill="none"/>
          <path d="M60,500 Q100,540 140,500" stroke="#00b956" strokeWidth="3" fill="none"/>
          <path d="M420,500 Q460,460 500,500" stroke="#ff914d" strokeWidth="3" fill="none"/>
        </svg>
      </div>
      <div style={{
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 2px 16px #f3f3f3",
        padding: "48px 32px 40px 32px",
        minWidth: 340,
        maxWidth: 360,
        width: "100%",
        zIndex: 1
      }}>
        <h1 style={{
          fontWeight: 700,
          fontSize: 28,
          marginBottom: 16,
          textAlign: "center"
        }}>Вход и регистрация</h1>
        <div style={{
          color: "#23223A",
          fontSize: 16,
          marginBottom: 24,
          textAlign: "center"
        }}>
          Введите ваш номер телефона и мы вышлем<br />вам код подтверждения для регистрации
        </div>
        <div style={{ position: "relative", marginBottom: 18 }}>
          <span style={{
            position: "absolute",
            left: 12,
            top: 13,
            color: "#23223A",
            fontSize: 17,
            pointerEvents: "none"
          }}>+996</span>
          <input
            type="text"
            value={phone}
            onChange={handlePhoneChange}
            placeholder="(__) ___-__-__"
            style={{
              width: "100%",
              padding: "14px 12px 14px 54px",
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              fontSize: 17,
              background: "#fafbfc"
            }}
            maxLength={9}
          />
        </div>
        <button
          style={{
            width: "100%",
            background: "#21C15B",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 18,
            fontWeight: 500,
            padding: "14px 0",
            marginBottom: 14,
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.6 : 1
          }}
          disabled={disabled}
          onClick={handleContinue}
        >
          Продолжить
        </button>
        <button
          style={{
            width: "100%",
            background: "#fff",
            color: "#21C15B",
            border: "2px solid #21C15B",
            borderRadius: 8,
            fontSize: 17,
            fontWeight: 500,
            padding: "12px 0",
            marginBottom: 18,
            cursor: "pointer"
          }}
          onClick={(e) => {
            e.preventDefault();
            navigate("/login");
          }}
        >
          Войти по логину и паролю
        </button>
        <div style={{
          color: "#bdbdbd",
          fontSize: 15,
          textAlign: "center",
          marginBottom: 16
        }}>
        </div>
      </div>
    </div>
  );
};

export default Registration;
