import React from "react";
import { Link, useNavigate } from "react-router-dom";
import img from "../assets/Frame 78 (1).svg";
import img2 from "../assets/Frame 78 (2).svg";
import img3 from "../assets/image 196.svg"; 
import img4 from "../assets/image 198.svg"

const discounts = [
  {
    title: "Xiaomi Redmi черный",
    image: img,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "Xiaomi Redmi черный",
    image: img,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "Xiaomi Redmi черный",
    image: img,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "Xiaomi Redmi черный",
    image: img,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
];

const discounts2 = [
  {
    title: "TV",
    image: img2,
    oldPrice: "40 000 сом",
    newPrice: "20 000 сом",
    discount: "-50%"
  },
  {
    title: "TV",
    image: img2,
    oldPrice: "40 000 сом",
    newPrice: "20 000 сом",
    discount: "-50%"
  },
  {
    title: "TV",
    image: img2,
    oldPrice: "40 000 сом",
    newPrice: "20 000 сом",
    discount: "-50%"
  },
  {
    title: "TV",
    image: img2,
    oldPrice: "40 000 сом",
    newPrice: "20 000 сом",
    discount: "-50%"
  }
];

const discounts3 = [
  {
    title: "AirPods Pro",
    image: img3,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "AirPods Pro",
    image: img3,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "AirPods Pro",
    image: img3,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "AirPods Pro",
    image: img3,
    oldPrice: "20 000  сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  }
];

const discounts4 = [
  {
    title: "Watch",
    image: img4,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "Watch",
    image: img4,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "Watch",
    image: img4,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  },
  {
    title: "Watch",
    image: img4,
    oldPrice: "20 000 сом",
    newPrice: "10 000 сом",
    discount: "-50%"
  }
];

const Discounts = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <div style={{ color: "#bdbdbd", fontSize: 15, textAlign: "left", margin: "0 0 24px 0" }}>
        <Link to="/home" style={{ color: "#21C15B", textDecoration: "none" }}>Главная</Link>
        &nbsp; &gt; &nbsp;
        <span style={{ color: "#23223A" }}>Скидки</span>
      </div>
      <h1>Скидки и акции</h1>
      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 24,
        marginTop: 32
      }}>
        {discounts.map((item, idx) => (
          <div key={idx} style={{
            background: "#fff",
            borderRadius: 14,
            boxShadow: "0 2px 12px #f3f3f3",
            padding: 32,
            minWidth: 260,
            maxWidth: 260,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <img
              src={item.image}
              alt="Скидка"
              style={{ width: 90, height: 90, marginBottom: 18, borderRadius: 8, objectFit: "cover" }}
            />
            <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 10, color: "#23223A" }}>
              {item.title}
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={{
                textDecoration: "line-through",
                color: "#bdbdbd",
                fontSize: 18,
                marginRight: 8
              }}>
                {item.oldPrice}
              </span>
              <span style={{
                color: "#21C15B",
                fontWeight: 700,
                fontSize: 22
              }}>
                {item.newPrice}
              </span>
            </div>
            <div style={{ color: "#ff914d", fontWeight: 600, fontSize: 18, marginBottom: 18 }}>
              {item.discount}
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
              onClick={() => navigate("/gmaill")}
            >
              Купить
            </button>
          </div>
        ))}
      </div>
      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 24,
        marginTop: 32
      }}>
        {discounts2.map((item, idx) => (
          <div key={idx} style={{
            background: "#fff",
            borderRadius: 14,
            boxShadow: "0 2px 12px #f3f3f3",
            padding: 32,
            minWidth: 260,
            maxWidth: 260,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <img
              src={item.image}
              alt="Скидка"
              style={{ width: 90, height: 90, marginBottom: 18, borderRadius: 8, objectFit: "cover" }}
            />
            <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 10, color: "#23223A" }}>
              {item.title}
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={{
                textDecoration: "line-through",
                color: "#bdbdbd",
                fontSize: 18,
                marginRight: 8
              }}>
                {item.oldPrice}
              </span>
              <span style={{
                color: "#21C15B",
                fontWeight: 700,
                fontSize: 22
              }}>
                {item.newPrice}
              </span>
            </div>
            <div style={{ color: "#ff914d", fontWeight: 600, fontSize: 18, marginBottom: 18 }}>
              {item.discount}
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
              onClick={() => navigate("/gmaill")}
            >
              Купить
            </button>
          </div>
        ))}
      </div>
      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 24,
        marginTop: 32
      }}>
        {discounts3.map((item, idx) => (
          <div key={idx} style={{
            background: "#fff",
            borderRadius: 14,
            boxShadow: "0 2px 12px #f3f3f3",
            padding: 32,
            minWidth: 260,
            maxWidth: 260,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <img
              src={item.image}
              alt="Скидка"
              style={{ width: 90, height: 90, marginBottom: 18, borderRadius: 8, objectFit: "cover" }}
            />
            <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 10, color: "#23223A" }}>
              {item.title}
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={{
                textDecoration: "line-through",
                color: "#bdbdbd",
                fontSize: 18,
                marginRight: 8
              }}>
                {item.oldPrice}
              </span>
              <span style={{
                color: "#21C15B",
                fontWeight: 700,
                fontSize: 22
              }}>
                {item.newPrice}
              </span>
            </div>
            <div style={{ color: "#ff914d", fontWeight: 600, fontSize: 18, marginBottom: 18 }}>
              {item.discount}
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
              onClick={() => navigate("/gmaill")}
            >
              Купить
            </button>
          </div>
        ))}
      </div>
      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 24,
        marginTop: 32
      }}>
        {discounts4.map((item, idx) => (
          <div key={idx} style={{
            background: "#fff",
            borderRadius: 14,
            boxShadow: "0 2px 12px #f3f3f3",
            padding: 32,
            minWidth: 260,
            maxWidth: 260,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <img
              src={item.image}
              alt="Скидка"
              style={{ width: 90, height: 90, marginBottom: 18, borderRadius: 8, objectFit: "cover" }}
            />
            <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 10, color: "#23223A" }}>
              {item.title}
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={{
                textDecoration: "line-through",
                color: "#bdbdbd",
                fontSize: 18,
                marginRight: 8
              }}>
                {item.oldPrice}
              </span>
              <span style={{
                color: "#21C15B",
                fontWeight: 700,
                fontSize: 22
              }}>
                {item.newPrice}
              </span>
            </div>
            <div style={{ color: "#ff914d", fontWeight: 600, fontSize: 18, marginBottom: 18 }}>
              {item.discount}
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
              onClick={() => navigate("/gmaill")}
            >
              Купить
            </button>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 40, color: "#888", fontSize: 16 }}>
        Здесь вы найдете информацию о скидках и специальных предложениях для новых клиентов.
      </p>
    </div>
  );
};

export default Discounts;