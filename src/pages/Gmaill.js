import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useLang, translations, LanguageSwitcher } from "../lang";
import "./App.css";

const Gmaill = () => {
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [touched, setTouched] = useState(false);
  const [total, setTotal] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardDate, setCardDate] = useState("");
  const [cardCVC, setCardCVC] = useState("");
  const [mbankPhone, setMbankPhone] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, setLang } = useLang();

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const sum = cart.reduce((acc, item) => {
      const price = Number(String(item.price).replace(/[^\d]/g, ""));
      return acc + (isNaN(price) ? 0 : price);
    }, 0);
    const add = location.state?.total || 0;
    setTotal(sum + add);
  }, [location.state]);

  const handleBuy = (e) => {
    e.preventDefault();
    setTouched(true);
    if (city && date && time) {
      if (paymentMethod === "card" && (!cardNumber || !cardName || !cardDate || !cardCVC)) {
        return;
      }
      if (paymentMethod === "mbank" && !mbankPhone) {
        return;
      }
      setShowSuccess(true);
    }
  };

  return (
    <>
      {showSuccess && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, width: "100vw", height: "100vh",
          background: "rgba(0,0,0,0.35)",
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column"
        }}>
          <button
            onClick={() => setShowSuccess(false)}
            style={{
              position: "fixed",
              top: 32,
              right: 40,
              background: "transparent",
              border: "none",
              fontSize: 36,
              color: "#333",
              cursor: "pointer",
              zIndex: 10002,
              lineHeight: 1
            }}
            aria-label="Close"
          >
            &times;
          </button>
          {/* Новый салют: взлет + взрыв + блестки */}
          <div style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
            overflow: "hidden",
            zIndex: 10000
          }}>
            {[...Array(7)].map((_, i) => (
              <Firework key={i} index={i} />
            ))}
          </div>
          {/* Сообщение */}
          <div style={{
            background: "#fff",
            borderRadius: 16,
            padding: "40px 60px",
            boxShadow: "0 4px 32px #0002",
            fontSize: 32,               
            fontWeight: 700,
            color: "#21C15B",
            zIndex: 10001,
            textAlign: "center"
          }}>
            {lang === "ru" ? "Ваш заказ оформлен!" : "Your order has been placed!"}
          </div>
        </div>
      )}
      <LanguageSwitcher lang={lang} setLang={setLang} />
      <div style={{ color: "#bdbdbd", fontSize: 15, margin: "32px 0 24px 32px" }}>
        <span
          style={{ color: "#21C15B", textDecoration: "none", cursor: "pointer" }}
          onClick={() => navigate("/home")}
        >
          {translations[lang].main}
        </span>
        &nbsp; &gt; &nbsp;
        <Link to="/blog" style={{ color: "#21C15B", textDecoration: "none" }}>{translations[lang].cart}</Link>
        &nbsp; &gt; &nbsp;
        <span style={{ color: "#23223A" }}>{translations[lang].delivery}</span>
      </div>
      <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 8 }}>
        <form
          onSubmit={handleBuy}
          style={{
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 2px 8px #f3f3f3",
            padding: 32,
            minWidth: 340,
            display: "flex",
            flexDirection: "column",
            gap: 24
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 12 }}>
            {translations[lang].buy} {translations[lang].cart}: {total.toLocaleString()} сом
          </div>
          <div>
            <label style={{ fontWeight: 500, fontSize: 16 }}>{translations[lang].delivery} {translations[lang].contactsTitle}</label>
            <input
              type="text"
              placeholder="КЫРГЫЗСТАН"
              value={city}
              onChange={e => setCity(e.target.value)}
              style={{
                width: "100%",
                marginTop: 8,
                padding: "10px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: 6,
                fontSize: 16
              }}
            />
            {touched && !city && <div style={{ color: "red", fontSize: 13, marginTop: 4 }}>{lang === "ru" ? "Укажите город" : "Enter city"}</div>}
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontWeight: 500, fontSize: 16 }}>{lang === "ru" ? "Адрес" : "Address"}</label>
              <input
                type="text"
                value={date}
                onChange={e => setDate(e.target.value)}
                placeholder={lang === "ru" ? "Введите адрес доставки" : "Enter delivery address"}
                style={{
                  width: "100%",
                  marginTop: 8,
                  padding: "10px 12px",
                  border: "1px solid #e0e0e0",
                  borderRadius: 6,
                  fontSize: 16
                }}
              />
              {touched && !date && <div style={{ color: "red", fontSize: 13, marginTop: 4 }}>{lang === "ru" ? "Укажите адрес" : "Enter address"}</div>}
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontWeight: 500, fontSize: 16 }}>{lang === "ru" ? "Время" : "Time"}</label>
              <select
                value={time}
                onChange={e => setTime(e.target.value)}
                style={{
                  width: "100%",
                  marginTop: 8,
                  padding: "10px 12px",
                  border: "1px solid #e0e0e0",
                  borderRadius: 6,
                  fontSize: 16
                }}
              >
                <option value="">{lang === "ru" ? "Выберите время" : "Select time"}</option>
                <option value="18:00-21:00">{lang === "ru" ? "с 18:00 до 21:00" : "18:00 to 21:00"}</option>
                <option value="12:00-15:00">{lang === "ru" ? "с 12:00 до 15:00" : "12:00 to 15:00"}</option>
                <option value="09:00-12:00">{lang === "ru" ? "с 09:00 до 12:00" : "09:00 to 12:00"}</option>
              </select>
              {touched && !time && <div style={{ color: "red", fontSize: 13, marginTop: 4 }}>{lang === "ru" ? "Укажите время" : "Enter time"}</div>}
            </div>
          </div>
        </form>
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 2px 8px #f3f3f3",
            padding: 32,
            minWidth: 320,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div style={{ fontSize: 16, color: "#888" }}>
            {lang === "ru"
              ? "Стоимость доставки если при заказе от 20 000сом"
              : "Delivery is free for orders over 20,000 som"}
          </div>
          <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 12 }}>
            {lang === "ru" ? "Бесплатно" : "Free"}
          </div>
          {/* Способ оплаты */}
          <div style={{ marginTop: 24, textAlign: "center", width: "100%" }}>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>
              {lang === "ru" ? "Способ оплаты:" : "Payment method:"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
              <label style={{ cursor: "pointer" }}>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                  style={{ marginRight: 8 }}
                />
                {lang === "ru" ? "Наличными" : "Cash"}
              </label>
              <label style={{ cursor: "pointer" }}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  style={{ marginRight: 8 }}
                />
                {lang === "ru" ? "Картой" : "Card"}
              </label>
              <label style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
                <input
                  type="radio"
                  name="payment"
                  value="mbank"
                  checked={paymentMethod === "mbank"}
                  onChange={() => setPaymentMethod("mbank")}
                  style={{ marginRight: 8 }}
                />
                <span style={{ marginRight: 8 }}>{lang === "ru" ? "МБанк" : "MBank"}</span>
                <a href="https://mbank.kg/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block" }}>
                  <img
                    src={require("../assets/mbank-foto-large-webp.webp")}
                    alt="MBank"
                    style={{ width: 40, height: 'auto', cursor: "pointer", verticalAlign: "middle" }}
                  />
                </a>
              </label>
            </div>
            {/* Если выбран способ оплаты "Картой", показываем поля для карты */}
            {paymentMethod === "card" && (
              <div style={{ marginTop: 16, width: "100%" }}>
                <div style={{ marginBottom: 8, fontWeight: 500 }}>
                  {lang === "ru" ? "Данные карты" : "Card details"}
                </div>
                <input
                  type="text"
                  placeholder={lang === "ru" ? "Номер карты" : "Card number"}
                  value={cardNumber}
                  onChange={e => setCardNumber(e.target.value)}
                  style={{
                    width: "100%",
                    marginBottom: 8,
                    padding: "10px 12px",
                    border: "1px solid #e0e0e0",
                    borderRadius: 6,
                    fontSize: 16
                  }}
                  maxLength={19}
                />
                <input
                  type="text"
                  placeholder={lang === "ru" ? "Имя владельца" : "Cardholder name"}
                  value={cardName}
                  onChange={e => setCardName(e.target.value)}
                  style={{
                    width: "100%",
                    marginBottom: 8,
                    padding: "10px 12px",
                    border: "1px solid #e0e0e0",
                    borderRadius: 6,
                    fontSize: 16
                  }}
                />
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    type="text"
                    placeholder={lang === "ru" ? "MM/YY" : "MM/YY"}
                    value={cardDate}
                    onChange={e => setCardDate(e.target.value)}
                    style={{
                      flex: 1,
                      marginBottom: 8,
                      padding: "10px 12px",
                      border: "1px solid #e0e0e0",
                      borderRadius: 6,
                      fontSize: 16
                    }}
                    maxLength={5}
                  />
                  <input
                    type="text"
                    placeholder="CVC"
                    value={cardCVC}
                    onChange={e => setCardCVC(e.target.value)}
                    style={{
                      flex: 1,
                      marginBottom: 8,
                      padding: "10px 12px",
                      border: "1px solid #e0e0e0",
                      borderRadius: 6,
                      fontSize: 16
                    }}
                    maxLength={4}
                  />
                </div>
                {touched && (!cardNumber || !cardName || !cardDate || !cardCVC) && (
                  <div style={{ color: "red", fontSize: 13, marginTop: 4 }}>
                    {lang === "ru"
                      ? "Пожалуйста, заполните все данные карты"
                      : "Please fill in all card details"}
                  </div>
                )}
              </div>
            )}
            {/* Если выбран способ оплаты "МБанк", показываем поле для телефона */}
            {paymentMethod === "mbank" && (
              <div style={{ marginTop: 16, width: "100%" }}>
                <div style={{ marginBottom: 8, fontWeight: 500 }}>
                  {lang === "ru" ? "Номер телефона для МБанк" : "Phone number for MBank"}
                </div>
                <input
                  type="tel"
                  placeholder={lang === "ru" ? "Введите номер телефона" : "Enter phone number"}
                  value={mbankPhone}
                  onChange={e => setMbankPhone(e.target.value)}
                  style={{
                    width: "100%",
                    marginBottom: 8,
                    padding: "10px 12px",
                    border: "1px solid #e0e0e0",
                    borderRadius: 6,
                    fontSize: 16
                  }}
                  maxLength={20}
                />
                {touched && !mbankPhone && (
                  <div style={{ color: "red", fontSize: 13, marginTop: 4 }}>
                    {lang === "ru"
                      ? "Пожалуйста, введите номер телефона для МБанк"
                      : "Please enter phone number for MBank"}
                  </div>
                )}
              </div>
            )}
          </div>
          <button
            onClick={handleBuy}
            style={{
              background: "#21C15B",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontSize: 18,
              fontWeight: 500,
              padding: "14px 40px",
              cursor: "pointer",
              width: "100%",
              marginBottom: 8,
              marginTop: 16
            }}
          >
            {translations[lang].buy}
          </button>
          <div style={{ color: "#888", fontSize: 15, textAlign: "center" }}>
            {lang === "ru"
              ? "Оплата онлайн, картой или наличными при получении"
              : "Pay online, by card or cash on delivery"}
          </div>
          {touched && (
            (!city || !date || !time) ||
            (paymentMethod === "card" && (!cardNumber || !cardName || !cardDate || !cardCVC)) ||
            (paymentMethod === "mbank" && !mbankPhone)
          ) && (
            <div style={{ color: "red", fontSize: 14, marginTop: 8 }}>
              {lang === "ru"
                ? "Пожалуйста, заполните все поля для оформления заказа"
                : "Please fill in all fields to place your order"}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Gmaill;

// Новый компонент салюта — взлет, взрыв и блестки
function Firework({ index }) {
  const left = 10 + index * 12 + Math.random() * 5;
  const color = `hsl(${index * 50 + Math.random() * 30},90%,60%)`;
  const delay = index * 0.25;
  const sparkleCount = 18;
  const launchHeight = 75;

  return (
    <span
      style={{
        position: "absolute",
        left: `calc(${left}% - 2px)`,
        bottom: 0,
        width: 0,
        height: 0,
        zIndex: 10000,
        animation: `firework-launch 1.2s ${delay}s cubic-bezier(.5,0,.5,1) forwards`,
        "--firework-y": `-${launchHeight}vh`
      }}
    >
      {/* Траектория взлета */}
      <span
        style={{
          display: "block",
          width: 4,
          height: "80vh",
          background: color,
          borderRadius: 2,
          marginLeft: -2,
          marginBottom: "-80vh",
          opacity: 0.7,
          animation: `trail-fade 1.2s ${delay}s linear forwards`
        }}
      />
      {/* "Огонёк" на кончике взлета */}
      <span
        style={{
          display: "block",
          width: 12,
          height: 12,
          background: "#fffbe6",
          borderRadius: "50%",
          boxShadow: `0 0 16px 4px ${color}`,
          marginLeft: -6,
          marginBottom: -6,
          opacity: 0.9,
          animation: `firework-tip 1.2s ${delay}s linear forwards`
        }}
      />
      {/* Взрыв и блестки */}
      <span
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: 0,
          height: 0,
          // Взрыв появляется только после взлета, и блестки вылетают из центра
          animation: `firework-explode 1s ${delay + 1.2}s cubic-bezier(.5,0,.5,1) forwards`
        }}
      >
        {/* Блестки появляются из центра после взлета */}
        {[...Array(sparkleCount)].map((_, j) => {
          const angle = (360 / sparkleCount) * j;
          return (
            <span
              key={j}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${color}, #fff 80%)`,
                boxShadow: `0 0 12px 2px #fff, 0 0 24px 4px ${color}`,
                opacity: 0.9,
                transform: `rotate(${angle}deg) translateY(0) scale(0.5)`,
                animation: `sparkle 1.1s ${delay + 1.2}s cubic-bezier(.5,0,.5,1) forwards`,
                "--sparkle-angle": `${angle}deg`
              }}
            />
          );
        })}
      </span>
    </span>
  );
}

/*
Добавьте в ваш App.css:

@keyframes firework-launch {
  0% { transform: translateY(0); opacity: 1; }
  80% { transform: translateY(var(--firework-y, -75vh)); opacity: 1; }
  100% { transform: translateY(var(--firework-y, -75vh)); opacity: 0; }
}
@keyframes firework-explode {
  0% { opacity: 0; }
  10% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes sparkle {
  0% { opacity: 0; transform: scale(0.5) rotate(var(--sparkle-angle, 0deg)) translateY(-10px);}
  10% { opacity: 1; }
  80% { opacity: 1; filter: brightness(2) drop-shadow(0 0 8px #fff);}
  100% { opacity: 0; transform: scale(1.2) rotate(var(--sparkle-angle, 0deg)) translateY(-60px);}
}
@keyframes trail-fade {
  0% { opacity: 0.7; }
  100% { opacity: 0; }
}
@keyframes firework-tip {
  0% { opacity: 0.9; }
  80% { opacity: 0.9; }
  100% { opacity: 0; }
}
*/



