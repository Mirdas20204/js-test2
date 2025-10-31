import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Star = ({ filled, onClick }) => (
  <span
    onClick={onClick}
    style={{
      cursor: "pointer",
      color: filled ? "#FFC107" : "#E0E0E0",
      fontSize: 32
    }}
  >
    ★
  </span>
);

const Reviews = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Пожалуйста, выберите рейтинг.");
      return;
    }
    setSubmitted(true);
    // Можно добавить отправку на сервер здесь
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#fafbfc",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <div
        style={{ color: "#00C65E", fontSize: 15, alignSelf: "flex-start", margin: "32px 0 0 32px", cursor: "pointer" }}
        onClick={() => navigate("/home")}
      >
        Главная &nbsp; &gt; &nbsp;
        <span style={{ color: "#23223A" }}>Отзывы</span>
      </div>

      {!submitted ? (
        <form
          onSubmit={handleSubmit}
          style={{
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 2px 8px #f3f3f3",
            padding: 40,
            marginTop: 24,
            minWidth: 480,
            maxWidth: 600,
            width: "100%"
          }}
        >
          <h1 style={{ fontWeight: 700, fontSize: 36, marginBottom: 12, textAlign: "center" }}>Оставить отзыв</h1>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} filled={i <= rating} onClick={() => setRating(i)} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontWeight: 500, fontSize: 16 }}>Имя</label>
              <input
                type="text"
                placeholder="Петров Петр"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
            <div style={{ flex: 1 }}>
              <label style={{ fontWeight: 500, fontSize: 16 }}>E-mail</label>
              <input
                type="email"
                placeholder="name@inbox.ru"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontWeight: 500, fontSize: 16 }}>Оставить отзыв</label>
            <textarea
              placeholder="Отзыв"
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{
                width: "100%",
                marginTop: 8,
                padding: "10px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                fontSize: 16,
                minHeight: 80,
                resize: "vertical"
              }}
              required
            />
          </div>
          <button
            type="submit"
            style={{
              background: "#21C15B",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              fontSize: 18,
              fontWeight: 500,
              padding: "14px 0",
              width: 180,
              marginTop: 8,
              cursor: "pointer"
            }}
          >
            Отправить
          </button>
        </form>
      ) : (
        <div style={{
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 2px 8px #f3f3f3",
          padding: 40,
          marginTop: 48,
          minWidth: 480,
          maxWidth: 600,
          width: "100%",
          textAlign: "center",
          fontSize: 22,
          color: "#21C15B",
          fontWeight: 600
        }}>
          Спасибо за отзыв!
        </div>
      )}
    </div>
  );
};

export default Reviews;
