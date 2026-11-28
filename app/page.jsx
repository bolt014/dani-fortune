
"use client";

import { useState } from "react";

export default function Home() {
  const [birth, setBirth] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState("여성");

  const dani =
    "https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp";

  const menus = [
    ["♡", "연애운", "내 사랑은 언제 찾아올까?"],
    ["✧", "금전운", "돈이 들어오는 시기는?"],
    ["☾", "종합운", "앞으로 내 운명은?"],
    ["♢", "궁합", "우리 둘은 잘 맞을까?"],
    ["✿", "직업운", "나에게 맞는 길은?"],
    ["☆", "인간관계", "내 주변 사람들의 속마음"],
  ];

  return (
    <main className="site">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Gowun+Dodum&family=Jua&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #f8efff; }
        .site {
          min-height: 100vh;
          overflow: hidden;
          color: #55366e;
          font-family: 'Gowun Dodum', sans-serif;
          background:
            radial-gradient(ellipse at 50% 20%, #fff 0%, transparent 42%),
            linear-gradient(180deg,#f5eaff,#fceeff 55%,#f8e5fa);
        }
        .nav {
          max-width: 1160px;
          margin: auto;
          padding: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: 'Jua', sans-serif;
          color: #8153a2;
          font-size: 25px;
          letter-spacing: 2px;
        }
        .nav small { color: #9b7bad; letter-spacing: 2px; }
        .hero {
          position: relative;
          padding: 48px 20px 80px;
          text-align: center;
        }
        .hero:before {
          content: "";
          position: absolute;
          width: 700px;
          height: 550px;
          border-radius: 50%;
          background: #e7caff;
          filter: blur(85px);
          opacity: .55;
          left: 50%;
          top: 120px;
          transform: translateX(-50%);
          pointer-events: none;
        }
        .intro {
          position: relative;
          color: #a17ab9;
          font-size: 13px;
          letter-spacing: 4px;
        }
        h1 {
          position: relative;
          font-family: 'Jua', sans-serif;
          font-size: clamp(32px,5vw,52px);
          color: #744b91;
          margin: 17px 0 12px;
          text-shadow: 0 4px 0 white, 0 0 24px #dfbaff;
        }
        .subtitle {
          position: relative;
          color: #9b7eaa;
          font-size: 15px;
        }
        .scene {
          max-width: 1050px;
          height: 570px;
          margin: 35px auto 0;
          position: relative;
          border-radius: 46% 46% 35px 35px;
          overflow: hidden;
          border: 5px solid rgba(255,255,255,.9);
          outline: 1px solid #d6b2e9;
          background:
            radial-gradient(ellipse at 50% 42%,rgba(255,255,255,.95),transparent 33%),
            radial-gradient(ellipse at 50% 100%,#b68bd2,transparent 58%),
            linear-gradient(180deg,#d9c0f4,#bda0dd 55%,#8d69ae);
          box-shadow: 0 18px 45px rgba(126,79,158,.18);
        }
        .scene:before {
          content: "";
          position: absolute;
          inset: 18px;
          border: 1px solid rgba(255,255,255,.65);
          border-radius: 46% 46% 27px 27px;
        }
        .moon {
          position: absolute;
          top: 50px;
          left: 50%;
          transform: translateX(-50%);
          width: 260px;
          height: 260px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.65);
          box-shadow: 0 0 0 15px rgba(255,255,255,.08),
                      0 0 0 32px rgba(255,255,255,.07),
                      0 0 60px rgba(255,255,255,.7);
        }
        .moon:after {
          content: "✧";
          position: absolute;
          color: white;
          font-size: 70px;
          top: 60px;
          left: 90px;
          opacity: .65;
        }
        .window {
          position: absolute;
          top: 105px;
          width: 130px;
          height: 230px;
          border: 5px solid #f3d9a7;
          border-radius: 100px 100px 18px 18px;
          background:
            linear-gradient(90deg,transparent 48%,#f4dba9 49%,#f4dba9 51%,transparent 52%),
            linear-gradient(180deg,transparent 48%,#f4dba9 49%,#f4dba9 51%,transparent 52%),
            linear-gradient(145deg,#d5b8f2,#8b69b8);
          box-shadow: 0 0 20px rgba(255,255,255,.5);
        }
        .window.left { left: 8%; }
        .window.right { right: 8%; }
        .dani-wrap {
          position: absolute;
          z-index: 3;
          top: 70px;
          left: 50%;
          transform: translateX(-50%);
          width: 350px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .bubble {
          background: #fffaff;
          border: 2px solid #e5c8f3;
          color: #80589b;
          padding: 15px 24px;
          border-radius: 22px;
          box-shadow: 0 7px 20px rgba(91,52,117,.12);
          font-size: 15px;
          position: relative;
          z-index: 2;
        }
        .bubble:after {
          content: "";
          position: absolute;
          width: 13px;
          height: 13px;
          background: #fffaff;
          border-right: 2px solid #e5c8f3;
          border-bottom: 2px solid #e5c8f3;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%) rotate(45deg);
        }
        .dani {
          width: 100%;
          height: 360px;
          object-fit: contain;
          margin-top: 10px;
          filter: drop-shadow(0 12px 15px rgba(66,36,91,.2));
        }
        .dani-label {
          font-family: 'Jua', sans-serif;
          color: white;
          font-size: 23px;
          letter-spacing: 5px;
          text-shadow: 0 2px 8px #78539a;
          margin-top: -4px;
        }
        .decoration {
          position: absolute;
          color: #fff4c9;
          text-shadow: 0 0 13px white;
          animation: sparkle 2.8s ease-in-out infinite alternate;
          pointer-events: none;
        }
        .d1 { left: 23%; top: 100px; font-size: 36px; }
        .d2 { right: 22%; top: 155px; font-size: 28px; animation-delay: .7s; }
        .d3 { left: 30%; bottom: 100px; font-size: 24px; animation-delay: 1s; }
        .d4 { right: 30%; bottom: 120px; font-size: 36px; animation-delay: .4s; }
        .d5 { left: 12%; bottom: 170px; font-size: 30px; }
        .d6 { right: 12%; bottom: 180px; font-size: 30px; }
        @keyframes sparkle {
          from { opacity: .45; transform: scale(.8) rotate(-10deg); }
          to { opacity: 1; transform: scale(1.15) rotate(10deg); }
        }
        .crystal {
          position: absolute;
          bottom: 48px;
          width: 95px;
          height: 115px;
          border-radius: 50% 50% 42% 42%;
          background: radial-gradient(circle at 30% 25%,white,#e9d7ff 12%,#a77dcc 40%,#65417f 75%);
          border: 3px solid rgba(255,255,255,.8);
          box-shadow: 0 0 30px #e9cfff, inset -10px -10px 20px rgba(53,24,73,.35);
        }
        .crystal.left { left: 14%; }
        .crystal.right { right: 14%; transform: scale(.75); }
        .shelf {
          position: absolute;
          bottom: 28px;
          left: 0;
          right: 0;
          height: 18px;
          background: linear-gradient(#f4dcae,#b88952,#f9e3b5);
          box-shadow: 0 5px 15px rgba(61,33,82,.25);
        }
        .section {
          max-width: 1080px;
          margin: auto;
          padding: 65px 24px;
        }
        .heading { text-align: center; margin-bottom: 34px; }
        .heading small { color: #a27ab9; letter-spacing: 4px; }
        .heading h2 {
          font-family: 'Jua', sans-serif;
          font-size: 32px;
          color: #744b91;
          margin: 12px 0;
        }
        .heading p { color: #a58aad; font-size: 14px; }
        .cards {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
        }
        .card {
          text-align: center;
          padding: 27px 15px;
          border-radius: 25px;
          background: linear-gradient(145deg,#fffaff,#f1e2fb);
          border: 1px solid white;
          box-shadow: 0 8px 25px rgba(117,76,145,.11);
          transition: .25s;
        }
        .card:hover { transform: translateY(-6px); box-shadow: 0 12px 30px rgba(117,76,145,.2); }
        .card-icon { font-size: 32px; color: #a47ac1; }
        .card h3 { font-family: 'Jua',sans-serif; font-size: 20px; margin: 12px 0 7px; color: #75518d; }
        .card p { font-size: 12px; color: #aa91b5; margin: 0; }
        .form-box {
          max-width: 650px;
          margin: auto;
          padding: 35px;
          border-radius: 30px;
          background: linear-gradient(145deg,#fffaff,#f0e0fa);
          border: 2px solid white;
          box-shadow: 0 12px 35px rgba(117,76,145,.13);
        }
        .form-box label { display: block; margin: 18px 0 8px; color: #89639f; font-size: 14px; }
        .form-box input {
          width: 100%;
          padding: 14px;
          border-radius: 13px;
          border: 1px solid #e0c8ef;
          color: #67447e;
          background: white;
          outline: none;
        }
        .gender { display: flex; gap: 10px; }
        .gender button {
          flex: 1;
          padding: 13px;
          border-radius: 13px;
          border: 1px solid #dfc5ef;
          background: white;
          color: #89639f;
          cursor: pointer;
        }
        .gender button.active { background: #b18acb; color: white; border-color: #b18acb; }
        .submit {
          width: 100%;
          border: 0;
          border-radius: 15px;
          padding: 17px;
          margin-top: 25px;
          color: white;
          background: linear-gradient(100deg,#a77bc2,#c69edb);
          box-shadow: 0 6px 15px rgba(133,87,163,.2);
          font-family: 'Jua',sans-serif;
          font-size: 18px;
          cursor: pointer;
        }
        footer { text-align: center; padding: 30px; color: #a88ab7; font-size: 12px; }
        @media(max-width:700px) {
          .nav { padding: 18px; }
          .logo { font-size: 20px; }
          .nav small { font-size: 10px; }
          .hero { padding-top: 40px; }
          .scene { height: 470px; border-radius: 46% 46% 25px 25px; }
          .window { width: 65px; height: 150px; top: 120px; }
          .window.left { left: 3%; }
          .window.right { right: 3%; }
          .dani-wrap { top: 78px; width: 65%; }
          .dani { height: 295px; }
          .bubble { font-size: 11px; padding: 12px 13px; white-space: nowrap; }
          .crystal { width: 55px; height: 70px; bottom: 45px; }
          .crystal.left { left: 7%; }
          .crystal.right { right: 7%; }
          .cards { grid-template-columns: repeat(2,1fr); gap: 12px; }
          .card { padding: 22px 9px; }
          .heading h2 { font-size: 27px; }
          .form-box { padding: 23px 18px; }
          .d1 { left: 12%; }
          .d2 { right: 12%; }
        }
      `}</style>

      <header className="nav">
        <div className="logo">단이의 비밀 상담소</div>
        <small>SECRET FORTUNE ✧</small>
      </header>

      <section className="hero">
        <div className="intro">A LITTLE MAGIC FOR YOUR LIFE</div>
        <h1>오늘은 어떤 비밀이 궁금해?</h1>
        <p className="subtitle">쉿, 단이와 너만 아는 운명의 이야기</p>

        <div className="scene">
          <div className="moon" />
          <div className="window left" />
          <div className="window right" />
          <div className="crystal left" />
          <div className="crystal right" />
          <div className="shelf" />

          <span className="decoration d1">✦</span>
          <span className="decoration d2">✧</span>
          <span className="decoration d3">✧</span>
          <span className="decoration d4">✦</span>
          <span className="decoration d5">☾</span>
          <span className="decoration d6">☆</span>

          <div className="dani-wrap">
            <div className="bubble">어서 와! 기다리고 있었어, 언니 ♡</div>
            <img src={dani} alt="단이" className="dani" />
            <div className="dani-label">D A N I</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="heading">
          <small>YOUR SECRET DESTINY</small>
          <h2>무엇을 알고 싶어?</h2>
          <p>궁금한 운명을 선택해 봐. 단이가 살짝 알려줄게.</p>
        </div>
        <div className="cards">
          {menus.map(([icon, title, desc]) => (
            <div className="card" key={title}>
              <div className="card-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="heading">
          <small>YOUR BIRTH STORY</small>
          <h2>운명의 정보를 알려줘</h2>
          <p>태어난 순간을 알려주면 상담을 준비할게.</p>
        </div>

        <div className="form-box">
          <form onSubmit={(e) => {
            e.preventDefault();
            alert("운세 분석 기능은 다음 단계에서 연결할게!");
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
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
            <label>성별</label>
            <div className="gender">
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
            <button type="submit" className="submit">
              ✧ 단이와 운명 상담 시작하기 ✧
            </button>
          </form>
        </div>
      </section>

      <footer>✦ SECRET FORTUNE · DANI'S MYSTIC ROOM ✦</footer>
    </main>
  );
}
