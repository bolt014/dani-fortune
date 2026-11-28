
"use client";

import { useState } from "react";

const base = "https://raw.githubusercontent.com/bolt014/dani-fortune/main";

export default function Home() {
  const [birth, setBirth] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState("");
  const [calendar, setCalendar] = useState("양력");
  const [selected, setSelected] = useState("종합운");

  const fortunes = [
    { icon: "♡", title: "연애운", desc: "사랑과 인연의 흐름" },
    { icon: "₩", title: "금전운", desc: "돈과 재물의 기운" },
    { icon: "✧", title: "직업운", desc: "일과 성공의 방향" },
    { icon: "☯", title: "궁합", desc: "두 사람의 인연 분석" },
  ];

  return (
    <main className="page">
      <div className="stars" />
      <div className="moon" />
      <div className="glow glow1" />
      <div className="glow glow2" />

      <header className="header">
        <div className="logo">✦ SECRET FORTUNE ✦</div>
        <div className="header-tag">THE HIDDEN WORLD OF DESTINY</div>
      </header>

      <section className="hero">
        <div className="eyebrow">✧ 당신만을 위한 운명의 공간 ✧</div>

        <h1>
          단이의
          <br />
          <span>비밀 상담소</span>
        </h1>

        <p className="subtitle">
          아무에게도 말하지 못했던 이야기,
          <br />
          오늘은 단이에게 털어놔 봐.
        </p>

        <div className="character-wrap">
          <div className="magic-ring" />
          <div className="ring ring2" />
          <div className="sparkle s1">✦</div>
          <div className="sparkle s2">✧</div>
          <div className="sparkle s3">✦</div>
          <div className="sparkle s4">✧</div>

          <img
            className="dani"
            src={`${base}/%EB%8B%A8%EC%9D%B4.webp`}
            alt="단이"
          />

          <div className="crystal">🔮</div>
        </div>

        <div className="speech">
          <span className="speech-label">DANI'S MESSAGE</span>
          <p>
            어라? 드디어 왔네, 언니 ♡
            <br />
            좋은 말만 해주진 않을 거야.
            <br />
            그래도 네 운명은 제대로 봐줄게.
          </p>
        </div>

        <div className="scroll-hint">
          <span>YOUR DESTINY BEGINS HERE</span>
          <div>↓</div>
        </div>
      </section>

      <section className="fortune-section">
        <div className="section-label">✦ DISCOVER YOUR DESTINY ✦</div>
        <h2>어떤 이야기가 궁금해?</h2>
        <p className="section-desc">
          지금 네 마음이 향하는 운명을 선택해 봐.
        </p>

        <div className="fortune-grid">
          {fortunes.map((item) => (
            <button
              key={item.title}
              className={`fortune-card ${
                selected === item.title ? "active" : ""
              }`}
              onClick={() => setSelected(item.title)}
            >
              <span className="fortune-icon">{item.icon}</span>
              <strong>{item.title}</strong>
              <small>{item.desc}</small>
            </button>
          ))}
        </div>

        <div className="section-label form-label">
          ✧ YOUR BIRTH INFORMATION ✧
        </div>
        <h2>운명의 정보를 알려줘</h2>
        <p className="section-desc">
          정확한 사주 분석을 위한 기본 정보야.
        </p>

        <div className="form-card">
          <label>생년월일</label>
          <input
            type="date"
            value={birth}
            onChange={(e) => setBirth(e.target.value)}
          />

          <label>태어난 시간</label>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
          >
            <option value="">태어난 시간을 선택해 줘</option>
            <option>자시 (23:00~01:00)</option>
            <option>축시 (01:00~03:00)</option>
            <option>인시 (03:00~05:00)</option>
            <option>묘시 (05:00~07:00)</option>
            <option>진시 (07:00~09:00)</option>
            <option>사시 (09:00~11:00)</option>
            <option>오시 (11:00~13:00)</option>
            <option>미시 (13:00~15:00)</option>
            <option>신시 (15:00~17:00)</option>
            <option>유시 (17:00~19:00)</option>
            <option>술시 (19:00~21:00)</option>
            <option>해시 (21:00~23:00)</option>
            <option>모름</option>
          </select>

          <label>성별</label>
          <div className="gender-row">
            <button
              className={gender === "여성" ? "chosen" : ""}
              onClick={() => setGender("여성")}
            >
              여성
            </button>
            <button
              className={gender === "남성" ? "chosen" : ""}
              onClick={() => setGender("남성")}
            >
              남성
            </button>
          </div>

          <label>달력 기준</label>
          <div className="gender-row">
            <button
              className={calendar === "양력" ? "chosen" : ""}
              onClick={() => setCalendar("양력")}
            >
              양력
            </button>
            <button
              className={calendar === "음력" ? "chosen" : ""}
              onClick={() => setCalendar("음력")}
            >
              음력
            </button>
          </div>

          <button
            className="start-button"
            onClick={() => {
              if (!birth || !gender) {
                alert("생년월일과 성별을 입력해 줘!");
                return;
              }
              alert(
                "입력 정보가 준비됐어! 실제 사주 분석 기능은 다음 단계에서 연결할게."
              );
            }}
          >
            ✦ 단이에게 운명 물어보기 ✦
          </button>

          <p className="privacy">
            ✧ 입력한 정보는 상담을 위한 정보로 사용돼.
          </p>
        </div>
      </section>

      <footer>
        <div className="footer-logo">✦ SECRET FORTUNE ✦</div>
        <p>당신의 운명 속 숨겨진 이야기를 찾아서</p>
        <small>© 2026 DANI'S SECRET FORTUNE</small>
      </footer>

      <style jsx>{`
        * { box-sizing: border-box; }

        .page {
          min-height: 100vh;
          overflow: hidden;
          color: #fff5ff;
          background:
            radial-gradient(ellipse at 50% 20%, #59377f 0%, transparent 40%),
            linear-gradient(180deg, #170e2d, #28153f 45%, #170d2b);
          position: relative;
          font-family: Arial, "Apple SD Gothic Neo", sans-serif;
        }

        .stars {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .55;
          background-image:
            radial-gradient(2px 2px at 20px 30px, white, transparent),
            radial-gradient(1px 1px at 90px 80px, white, transparent),
            radial-gradient(2px 2px at 150px 160px, #e8caff, transparent),
            radial-gradient(1px 1px at 220px 50px, white, transparent);
          background-size: 260px 210px;
        }

        .moon {
          position: absolute;
          width: 130px;
          height: 130px;
          border-radius: 50%;
          top: 150px;
          right: 9%;
          background: #fff0d5;
          box-shadow: 0 0 35px #e9c9ff, 0 0 90px #b48aff;
          opacity: .12;
        }

        .glow {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: .2;
          pointer-events: none;
        }

        .glow1 { background: #bd78ff; top: 350px; left: -170px; }
        .glow2 { background: #ed9bff; top: 850px; right: -170px; }

        .header {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: 28px 15px;
          border-bottom: 1px solid #ffffff18;
        }

        .logo {
          letter-spacing: 5px;
          font-size: 13px;
          color: #f2d9ff;
        }

        .header-tag {
          margin-top: 7px;
          font-size: 8px;
          letter-spacing: 3px;
          color: #bba1d5;
        }

        .hero {
          position: relative;
          z-index: 1;
          text-align: center;
          padding: 75px 20px 60px;
        }

        .eyebrow, .section-label {
          color: #e6c2ff;
          font-size: 11px;
          letter-spacing: 4px;
        }

        h1 {
          font-size: clamp(38px, 8vw, 65px);
          line-height: 1.28;
          margin: 22px 0 15px;
          font-weight: 800;
          text-shadow: 0 0 30px #bd85ff88;
        }

        h1 span {
          color: #e5baff;
        }

        .subtitle {
          color: #d6c2e8;
          line-height: 1.9;
          font-size: 14px;
        }

        .character-wrap {
          width: min(370px, 90vw);
          height: 390px;
          margin: 20px auto 0;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .magic-ring {
          position: absolute;
          width: 310px;
          height: 310px;
          border: 1px solid #e7c5ff88;
          border-radius: 50%;
          box-shadow: 0 0 35px #b67aff44, inset 0 0 35px #b67aff22;
        }

        .ring2 {
          position: absolute;
          width: 270px;
          height: 270px;
          border: 1px dashed #f3d5ff66;
          border-radius: 50%;
        }

        .dani {
          position: relative;
          z-index: 2;
          width: 290px;
          max-width: 82%;
          height: 340px;
          object-fit: contain;
          filter: drop-shadow(0 0 25px #d8a7ff55);
        }

        .sparkle {
          position: absolute;
          color: #ffe4ff;
          text-shadow: 0 0 15px #e5aaff;
          font-size: 24px;
        }

        .s1 { top: 40px; left: 20px; }
        .s2 { top: 95px; right: 10px; }
        .s3 { bottom: 55px; left: 25px; }
        .s4 { bottom: 90px; right: 25px; }

        .crystal {
          position: absolute;
          right: 10px;
          bottom: 45px;
          font-size: 38px;
          filter: drop-shadow(0 0 15px #dcaaff);
        }

        .speech {
          position: relative;
          max-width: 390px;
          margin: 5px auto 0;
          padding: 23px;
          border: 1px solid #e8caff55;
          border-radius: 22px;
          background: linear-gradient(135deg, #ffffff17, #ffffff08);
          box-shadow: 0 10px 40px #09031355;
          backdrop-filter: blur(12px);
        }

        .speech-label {
          color: #d9b4ff;
          font-size: 9px;
          letter-spacing: 3px;
        }

        .speech p {
          font-size: 14px;
          line-height: 2;
          margin: 12px 0 0;
        }

        .scroll-hint {
          margin-top: 45px;
          font-size: 9px;
          letter-spacing: 3px;
          color: #c6a5df;
          line-height: 2.5;
        }

        .fortune-section {
          position: relative;
          z-index: 1;
          max-width: 760px;
          margin: 0 auto;
          padding: 75px 22px 100px;
          text-align: center;
        }

        h2 {
          font-size: 26px;
          margin: 18px 0 10px;
          color: #fff1ff;
        }

        .section-desc {
          color: #c8b3dc;
          font-size: 13px;
          margin-bottom: 32px;
        }

        .fortune-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 13px;
          margin-bottom: 75px;
        }

        .fortune-card {
          color: white;
          border: 1px solid #dcbaff44;
          border-radius: 18px;
          padding: 24px 10px;
          background: #ffffff0d;
          cursor: pointer;
          transition: .2s;
        }

        .fortune-card:hover, .fortune-card.active {
          border-color: #e7c2ff;
          background: #c58bff24;
          box-shadow: 0 0 22px #c28bff33;
        }

        .fortune-icon {
          display: block;
          font-size: 27px;
          color: #e9c4ff;
          margin-bottom: 12px;
        }

        .fortune-card strong {
          display: block;
          font-size: 16px;
        }

        .fortune-card small {
          display: block;
          color: #cbb4df;
          font-size: 11px;
          margin-top: 8px;
        }

        .form-label { margin-bottom: 8px; }

        .form-card {
          text-align: left;
          max-width: 480px;
          margin: 0 auto;
          padding: 28px;
          border: 1px solid #e2bfff55;
          border-radius: 24px;
          background: linear-gradient(145deg, #ffffff18, #ffffff08);
          box-shadow: 0 15px 55px #09031366;
          backdrop-filter: blur(14px);
        }

        .form-card label {
          display: block;
          margin: 18px 0 9px;
          font-size: 13px;
          color: #ecd8ff;
        }

        input, select {
          width: 100%;
          padding: 15px;
          border: 1px solid #d8b4f766;
          border-radius: 12px;
          background: #211337;
          color: white;
          outline: none;
          font-size: 14px;
        }

        input:focus, select:focus {
          border-color: #eac8ff;
          box-shadow: 0 0 15px #d59aff44;
        }

        .gender-row {
          display: flex;
          gap: 10px;
        }

        .gender-row button {
          flex: 1;
          padding: 13px;
          border-radius: 12px;
          border: 1px solid #d8b4f766;
          background: #ffffff0c;
          color: #f5eaff;
          cursor: pointer;
        }

        .gender-row button.chosen {
          background: #a76cce55;
          border-color: #efcfff;
        }

        .start-button {
          width: 100%;
          padding: 17px;
          margin-top: 28px;
          border: 1px solid #f1d3ff;
          border-radius: 14px;
          color: #321a4b;
          font-weight: bold;
          font-size: 15px;
          cursor: pointer;
          background: linear-gradient(100deg, #edcaff, #c99aff, #f5d5ff);
          box-shadow: 0 0 25px #c58aff55;
        }

        .start-button:hover {
          filter: brightness(1.08);
        }

        .privacy {
          text-align: center;
          color: #bba4ce;
          font-size: 10px;
          margin: 16px 0 0;
        }

        footer {
          position: relative;
          z-index: 1;
          border-top: 1px solid #ffffff18;
          padding: 35px 15px;
          text-align: center;
          color: #bda5d2;
        }

        .footer-logo {
          letter-spacing: 4px;
          font-size: 12px;
          color: #e9ceff;
        }

        footer p { font-size: 12px; }
        footer small { font-size: 9px; letter-spacing: 2px; }

        @media (max-width: 480px) {
          .hero { padding-top: 55px; }
          .character-wrap { height: 340px; }
          .magic-ring { width: 270px; height: 270px; }
          .ring2 { width: 235px; height: 235px; }
          .dani { height: 300px; }
          .form-card { padding: 22px; }
          h2 { font-size: 23px; }
        }
      `}</style>
    </main>
  );
}
