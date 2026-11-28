
"use client";

import { useState } from "react";

export default function Home() {
  const [birth, setBirth] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState("여성");
  const [calendar, setCalendar] = useState("양력");
  const [selected, setSelected] = useState("종합운");

  const menus = [
    ["♡", "연애운", "사랑과 인연의 흐름"],
    ["✧", "금전운", "돈과 재물의 기운"],
    ["☼", "직업운", "일과 성공의 방향"],
    ["☯", "궁합", "두 사람의 인연"],
  ];

  return (
    <main className="world">
      <div className="sky" />
      <div className="moon">☾</div>
      <div className="stars">✦　·　✧　　✦　·　✧　✦</div>

      <header>
        <div className="brand">☾ DANI'S SECRET FORTUNE ♡</div>
        <nav>홈　 운세상담　 이용안내　 FAQ</nav>
      </header>

      <section className="hero">
        <div className="crown">♛</div>
        <p className="eyebrow">✦ THE HIDDEN WORLD OF DESTINY ✦</p>
        <h1>단이의<br /><span>비밀 상담소</span></h1>
        <p className="subtitle">당신의 운명에 숨겨진 비밀을 알려줄게 ♡</p>
        <div className="gold-line">✧ ───────────── ✧</div>

        <div className="room">
          <div className="window window-left">☾<br />✧<br />✦</div>
          <div className="window window-right">☽<br />✦<br />✧</div>
          <div className="chandelier left">♕<br />♢<br />♢</div>
          <div className="chandelier right">♕<br />♢<br />♢</div>

          <div className="orb orb-left">🔮</div>
          <div className="orb orb-right">✧</div>

          <div className="character">
            <div className="magic-circle">✧　☾　✦　☽　✧</div>
            <img
              src="https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp"
              alt="단이"
            />
            <div className="bolt">
              <span>🐺</span>
              <small>♡ BOLT ♡</small>
            </div>
          </div>

          <div className="speech">
            어라? 드디어 왔네, 언니 ♡<br />
            좋은 말만 해주진 않을 거야.<br />
            그래도 네 운명은 제대로 봐줄게!
          </div>
        </div>
      </section>

      <section className="content">
        <p className="eyebrow">✦ DISCOVER YOUR DESTINY ✦</p>
        <h2>어떤 이야기가 궁금해?</h2>
        <p className="description">지금 네 마음이 향하는 운명을 선택해 봐.</p>

        <div className="menu-grid">
          {menus.map(([icon, title, desc]) => (
            <button
              key={title}
              className={`menu-card ${selected === title ? "active" : ""}`}
              onClick={() => setSelected(title)}
            >
              <span>{icon}</span>
              <strong>{title}</strong>
              <small>{desc}</small>
            </button>
          ))}
        </div>

        <div className="form-card">
          <div className="eyebrow">✧ YOUR DESTINY ✧</div>
          <h2>운명의 정보를 알려줘</h2>
          <p className="description">정확한 사주 분석을 위한 기본 정보야.</p>

          <label>생년월일</label>
          <input
            type="date"
            value={birth}
            onChange={(e) => setBirth(e.target.value)}
          />

          <label>태어난 시간</label>
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="">태어난 시간을 선택해 줘</option>
            {["자시 (23~01시)", "축시 (01~03시)", "인시 (03~05시)",
              "묘시 (05~07시)", "진시 (07~09시)", "사시 (09~11시)",
              "오시 (11~13시)", "미시 (13~15시)", "신시 (15~17시)",
              "유시 (17~19시)", "술시 (19~21시)", "해시 (21~23시)",
              "모름"].map((v) => <option key={v}>{v}</option>)}
          </select>

          <label>성별</label>
          <div className="choices">
            {["여성", "남성"].map((v) => (
              <button
                key={v}
                className={gender === v ? "chosen" : ""}
                onClick={() => setGender(v)}
              >{v}</button>
            ))}
          </div>

          <label>달력 기준</label>
          <div className="choices">
            {["양력", "음력"].map((v) => (
              <button
                key={v}
                className={calendar === v ? "chosen" : ""}
                onClick={() => setCalendar(v)}
              >{v}</button>
            ))}
          </div>

          <button
            className="start"
            onClick={() => {
              if (!birth) {
                alert("생년월일을 입력해 줘!");
                return;
              }
              alert("다음 단계에서 단이의 사주 분석 기능을 연결할게!");
            }}
          >
            🔮 단이에게 운명 물어보기 ✦
          </button>
          <p className="privacy">♢ 입력한 정보는 상담을 위한 정보로 사용돼 ♢</p>
        </div>
      </section>

      <footer>
        ✦ DANI'S SECRET FORTUNE ✦
        <p>당신의 운명 속 숨겨진 이야기를 찾아서 ♡</p>
        <small>© 2026 DANI'S SECRET FORTUNE</small>
      </footer>

      <style jsx>{`
        * { box-sizing: border-box; }
        .world {
          min-height: 100vh;
          color: #fff2ff;
          overflow: hidden;
          position: relative;
          background:
            radial-gradient(ellipse at 50% 25%, #9655c5 0%, transparent 38%),
            radial-gradient(ellipse at 10% 60%, #7134a2 0%, transparent 35%),
            radial-gradient(ellipse at 90% 75%, #6b3a9e 0%, transparent 35%),
            linear-gradient(180deg, #160a2b, #35144e 48%, #1b0c31);
          font-family: Arial, sans-serif;
        }
        .sky {
          position: absolute;
          inset: 0;
          opacity: .5;
          pointer-events: none;
          background-image:
            radial-gradient(2px 2px at 20px 30px,#fff,transparent),
            radial-gradient(2px 2px at 80px 90px,#e9baff,transparent),
            radial-gradient(1px 1px at 150px 40px,#fff,transparent),
            radial-gradient(2px 2px at 200px 150px,#fff,transparent);
          background-size: 230px 190px;
        }
        .moon {
          position: absolute;
          top: 100px;
          right: 8%;
          font-size: 110px;
          color: #ffe6c2;
          opacity: .3;
          text-shadow: 0 0 40px #eac3ff;
        }
        .stars {
          position: absolute;
          top: 230px;
          width: 100%;
          text-align: center;
          color: #ffe0ff;
          letter-spacing: 18px;
          opacity: .7;
        }
        header {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 23px 6%;
          border-bottom: 1px solid #f1cfff35;
          background: #170b2c88;
        }
        .brand { letter-spacing: 3px; color: #f7d9ff; font-size: 13px; }
        nav { font-size: 12px; color: #ead7fa; }
        .hero {
          position: relative;
          z-index: 1;
          text-align: center;
          padding: 48px 15px 20px;
        }
        .crown { color: #ffe0a8; font-size: 45px; text-shadow: 0 0 20px #ffd4ff; }
        .eyebrow { color: #f1caff; letter-spacing: 4px; font-size: 11px; }
        h1 {
          margin: 8px 0;
          font-size: clamp(42px, 8vw, 72px);
          line-height: 1.2;
          text-shadow: 0 0 30px #d68cff;
        }
        h1 span { color: #eac5ff; }
        .subtitle { color: #f1dcff; font-size: 15px; }
        .gold-line { color: #f8d6a2; margin: 25px 0; }
        .room {
          position: relative;
          max-width: 950px;
          min-height: 440px;
          margin: auto;
          border: 1px solid #f4cfff66;
          border-radius: 48% 48% 25px 25px;
          background:
            radial-gradient(ellipse at center, #a55bc655, transparent 65%),
            linear-gradient(180deg, #54296d88, #211039bb);
          box-shadow: 0 0 50px #c37bff55, inset 0 0 60px #e3aaff22;
          overflow: hidden;
        }
        .room:before {
          content: "";
          position: absolute;
          inset: 12px;
          border: 1px solid #f4d6a866;
          border-radius: inherit;
          pointer-events: none;
        }
        .window {
          position: absolute;
          top: 30px;
          width: 110px;
          height: 230px;
          border: 3px double #d9aaff88;
          border-radius: 60px 60px 8px 8px;
          background: linear-gradient(#27143f88,#a96ad544);
          color: #ffe3b8;
          font-size: 40px;
          padding-top: 35px;
          line-height: 1.5;
          box-shadow: 0 0 30px #d49aff55;
        }
        .window-left { left: 7%; }
        .window-right { right: 7%; }
        .chandelier {
          position: absolute;
          top: 5px;
          color: #ffe3b8;
          font-size: 35px;
          line-height: 1.2;
          text-shadow: 0 0 18px #f2baff;
        }
        .chandelier.left { left: 3%; }
        .chandelier.right { right: 3%; }
        .orb {
          position: absolute;
          bottom: 65px;
          font-size: 58px;
          filter: drop-shadow(0 0 20px #dbaaff);
        }
        .orb-left { left: 5%; }
        .orb-right { right: 8%; color: #f5d4ff; }
        .character {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 420px;
          max-width: 75%;
          height: 390px;
          display: flex;
          justify-content: center;
          align-items: flex-end;
        }
        .magic-circle {
          position: absolute;
          width: 340px;
          height: 340px;
          border: 2px solid #e6baff77;
          border-radius: 50%;
          outline: 1px dashed #f4d5ff77;
          outline-offset: 12px;
          top: 20px;
          color: #ffe2ff;
          padding-top: 18px;
          box-shadow: 0 0 35px #d9a1ff66, inset 0 0 35px #d9a1ff33;
        }
        .character img {
          position: relative;
          z-index: 2;
          max-width: 72%;
          max-height: 350px;
          object-fit: contain;
          filter: drop-shadow(0 0 25px #e1aaff77);
        }
        .bolt {
          position: absolute;
          z-index: 3;
          right: -10px;
          bottom: 24px;
          width: 100px;
          height: 105px;
          border-radius: 50% 50% 40% 40%;
          background: linear-gradient(145deg,#fff,#d9c5e9);
          color: #42265c;
          border: 2px solid #f4d4ff;
          box-shadow: 0 0 25px #e2aaff88;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        .bolt span { font-size: 47px; }
        .bolt small { font-size: 9px; letter-spacing: 2px; }
        .speech {
          position: absolute;
          z-index: 4;
          right: 5%;
          top: 45%;
          background: #fff0ffdf;
          color: #512c75;
          border: 1px solid #fff;
          border-radius: 22px;
          padding: 18px;
          font-size: 13px;
          line-height: 1.9;
          box-shadow: 0 0 25px #e4baff66;
        }
        .content {
          position: relative;
          z-index: 1;
          max-width: 850px;
          margin: 55px auto 90px;
          padding: 0 20px;
          text-align: center;
        }
        h2 { font-size: 27px; margin: 15px 0 8px; }
        .description { color: #d8c0ed; font-size: 13px; }
        .menu-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 14px;
          margin: 35px 0 75px;
        }
        .menu-card {
          padding: 24px 10px;
          color: white;
          cursor: pointer;
          border: 1px solid #f0c9ff88;
          border-radius: 18px;
          background: linear-gradient(145deg,#ffffff22,#8c52b833);
          box-shadow: inset 0 0 18px #e6baff22, 0 0 18px #c18aff22;
        }
        .menu-card.active {
          background: linear-gradient(145deg,#d9aaff55,#8040a877);
          border-color: #ffe1ff;
          box-shadow: 0 0 25px #d59aff77;
        }
        .menu-card span { display: block; font-size: 30px; color: #ffe0b5; margin-bottom: 10px; }
        .menu-card strong { display: block; font-size: 16px; }
        .menu-card small { display: block; color: #e4d0f5; margin-top: 8px; font-size: 11px; }
        .form-card {
          max-width: 600px;
          margin: auto;
          padding: 35px;
          text-align: left;
          border: 2px solid #f3d1ff99;
          border-radius: 28px;
          background: linear-gradient(145deg,#fff2ff25,#8c54b844);
          box-shadow: 0 0 45px #c58aff44, inset 0 0 35px #e2baff22;
        }
        .form-card h2, .form-card .description { text-align: center; }
        label { display: block; color: #f4dfff; margin: 20px 0 9px; font-size: 13px; }
        input, select {
          width: 100%;
          padding: 15px;
          border: 1px solid #f0caff99;
          border-radius: 12px;
          background: #29163f;
          color: white;
          font-size: 14px;
        }
        .choices { display: flex; gap: 12px; }
        .choices button {
          flex: 1;
          padding: 13px;
          border-radius: 12px;
          color: white;
          background: #ffffff12;
          border: 1px solid #eac5ff77;
          cursor: pointer;
        }
        .choices button.chosen {
          background: #b66de899;
          border-color: #ffe2ff;
          box-shadow: 0 0 15px #d9a0ff66;
        }
        .start {
          width: 100%;
          margin-top: 30px;
          padding: 18px;
          border: 1px solid #ffe7ff;
          border-radius: 40px;
          background: linear-gradient(90deg,#eac3ff,#b66be9,#f0cfff);
          color: #351448;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 0 28px #dca1ff99;
        }
        .privacy { text-align: center; color: #e2c9f5; font-size: 10px; margin-top: 15px; }
        footer {
          position: relative;
          z-index: 1;
          padding: 38px 15px;
          text-align: center;
          border-top: 1px solid #eac5ff55;
          background: #160b29bb;
          color: #f4d9ff;
          letter-spacing: 2px;
        }
        footer p { font-size: 12px; color: #d4b7e8; }
        footer small { font-size: 9px; color: #b99bcf; }
        @media(max-width:650px) {
          header { flex-direction: column; gap: 12px; }
          nav { font-size: 10px; }
          .room { min-height: 390px; }
          .window { width: 65px; height: 170px; font-size: 27px; }
          .character { width: 300px; height: 330px; max-width: 85%; }
          .character img { max-height: 290px; }
          .magic-circle { width: 260px; height: 260px; }
          .speech { top: 12px; right: 5%; font-size: 10px; padding: 10px; }
          .orb { font-size: 35px; bottom: 30px; }
          .bolt { width: 68px; height: 75px; right: -15px; }
          .bolt span { font-size: 32px; }
          .menu-grid { grid-template-columns: repeat(2,1fr); }
          .form-card { padding: 23px 18px; }
        }
      `}</style>
    </main>
  );
}
