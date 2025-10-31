import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <div style={{
        position: "absolute",
        left: 24,
        top: 24,
        color: "#21C15B",
        fontSize: 17,
        fontWeight: 500,
        cursor: "pointer",
        zIndex: 2
      }}
        onClick={() => navigate(-1)}
      >
        ← Назад
      </div>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          borderRadius: 18,
          boxShadow: "0 2px 16px #f3f3f3",
          padding: "48px 32px 40px 32px",
          minWidth: 340,
          maxWidth: 360,
          width: "100%"
        }}
      >
        <h1 style={{
          fontWeight: 700,
          fontSize: 32,
          marginBottom: 28,
          textAlign: "center"
        }}>Вход и регистрация</h1>
        <div style={{ marginBottom: 22 }}>
          <label style={{ fontWeight: 500, fontSize: 16 }}>E- mail</label>
          <input
            type="email"
            placeholder="name@inbox.ru"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              width: "100%",
              marginTop: 8,
              padding: "14px 12px",
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              fontSize: 17,
              background: "#fafbfc"
            }}
            required
          />
        </div>
        <div style={{ marginBottom: 28, position: "relative" }}>
          <label style={{ fontWeight: 500, fontSize: 16 }}>Пароль</label>
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="********"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{
                width: "100%",
                marginTop: 8,
                padding: "14px 44px 14px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                fontSize: 17,
                background: "#fafbfc"
              }}
              required
            />
            <span
              style={{
                position: "absolute",
                right: 38,
                top: 18,
                cursor: "pointer",
                color: "#bdbdbd",
                fontSize: 20
              }}
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={0}
              title={showPassword ? "Скрыть пароль" : "Показать пароль"}
            >
              {showPassword ? "закрыть" : "показать"}
            </span>
            <span
              style={{
                position: "absolute",
                right: 12,
                top: 18,
                cursor: "pointer",
                color: "#21C15B",
                fontSize: 20
              }}
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              tabIndex={0}
              title="Подсказка"
            >
              i
            </span>
            {showTooltip && (
              <div style={{
                position: "absolute",
                right: -220,
                top: 0,
                background: "#23223A",
                color: "#fff",
                borderRadius: 10,
                padding: "14px 18px",
                fontSize: 15,
                width: 220,
                zIndex: 10,
                boxShadow: "0 2px 8px #e0e0e0"
              }}>
                Введите ваш пароль для входа
              </div>
            )}
          </div>
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            background: "#21C15B",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 20,
            fontWeight: 500,
            padding: "16px 0",
            marginTop: 8,
            cursor: "pointer"
          }}
        >
          Войти
        </button>
      </form>
    </div>
  );
};

export default Login;
