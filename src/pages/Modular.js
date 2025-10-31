import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Modular = () => {
  const navigate = useNavigate();
  const location = useLocation();

  let videoUrl = "https://www.youtube.com/embed/hjbIlnv7Wtk";
  let title = "Видео по модульному ремонту";

  if (location.state && location.state.video === "cleaning") {
    videoUrl = "https://www.youtube.com/embed/gaydtP70ooU";
    title = "Видео по чистке от пыли";
  }
  if (location.state && location.state.video === "volume") {
    videoUrl = "https://www.youtube.com/embed/Pn4xqbblwYE";
    title = "Видео по замене кнопок громкости";
  }
  if (location.state && location.state.video === "homebutton") {
    videoUrl = "https://www.youtube.com/embed/QoY0N8oDbnE";
    title = "Видео по замене кнопки Home (домой)";
  }
  if (location.state && location.state.video === "faceid") {
    videoUrl = "https://www.youtube.com/embed/r9-epgr8VrY";
    title = "Видео по ремонту датчика Face ID";
  }
  if (location.state && location.state.video === "cable") {
    videoUrl = "https://www.youtube.com/embed/EwAyRWJFvto?start=26";
    title = "Видео по замене шлейфа";
  }
  if (location.state && location.state.video === "cable2") {
    videoUrl = "https://www.youtube.com/embed/Re1s7QHB64w";
    title = "Видео по замене шлейфа";
  }
  if (location.state && location.state.video === "touchid") {
    videoUrl = "https://www.youtube.com/embed/6wBtyL0quZ4";
    title = "Видео по ремонту сканера отпечатков Touch ID";
  }
  if (location.state && location.state.video === "jack") {
    videoUrl = "https://www.youtube.com/embed/hd6QOh77tME";
    title = "Видео по замене разъема наушников";
  }
  if (location.state && location.state.video === "wifi") {
    videoUrl = "https://www.youtube.com/embed/xdDJLYw3mgE?start=5";
    title = "Видео по замене Wi-Fi модуля";
  }
  if (location.state && location.state.video === "poweric") {
    videoUrl = "https://www.youtube.com/embed/F65bB6EXRaQ";
    title = "Видео по замене контроллера цепи питания";
  }
  if (location.state && location.state.video === "u7u2") {
    videoUrl = "https://www.youtube.com/embed/tJQsBGrJIsE";
    title = "Видео по замене контроллера питания U7 (U2)";
  }
  if (location.state && location.state.video === "appleid") {
    videoUrl = "https://www.youtube.com/embed/yV20g3IK6Ec";
    title = "Видео по снятию пароля Apple id";
  }
  if (location.state && location.state.video === "truetone") {
    videoUrl = "https://www.youtube.com/embed/vmJtcZUUdRg";
    title = "Видео по восстановлению True Tone";
  }
  if (location.state && location.state.video === "restoreinfo") {
    videoUrl = "https://www.youtube.com/embed/k6MB7kwA3X0";
    title = "Видео по восстановлению информации";
  }
  if (location.state && location.state.video === "diagnostic") {
    videoUrl = "https://www.youtube.com/embed/5CCU4RBqfRY";
    title = "Видео по диагностике";
  }

  return (
    <div style={{ minHeight: "80vh", padding: "32px" }}>
      <div
        style={{
          color: "#bdbdbd",
          fontSize: 15,
          marginBottom: 24,
          cursor: "pointer",
          alignSelf: "flex-start"
        }}
      >
        <span
          style={{ color: "#21C15B", textDecoration: "none" }}
          onClick={() => navigate("/types")}
        >
          Виды работ
        </span>
        &nbsp; &gt; &nbsp;
        <span style={{ color: "#23223A" }}>Видео</span>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div>
          <h2 style={{ textAlign: "center", marginBottom: 24 }}>{title}</h2>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <iframe
              width="560"
              height="315"
              src={videoUrl}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modular;
