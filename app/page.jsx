
"use client";

import { useState } from "react";

const DANI_IMAGE =
  "https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp";

const menus = [
  { icon: "♡", name: "연애운", desc: "사랑은 언제 어디에?" },
  { icon: "▤", name: "금전운", desc: "돈이 들어올까?" },
  { icon: "☾", name: "종합운", desc: "앞으로의 운명은?" },
  { icon: "✧", name: "궁합", desc: "우리 잘 맞을까?" },
  { icon: "❀", name: "직업운", desc: "어떤 길이 좋을까?" },
  { icon: "♧", name: "인간관계", desc: "주변 사람들의 속마음" },
];

export default function Home() {
  const [category, setCategory] = useState("종합운");
  const [birth, setBirth] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState("여성");
  const [message, setMessage] = useState("");

  function startConsultation() {
    if (!birth) {
      setMessage("언니, 생년월일부터 알려줘야지! ♡");
      return;
    }

    setMessage(
      "좋아! 단이가 상담을 준비할게. 실제 사주 분석 기능은 다음 단계에서 연결할 거야."
    );
  }

  return (
    <main className="dani-page">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #170d2b;
          font-family: Arial, "Malgun Gothic", sans-serif;
        }

        button,
        input {
          font: inherit;
        }

        .dani-page {
          min-height: 100vh;
          overflow: hidden;
          color: #fff;
          background:
            radial-gradient(ellipse at 50% 25%, #8753b9 0%, transparent 42%),
            radial-gradient(ellipse at 10% 80%, #67428e 0%, transparent 35%),
            linear-gradient(180deg, #25113f, #4b286c 55%, #211333);
          position: relative;
        }

        .dani-page::before {
          content: "✦  ·  ✧    ⋆     ✧   ·   ✦     ⋆";
          position: absolute;
          inset: 100px 0 0;
          color: #f4d9ff;
          opacity: .35;
          font-size: 25px;
          letter-spacing: 35px;
          line-height: 110px;
          pointer-events: none;
          text-align: center;
        }

        .container {
          width: min(1180px, 92%);
          margin: auto;
          position: relative;
          z-index: 1;
        }

        .navbar {
          height: 78px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #ffffff30;
        }

        .brand {
          font-family: Georgia, serif;
          font-size: 29px;
          letter-spacing: 4px;
          color: #f4d7ff;
          text-shadow: 0 0 18px #e8aaff;
        }

        .nav-links {
          display: flex;
          gap: 38px;
          align-items: center;
          color: #f4e8ff;
          font-size: 15px;
        }

        .login {
          border: 1px solid #f0d4ff;
          padding: 10px 22px;
          border-radius: 30px;
          color: white;
          background: #ffffff10;
        }

        .hero {
          min-height: 520px;
          display: grid;
          grid-template-columns: 1fr 1.55fr 1fr;
          align-items: center;
          gap: 15px;
          padding-top: 25px;
        }

        .hero-copy h1 {
          font-size: clamp(32px, 4vw, 53px);
          line-height: 1.3;
          color: #ffe9ff;
          text-shadow: 0 0 22px #e8a6ff;
          margin: 0 0 18px;
        }

        .hero-copy p {
          color: #f1dfff;
          line-height: 1.9;
          font-size: 16px;
        }

        .main-button {
          display: inline-block;
          margin-top: 20px;
          padding: 16px 25px;
          border-radius: 40px;
          border: 2px solid #e8baff;
          color: #65318c;
          font-weight: bold;
          background: linear-gradient(120deg, #fff5ff, #dcb3ff);
          box-shadow: 0 0 25px #e6aaff99;
          cursor: pointer;
        }

        .character-area {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: 0;
        }

        .character-glow {
          position: absolute;
          width: 95%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: #d8a4ff55;
          filter: blur(65px);
        }

        .character {
          position: relative;
          width: 100%;
          max-width: 490px;
          height: 470px;
          object-fit: contain;
          filter: drop-shadow(0 0 25px #e6b5ff88);
        }

        .speech {
          align-self: center;
          padding: 24px 18px;
          border: 1px solid #f0caff;
          border-radius: 50%;
          background: #fff1ffdd;
          color: #713b98;
          text-align: center;
          line-height: 1.8;
          font-weight: bold;
          box-shadow: 0 0 25px #dbaaff66;
          transform: rotate(5deg);
        }

        .fortune-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 13px;
          margin: 10px 0 35px;
        }

        .fortune-card {
          min-height: 132px;
          padding: 17px 8px;
          border-radius: 19px;
          border: 1px solid #e7baff;
          background: linear-gradient(145deg, #fff0ff, #d9b5f5);
          color: #65368b;
          cursor: pointer;
          box-shadow: 0 0 16px #e9baff66;
          transition: .2s;
        }

        .fortune-card:hover,
        .fortune-card.selected {
          transform: translateY(-5px);
          background: linear-gradient(145deg, #ffffff, #c995f3);
          box-shadow: 0 0 28px #f1caff;
        }

        .fortune-icon {
          display: block;
          font-size: 30px;
          margin-bottom: 8px;
        }

        .fortune-card strong {
          display: block;
          font-size: 16px;
          margin-bottom: 7px;
        }

        .fortune-card small {
          font-size: 12px;
        }

        .form-area {
          max-width: 720px;
          margin: 35px auto 80px;
          padding: 30px 40px;
          border: 2px solid #f0caff;
          border-radius: 30px;
          background: linear-gradient(145deg, #fff0ffed, #e2c4f8ed);
          color: #66378b;
          box-shadow: 0 0 40px #d99bff66;
          text-align: center;
        }

        .form-area h2 {
          font-size: 26px;
          margin: 0 0 10px;
        }

        .form-area > p {
          font-size: 14px;
          margin-bottom: 22px;
        }

        .form-area input {
          width: 100%;
          padding: 15px 18px;
          margin: 7px 0;
          border-radius: 30px;
          border: 1px solid #d2a5ed;
          background: #fffaff;
          color: #67358e;
          outline: none;
        }

        .gender-row {
          display: flex;
          gap: 12px;
          margin-top: 12px;
        }

        .gender-row button {
          flex: 1;
          padding: 14px;
          border-radius: 30px;
          border: 1px solid #c99ae8;
          background: #fffaff;
          color: #75469a;
          cursor: pointer;
        }

        .gender-row button.active {
          color: white;
          background: linear-gradient(90deg, #c57ce9, #8b4ac2);
        }

        .submit-button {
          width: 75%;
          margin-top: 22px;
          padding: 16px;
          border: 0;
          border-radius: 35px;
          background: linear-gradient(90deg, #dba7ff, #8e43c5);
          color: white;
          font-weight: bold;
          font-size: 16px;
          box-shadow: 0 0 20px #9f55d988;
          cursor: pointer;
        }

        .result-message {
          margin-top: 18px;
          color: #713b98;
          font-weight: bold;
          line-height: 1.7;
        }

        .footer {
          padding: 25px;
          text-align: center;
          color: #d9b8ef;
          font-size: 12px;
          letter-spacing: 3px;
        }

        @media (max-width: 750px) {
          .nav-links {
            display: none;
          }

          .hero {
            grid-template-columns: 1fr;
            text-align: center;
            padding-top: 40px;
          }

          .character {
            height: auto;
            max-height: 420px;
          }

          .speech {
            max-width: 230px;
            margin: 0 auto 20px;
          }

          .fortune-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .form-area {
            padding: 25px 18px;
          }

          .submit-button {
            width: 100%;
          }
        }
      `}</style>

      <div className="container">
        <header className="navbar">
          <div className="brand">☾ DANI ✧</div>

          <nav className="nav-links">
            <span>홈</span>
            <span>운세상담</span>
            <span>이용안내</span>
            <span>FAQ</span>
          </nav>

          <button className="login">☆ 로그인</button>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <h1>
              단이의
              <br />
              운명 상담소
            </h1>
            <p>
              지금, 당신의 운명을
              <br />
              단이와 함께해요 ♡
            </p>
            <button
              className="main-button"
              onClick={() =>
                document
                  .getElementById("consultation")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              ✦ 지금 바로 상담 시작하기 ›
            </button>
          </div>

          <div className="character-area">
            <div className="character-glow" />
            <img
              className="character"
              src={DANI_IMAGE}
              alt="단이 원본 캐릭터"
            />
          </div>

          <div className="speech">
            안녕! ♡
            <br />
            난 단이야!
            <br />
            궁금한 게 있어?
            <br />
            언제든지 물어봐!
          </div>
        </section>

        <section className="fortune-grid">
          {menus.map((item) => (
            <button
              key={item.name}
              className={`fortune-card ${
                category === item.name ? "selected" : ""
              }`}
              onClick={() => setCategory(item.name)}
            >
              <span className="fortune-icon">{item.icon}</span>
              <strong>{item.name}</strong>
              <small>{item.desc}</small>
            </button>
          ))}
        </section>

        <section className="form-area" id="consultation">
          <h2>✧ 운명의 정보를 알려주세요 ✧</h2>
          <p>정확한 사주로 더 자세한 상담을 받을 수 있어요!</p>

          <input
            type="date"
            value={birth}
            onChange={(e) => setBirth(e.target.value)}
            aria-label="생년월일"
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-label="태어난 시간"
          />

          <div className="gender-row">
            {["여성", "남성"].map((item) => (
              <button
                key={item}
                className={gender === item ? "active" : ""}
                onClick={() => setGender(item)}
              >
                {item === "여성" ? "♀ " : "♂ "}
                {item}
              </button>
            ))}
          </div>

          <button className="submit-button" onClick={startConsultation}>
            ✧ 단이와 운명 상담 시작하기 ✧
          </button>

          {message && <div className="result-message">{message}</div>}
        </section>

        <footer className="footer">
          DANI'S SECRET FORTUNE · YOUR LITTLE DESTINY
        </footer>
      </div>
    </main>
  );
}
