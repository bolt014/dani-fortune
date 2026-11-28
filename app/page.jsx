
"use client";

import { useState } from "react";

export default function Home() {
  const [birth, setBirth] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [gender, setGender] = useState("여성");

  const dani =
    "https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp";

  const fortunes = [
    ["☾", "오늘의 운세", "오늘 너에게 찾아올 작은 변화"],
    ["♡", "연애의 비밀", "사랑과 인연에 관한 이야기"],
    ["✧", "재물의 흐름", "돈과 기회가 움직이는 방향"],
    ["♜", "직업과 성공", "앞으로 펼쳐질 가능성"],
    ["✦", "인간관계", "너를 둘러싼 사람들의 인연"],
    ["♢", "두 사람의 궁합", "서로에게 어떤 운명일까?"],
  ];

  return (
    <main className="fortune-world">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Noto+Serif+KR:wght@400;500;600;700&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #10091f; }
        button, input { font: inherit; }

        .fortune-world {
          min-height: 100vh;
          color: #fff4e7;
          font-family: 'Noto Serif KR', serif;
          background:
            radial-gradient(ellipse at 50% 25%, rgba(133,75,178,.42), transparent 43%),
            radial-gradient(ellipse at 10% 70%, rgba(82,48,126,.32), transparent 40%),
            linear-gradient(180deg,#160c2b 0%,#24123b 48%,#10091f 100%);
          overflow: hidden;
        }

        .topbar {
          height: 82px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(231,196,139,.24);
          background: rgba(15,8,30,.58);
          position: relative;
          z-index: 5;
        }
        .brand {
          color: #f5d7a1;
          font-family: 'Cormorant Garamond', serif;
          letter-spacing: 5px;
          font-size: 23px;
        }
        .top-sub { color: #cbb4e4; font-size: 12px; letter-spacing: 2px; }

        .hero {
          position: relative;
          min-height: 760px;
          padding: 65px 20px 70px;
          text-align: center;
          isolation: isolate;
        }
        .hero:before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -2;
          opacity: .38;
          background-image:
            radial-gradient(1px 1px at 10% 20%,#fff 99%,transparent),
            radial-gradient(2px 2px at 80% 16%,#f3d8ff 99%,transparent),
            radial-gradient(1px 1px at 66% 54%,#fff 99%,transparent),
            radial-gradient(1px 1px at 23% 76%,#fff 99%,transparent),
            radial-gradient(2px 2px at 91% 68%,#f8d99e 99%,transparent);
          background-size: 170px 170px;
        }
        .hero:after {
          content: "";
          position: absolute;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          left: 50%;
          top: 170px;
          transform: translateX(-50%);
          background: rgba(155,91,211,.15);
          filter: blur(85px);
          z-index: -2;
        }

        .eyebrow {
          color: #e9c88f;
          letter-spacing: 6px;
          font-size: 12px;
          margin-bottom: 18px;
        }
        .hero h1 {
          margin: 0;
          font-size: clamp(30px,5vw,54px);
          font-weight: 500;
          letter-spacing: 2px;
          text-shadow: 0 0 24px rgba(205,155,255,.55);
        }
        .hero-intro {
          color: #d4c1e6;
          font-size: 14px;
          margin-top: 18px;
          letter-spacing: 1px;
        }

        .room {
          max-width: 1100px;
          height: 510px;
          margin: 48px auto 0;
          position: relative;
          border: 1px solid rgba(238,202,145,.7);
          border-bottom: 0;
          border-radius: 520px 520px 0 0;
          background:
            linear-gradient(90deg,rgba(20,9,40,.15),transparent 25%,transparent 75%,rgba(20,9,40,.15)),
            linear-gradient(180deg,rgba(100,62,140,.48),rgba(33,17,56,.94));
          box-shadow: 0 0 45px rgba(171,112,220,.23), inset 0 0 70px rgba(10,4,23,.7);
          overflow: hidden;
        }
        .room:before {
          content: "";
          position: absolute;
          inset: 14px 14px 0;
          border: 1px solid rgba(242,209,158,.32);
          border-bottom: 0;
          border-radius: 500px 500px 0 0;
          pointer-events: none;
        }
        .room:after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: 0;
          height: 95px;
          background: linear-gradient(180deg,transparent,rgba(12,5,25,.85));
          pointer-events: none;
        }

        .window {
          position: absolute;
          top: 115px;
          width: 145px;
          height: 260px;
          border: 3px solid #d7b67e;
          border-radius: 90px 90px 8px 8px;
          background:
            linear-gradient(90deg,transparent 48%,rgba(239,205,146,.65) 49%,rgba(239,205,146,.65) 51%,transparent 52%),
            linear-gradient(180deg,transparent 48%,rgba(239,205,146,.65) 49%,rgba(239,205,146,.65) 51%,transparent 52%),
            radial-gradient(ellipse at 50% 25%,#c7a4ec 0%,#64428b 38%,#281941 80%);
          box-shadow: 0 0 25px rgba(189,140,238,.28), inset 0 0 30px #170b2b;
        }
        .window:before {
          content: "✦";
          position: absolute;
          top: 35%;
          left: 43%;
          color: #f9dfaa;
          font-size: 22px;
          text-shadow: 0 0 15px white;
        }
        .window.left { left: 8%; }
        .window.right { right: 8%; }

        .pillar {
          position: absolute;
          top: 75px;
          bottom: 0;
          width: 24px;
          background: linear-gradient(90deg,#4a2d66,#e2c18a 45%,#75518d 65%,#2c1744);
          box-shadow: 0 0 16px rgba(238,197,136,.22);
        }
        .pillar:before,.pillar:after {
          content: "";
          position: absolute;
          left: -12px;
          width: 48px;
          height: 13px;
          background: linear-gradient(90deg,#65457e,#f1d29b,#694781);
        }
        .pillar:before { top: 0; }
        .pillar:after { bottom: 0; }
        .pillar.one { left: 4%; }
        .pillar.two { right: 4%; }

        .chandelier {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          color: #f2d39b;
          font-size: 53px;
          text-shadow: 0 0 25px #f6d9a7;
        }
        .chandelier:before {
          content: "";
          position: absolute;
          width: 2px;
          height: 75px;
          background: #d8b77f;
          left: 50%;
          top: -65px;
        }
        .candle {
          position: absolute;
          bottom: 82px;
          color: #f6d89d;
          font-size: 35px;
          text-shadow: 0 0 18px #ffc66e;
        }
        .candle.left { left: 17%; }
        .candle.right { right: 17%; }

        .orb {
          position: absolute;
          width: 92px;
          height: 92px;
          border-radius: 50%;
          bottom: 65px;
          background: radial-gradient(circle at 35% 28%,#fff 0%,#e5c8ff 5%,#9870c9 25%,#382052 65%,#140b22 100%);
          box-shadow: 0 0 35px rgba(194,144,255,.55), inset -10px -10px 20px rgba(0,0,0,.5);
          border: 1px solid rgba(244,214,255,.65);
        }
        .orb.left { left: 8%; }
        .orb.right { right: 8%; width: 65px; height: 65px; bottom: 80px; }

        .magic-circle {
          position: absolute;
          width: 390px;
          height: 390px;
          border-radius: 50%;
          border: 1px solid rgba(225,184,255,.48);
          left: 50%;
          top: 120px;
          transform: translateX(-50%);
          box-shadow: 0 0 25px rgba(194,130,255,.25), inset 0 0 25px rgba(194,130,255,.14);
        }
        .magic-circle:before,.magic-circle:after {
          content: "";
          position: absolute;
          inset: 18px;
          border: 1px solid rgba(231,197,255,.3);
          border-radius: 50%;
        }
        .magic-circle:after { inset: 65px; transform: rotate(45deg); border-radius: 8px; }

        .dani-stage {
          position: absolute;
          z-index: 2;
          top: 75px;
          left: 50%;
          transform: translateX(-50%);
          width: min(370px,65%);
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .speech {
          position: relative;
          z-index: 3;
          padding: 15px 23px;
          border: 1px solid rgba(245,215,164,.8);
          border-radius: 18px;
          color: #fff7ed;
          background: linear-gradient(135deg,rgba(78,48,111,.96),rgba(36,20,59,.96));
          box-shadow: 0 0 24px rgba(205,158,255,.3);
          font-size: 15px;
          white-space: nowrap;
        }
        .speech:after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: -8px;
          width: 14px;
          height: 14px;
          background: #39234f;
          border-right: 1px solid #e9c88f;
          border-bottom: 1px solid #e9c88f;
          transform: translateX(-50%) rotate(45deg);
        }
        .dani-image {
          height: 330px;
          width: 100%;
          margin-top: 17px;
          object-fit: contain;
          filter: drop-shadow(0 0 22px rgba(218,174,255,.58));
        }
        .dani-name {
          color: #f4d59b;
          font-family: 'Cormorant Garamond',serif;
          font-size: 18px;
          letter-spacing: 7px;
          margin-top: -5px;
        }
        .sparkle {
          position: absolute;
          color: #f4d59b;
          text-shadow: 0 0 15px #fff;
          animation: twinkle 2.5s ease-in-out infinite alternate;
        }
        .s1 { left: 27%; top: 160px; font-size: 25px; }
        .s2 { right: 27%; top: 210px; font-size: 19px; animation-delay: .7s; }
        .s3 { left: 36%; bottom: 90px; font-size: 16px; animation-delay: 1.1s; }
        .s4 { right: 35%; bottom: 120px; font-size: 24px; animation-delay: .4s; }
        @keyframes twinkle { from { opacity:.35; transform:scale(.8); } to { opacity:1; transform:scale(1.2); } }

        .section {
          max-width: 1100px;
          margin: 0 auto;
          padding: 90px 24px;
        }
        .section-heading { text-align: center; margin-bottom: 42px; }
        .section-heading small {
          color: #e7c58f;
          letter-spacing: 5px;
          font-family: 'Cormorant Garamond',serif;
          font-size: 15px;
        }
        .section-heading h2 {
          font-size: 32px;
          font-weight: 500;
          margin: 12px 0;
        }
        .section-heading p { color: #cbb8dc; font-size: 13px; }

        .fortune-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
        }
        .fortune-card {
          min-height: 180px;
          padding: 28px 15px;
          text-align: center;
          border: 1px solid rgba(224,190,139,.52);
          background: linear-gradient(145deg,rgba(102,67,137,.48),rgba(33,19,54,.82));
          box-shadow: inset 0 0 25px rgba(255,255,255,.035),0 8px 30px rgba(0,0,0,.15);
          transition: .3s;
        }
        .fortune-card:hover {
          transform: translateY(-7px);
          border-color: #f4d59b;
          box-shadow: 0 0 28px rgba(194,139,241,.27);
        }
        .fortune-icon { font-size: 31px; color: #f2d39b; }
        .fortune-card h3 { font-size: 17px; font-weight: 500; margin: 14px 0 8px; }
        .fortune-card p { font-size: 12px; color: #cbb8dc; margin: 0; }

        .form-wrap {
          max-width: 680px;
          margin: 0 auto;
          padding: 42px;
          border: 1px solid rgba(235,197,139,.65);
          background: linear-gradient(145deg,rgba(84,52,117,.75),rgba(27,15,46,.95));
          box-shadow: 0 0 45px rgba(151,93,194,.18),inset 0 0 35px rgba(255,255,255,.035);
        }
        .form-wrap label { display: block; color: #e9ce9d; font-size: 13px; margin: 22px 0 9px; }
        .form-wrap input {
          width: 100%;
          padding: 15px;
          color: white;
          border: 1px solid rgba(215,185,235,.35);
          background: rgba(17,9,31,.8);
          outline: none;
        }
        .gender-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .gender-row button {
          padding: 13px;
          color: #e8d9f3;
          border: 1px solid rgba(215,185,235,.4);
          background: rgba(17,9,31,.7);
          cursor: pointer;
        }
        .gender-row button.active {
          color: #fff0d2;
          border-color: #e9c88f;
          background: rgba(128,83,163,.55);
        }
        .submit {
          width: 100%;
          margin-top: 28px;
          padding: 17px;
          color: #2b173b;
          font-weight: 600;
          letter-spacing: 2px;
          border: 1px solid #ffe5b3;
          background: linear-gradient(100deg,#d6b17c,#f6dfad,#c59bce);
          cursor: pointer;
          box-shadow: 0 0 25px rgba(230,193,140,.2);
        }
        footer {
          padding: 35px 20px;
          border-top: 1px solid rgba(231,196,139,.2);
          text-align: center;
          color: #a995bd;
          font-family: 'Cormorant Garamond',serif;
          letter-spacing: 4px;
          font-size: 13px;
        }

        @media(max-width:700px) {
          .topbar { height: 68px; padding: 0 18px; }
          .brand { font-size: 17px; letter-spacing: 3px; }
          .top-sub { font-size: 10px; }
          .hero { padding-top: 48px; min-height: 670px; }
          .room { height: 440px; margin-top: 38px; }
          .window { width: 75px; height: 180px; top: 125px; }
          .window.left { left: 4%; }
          .window.right { right: 4%; }
          .pillar { width: 12px; }
          .pillar.one { left: 2%; }
          .pillar.two { right: 2%; }
          .magic-circle { width: 290px; height: 290px; top: 130px; }
          .dani-stage { top: 90px; width: 65%; }
          .dani-image { height: 275px; }
          .speech { font-size: 11px; padding: 12px 14px; }
          .orb { width: 48px; height: 48px; bottom: 55px; }
          .orb.left { left: 5%; }
          .orb.right { right: 5%; width: 42px; height: 42px; }
          .candle { font-size: 23px; bottom: 55px; }
          .fortune-grid { grid-template-columns: repeat(2,1fr); gap: 10px; }
          .fortune-card { min-height: 155px; padding: 20px 8px; }
          .section { padding: 65px 17px; }
          .section-heading h2 { font-size: 25px; }
          .form-wrap { padding: 25px 19px; }
          .s1 { left: 15%; }
          .s2 { right: 15%; }
        }
      `}</style>

      <header className="topbar">
        <div className="brand">SECRET FORTUNE</div>
        <div className="top-sub">단이의 비밀 상담소</div>
      </header>

      <section className="hero">
        <div className="eyebrow">✦ THE MYSTICAL FORTUNE ROOM ✦</div>
        <h1>너의 운명 속 비밀을 열어볼까?</h1>
        <p className="hero-intro">
          달빛이 머무는 곳, 단이와 함께하는 특별한 운명 상담
        </p>

        <div className="room">
          <div className="window left" />
          <div className="window right" />
          <div className="pillar one" />
          <div className="pillar two" />
          <div className="chandelier">♛</div>
          <div className="magic-circle" />
          <div className="orb left" />
          <div className="orb right" />
          <div className="candle left">♨</div>
          <div className="candle right">♨</div>

          <span className="sparkle s1">✧</span>
          <span className="sparkle s2">✦</span>
          <span className="sparkle s3">✧</span>
          <span className="sparkle s4">✦</span>

          <div className="dani-stage">
            <div className="speech">
              어서 와, 언니. 네 운명이 궁금해서 왔어?
            </div>
            <img className="dani-image" src={dani} alt="단이" />
            <div className="dani-name">D A N I</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>CHOOSE YOUR DESTINY</small>
          <h2>무엇이 가장 궁금해?</h2>
          <p>마음속에 담아둔 질문을 골라봐.</p>
        </div>

        <div className="fortune-grid">
          {fortunes.map(([icon, title, desc]) => (
            <div className="fortune-card" key={title}>
              <div className="fortune-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>YOUR BIRTH & DESTINY</small>
          <h2>운명의 정보를 알려줘</h2>
          <p>태어난 순간을 알려주면 단이가 이야기를 시작할게.</p>
        </div>

        <div className="form-wrap">
          <form onSubmit={(e) => {
            e.preventDefault();
            alert("아직 운세 분석 기능은 연결 전이야. 다음 단계에서 연결할게!");
          }}>
            <label>생년월일</label>
            <input
              type="date"
              required
              value={birth}
              onChange={(e) => setBirth(e.target.value)}
            />

            <label>태어난 시간</label>
            <input
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
            />

            <label>성별</label>
            <div className="gender-row">
              {["여성", "남성"].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={gender === item ? "active" : ""}
                  onClick={() => setGender(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <button className="submit" type="submit">
              ✧ 단이에게 운명 물어보기 ✧
            </button>
          </form>
        </div>
      </section>

      <footer>SECRET FORTUNE · THE LITTLE MYSTIC DANI</footer>
    </main>
  );
}
