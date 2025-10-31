import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Entrance = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showRepeatTooltip, setShowRepeatTooltip] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    repeatPassword: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 8) {
      setError("Недостаточно символов в пароле");
      return;
    }
    if (form.password !== form.repeatPassword) {
      setError("Проблема: пароли не совпадают");
      return;
    }
    navigate("/home");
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
        maxWidth: 400,
        width: "100%",
        zIndex: 1,
        marginTop: 24
      }}>
        <div style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "#e5e5e5",
          color: "#bdbdbd",
          fontWeight: 700,
          fontSize: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 18px auto"
        }}>
          ИП
        </div>
        <div style={{
          fontWeight: 700,
          fontSize: 26,
          textAlign: "center",
          marginBottom: 24
        }}>
          Иван Петров
        </div>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 500, fontSize: 16 }}>Ваше имя <span style={{ color: "#21C15B" }}>*</span></label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Иван"
              style={{
                width: "100%",
                marginTop: 8,
                padding: "10px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                fontSize: 16
              }}
              required
            />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 500, fontSize: 16 }}>Ваша фамилия <span style={{ color: "#21C15B" }}>*</span></label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Петров"
              style={{
                width: "100%",
                marginTop: 8,
                padding: "10px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                fontSize: 16
              }}
              required
            />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 500, fontSize: 16 }}>E- mail <span style={{ color: "#21C15B" }}>*</span></label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@inbox.ru"
              style={{
                width: "100%",
                marginTop: 8,
                padding: "10px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                fontSize: 16
              }}
              required
            />
          </div>
          <div style={{ marginBottom: 18, position: "relative" }}>
            <label style={{ fontWeight: 500, fontSize: 16 }}>Пароль <span style={{ color: "#21C15B" }}>*</span></label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="********"
                style={{
                  width: "100%",
                  marginTop: 8,
                  padding: "10px 40px 10px 12px",
                  border: "1px solid #e0e0e0",
                  borderRadius: 8,
                  fontSize: 16
                }}
                required
              />
              <span
                style={{
                  position: "absolute",
                  right: 12,
                  top: 18,
                  cursor: "pointer",
                  color: "#bdbdbd"
                }}
                onClick={() => setShowPassword(!showPassword)}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                tabIndex={0}
              >
                {showPassword ? "закрыть" : "показать"}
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
                  Пароль должен состоять из 8 цифр<br />
                  и латинских строчных и заглавных символов
                </div>
              )}
            </div>
          </div>
          <div style={{ marginBottom: 28, position: "relative" }}>
            <label style={{ fontWeight: 500, fontSize: 16 }}>Повторите пароль <span style={{ color: "#21C15B" }}>*</span></label>
            <div style={{ position: "relative" }}>
              <input
                type={showRepeatPassword ? "text" : "password"}
                name="repeatPassword"
                value={form.repeatPassword}
                onChange={handleChange}
                placeholder="********"
                style={{
                  width: "100%",
                  marginTop: 8,
                  padding: "10px 40px 10px 12px",
                  border: "1px solid #e0e0e0",
                  borderRadius: 8,
                  fontSize: 16
                }}
                required
              />
              <span
                style={{
                  position: "absolute",
                  right: 12,
                  top: 18,
                  cursor: "pointer",
                  color: "#bdbdbd"
                }}
                onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                onMouseEnter={() => setShowRepeatTooltip(true)}
                onMouseLeave={() => setShowRepeatTooltip(false)}
                tabIndex={0}
              >
                {showRepeatPassword ? "закрыть" : "показать"}
              </span>
              {showRepeatTooltip && (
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
                  Повторите ваш пароль
                </div>
              )}
            </div>
            {error && (
              <div style={{ color: "red", fontSize: 15, marginTop: 6 }}>
                {error}
              </div>
            )}
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              background: "#21C15B",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontSize: 18,
              fontWeight: 500,
              padding: "14px 0",
              marginTop: 8,
              cursor: "pointer"
            }}
          >
            Войти
          </button>
        </form>
      </div>
    </div>
  );
};

export default Entrance;
