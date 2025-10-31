import React from "react";
import { useNavigate } from "react-router-dom";

const works = [
  {
    title: "Модульный ремонт",
    color: "#00C65E",
    items: [
      { label: "Замена блока питания", link: "/modular" },
      { label: "Чистка от пыли", link: "/modular", state: { video: "cleaning" } },
      { label: "Замена кнопок громкости", link: "/modular", state: { video: "volume" } },
      { label: "Замена кнопки Home (домой)", link: "/modular", state: { video: "homebutton" } }
    ]
  },
  {
    title: "Аппаратный ремонт",
    color: "#FFA800",
    items: [
      { label: "Ремонт датчика Face ID", link: "/modular", state: { video: "faceid" } },
      { label: "Замена шлейфа", link: "/modular", state: { video: "cable" } },
      { label: "Ремонт сканера отпечатков Touch ID", link: "/modular", state: { video: "touchid" } },
      { label: "Замена разъема наушников", link: "/modular", state: { video: "jack" } }
    ]
  },
  {
    title: "Компонентный ремонт",
    color: "#00C65E",
    items: [
      { label: "Замена Wi-Fi модуля", link: "/modular", state: { video: "wifi" } },
      { label: "Замена шлейфа", link: "/modular", state: { video: "cable2" } },
      { label: "Замена контроллера цепи питания", link: "/modular", state: { video: "poweric" } },
      { label: "Замена контроллера питания U7 (U2)", link: "/modular", state: { video: "u7u2" } }
    ]
  },
  {
    title: "Программный ремонт",
    color: "#21C15B",
    items: [
      { label: "Снятие пароля Apple id", link: "/modular", state: { video: "appleid" } },
      { label: "Восстановление True Tone", link: "/modular", state: { video: "truetone" } },
      { label: "Восстановление информации", link: "/modular", state: { video: "restoreinfo" } },
      { label: "Диагностика", link: "/modular", state: { video: "diagnostic" } }
    ]
  }
];

const reviews = [
  {
    name: "Юрий",
    date: "16.05.2025",
    text: "У меня сломался моноблок. Обзвонил много сервисов. Остановился на Dily и не прогадал. Порадовали сроки диагностики и ремонта. Отдал, через день получил, оказался перетерт шлейф. Спасибо!"
  },
  {
    name: "Иван",
    date: "18.01.2024",
    text: "У меня сломался моноблок. Обзвонил много сервисов. Остановился на Dily и не прогадал. Порадовали сроки диагностики и ремонта. Отдал, через день получил, оказался перетерт шлейф. Спасибо!"
  },
  {
    name: "Елена",
    date: "12.04.2025",
    text: "Спасибо, все сделали очень быстро и качественно"
  },
  {
    name: "Матвей",
    date: "20.03.2024",
    text: "Спасибо, все сделали очень быстро и качественно"
  },
  {
    name: "Дмитрий",
    date: "25.12.2024",
    text: "Спасибо, все сделали очень быстро и качественно"
  }
];

const Types = () => {
  const navigate = useNavigate();
  return (
    <div style={{ background: "#fafbfc", minHeight: "100vh", padding: "0 0 40px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", paddingTop: 32 }}>
        <div
          style={{
            color: "#bdbdbd",
            fontSize: 15,
            margin: "0 0 24px 0",
            cursor: "pointer",
            alignSelf: "flex-start"
          }}
          onClick={() => navigate("/home")}
        >
          Главная &nbsp; &gt; &nbsp; <span style={{ color: "#23223A" }}>Виды работ</span>
        </div>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ color: "#00C65E", fontWeight: 700, fontSize: 32, marginBottom: 8 }}>
            Узнайте стоимость ремонта онлайн
          </h1>
          <div
            style={{ fontSize: 18, color: "#23223A", marginBottom: 24,  }}
          >
            И получите скидку 5%
          </div>
          <button
            style={{
              background: "#21C15B",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontSize: 18,
              fontWeight: 500,
              padding: "14px 40px",
              cursor: "pointer"
            }}
            onClick={() => window.open("https://911.kg/", "_blank")}
          >
            Узнать
          </button>
        </div>
        <h2 style={{ fontWeight: 700, fontSize: 26, marginBottom: 24, textAlign: "center" }}>Виды работ</h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          justifyContent: "center",
          marginBottom: 48
        }}>
          {works.map((work, idx) => (
            <div key={idx} style={{
              background: "#fff",
              borderRadius: 16,
              boxShadow: "0 2px 12px #f3f3f3",
              padding: 28,
              minWidth: 240,
              maxWidth: 260,
              textAlign: "left",
              flex: "1 1 220px"
            }}>
              <div style={{ color: work.color, fontWeight: 700, fontSize: 18, marginBottom: 12 }}>
                {work.title}
              </div>
              <ul style={{ paddingLeft: 18, margin: 0, color: "#23223A", fontSize: 15 }}>
                {work.items.map((item, i) =>
                  typeof item === "object" && item.link ? (
                    <li key={i} style={{ marginBottom: 6 }}>
                      <span
                        style={{ color: "#21C15B", cursor: "pointer", textDecoration: "underline" }}
                        onClick={() => item.state ? navigate(item.link, { state: item.state }) : navigate(item.link)}
                      >
                        {item.label}
                      </span>
                    </li>
                  ) : (
                    <li key={i} style={{ marginBottom: 6 }}>{item}</li>
                  )
                )}
              </ul>
              <div style={{ textAlign: "right", marginTop: 12 }}>
                <span style={{
                  display: "inline-block",
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "#f3f3f3",
                  color: "#21C15B",
                  fontWeight: 700,
                  fontSize: 22,
                  lineHeight: "32px",
                  textAlign: "center",
                  cursor: "pointer"
                }}>
                  &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
        <h2 style={{ fontWeight: 700, fontSize: 26, marginBottom: 24, textAlign: "center" }}>Нам доверяют</h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          justifyContent: "center"
        }}>
          {reviews.map((review, idx) => (
            <div key={idx} style={{
              background: "#fff",
              borderRadius: 16,
              boxShadow: "0 2px 12px #f3f3f3",
              padding: 24,
              minWidth: 240,
              maxWidth: 320,
              marginBottom: 16
            }}>
              <div style={{ color: "#23223A", fontSize: 15, marginBottom: 12 }}>
                {review.text}
              </div>
              <div style={{ display: "flex", alignItems: "center", color: "#bdbdbd", fontSize: 14 }}>
                <span style={{ fontWeight: 600, color: "#21C15B", marginRight: 8 }}>{review.name}</span>
                <span>{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Types;