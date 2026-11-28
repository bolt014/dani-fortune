
"use client";

import { useState } from "react";

const daniImage =
  "https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp";

const sparklePositions = [
  [8, 12], [18, 28], [83, 14], [92, 32],
  [12, 65], [88, 72], [25, 85], [72, 88],
  [48, 10], [60, 22], [5, 45], [95, 52],
  [36, 72], [68, 55], [50, 92], [78, 38],
];

const messages = {
  love: [
    "언니, 연애운이 궁금해?",
    "좋은 인연도 보이지만 무작정 기다리기만 하면 안 돼.",
    "상대 마음도 중요하지만 언니 마음부터 챙겨."
  ],
  money: [
    "돈복을 보러 왔구나?",
    "들어오는 돈만큼 나가는 돈도 살펴야 해.",
    "이번엔 지갑 단속부터 하자. 알겠지?"
  ],
  work: [
    "일과 진로가 고민이야?",
    "기회가 와도 준비가 안 되어 있으면 놓칠 수 있어.",
    "언니가 진짜 원하는 게 뭔지부터 보자."
  ],
  people: [
    "인간관계 때문에 머리 아프지?",
    "모든 사람에게 좋은 사람일 필요는 없어.",
    "언니를 함부로 대하는 사람까지 챙기진 마."
  ]
};

export default function Home() {
  const [message, setMessage] = useState(
    "어머, 어서 와! 여기가 궁금했구나? 🔮"
  );
  const [topic, setTopic] = useState("");
  const [step, setStep] = useState(0);
  const [showForm, setShowForm] = useState(false);

  function chooseTopic(key) {
    setTopic(key);
    setStep(0);
    setMessage(messages[key][0]);
  }

  function nextMessage() {
    if (!topic) {
      setMessage("먼저 어떤 고민인지 골라봐, 언니~");
      return;
    }

    const next = Math.min(step + 1, messages[topic].length - 1);
    setStep(next);
    setMessage(messages[topic][next]);
  }

  function startConsult() {
    setShowForm(true);
    setMessage("좋아. 이제 언니의 생년월일을 알려줘. 🔮");
  }

  function submitBirth(e) {
    e.preventDefault();
    setMessage("좋아! 이제 사주 풀이를 준비해 볼게. 💜");
    alert("입력 확인 완료! 실제 사주 계산 기능은 다음 단계에서 연결할게.");
  }

  return (
    <main className="dani-page">
      <div className="moon moon-one">☾</div>
      <div className="moon moon-two">✦</div>

      {sparklePositions.map(([x, y], i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            animationDelay: `${i * 0.35}s`,
          }}
        >
          {i % 3 === 0 ? "✦" : i % 3 === 1 ? "✧" : "⋆"}
        </span>
      ))}

      <div className="magic-orb orb-one" />
      <div className="magic-orb orb-two" />

      <header className="top">
        <div className="brand">✧ SECRET FORTUNE ✧</div>
        <div className="brand-sub">단이의 비밀 상담소</div>
      </header>

      <section className="hero">
        <div className="intro">
          <span className="eyebrow">A LITTLE MAGIC FOR YOU</span>
          <h1>
            오늘의 운명,
            <br />
            살짝 들여다볼까?
          </h1>
          <p>
            아무에게도 말 못 한 고민까지
            <br />
            단이가 살짝 들어줄게.
          </p>
        </div>

        <div className="character-area">
          <div className="aura" />
          <div className="character-glow">✧</div>
          <img
            src={daniImage}
            alt="단이 캐릭터"
            className="dani-character"
          />
          <div className="character-star star-a">✦</div>
          <div className="character-star star-b">✧</div>
          <div className="character-star star-c">⋆</div>
        </div>

        <div className="dialogue">
          <div className="dialogue-name">💜 단이</div>
          <p key={message} className="dialogue-text">
            {message}
          </p>
          <button className="next-button" onClick={nextMessage}>
            단이 말 더 듣기 ✨
          </button>
        </div>
      </section>

      <section className="consult">
        <div className="section-label">✧ WHAT'S ON YOUR MIND? ✧</div>
        <h2>어떤 고민이 있어?</h2>
        <p className="section-desc">
          단이에게 가장 궁금한 이야기를 골라줘.
        </p>

        <div className="topic-grid">
          {[
            ["love", "♡", "연애운"],
            ["money", "₩", "금전운"],
            ["work", "✧", "직업운"],
            ["people", "☾", "인간관계"],
          ].map(([key, icon, label]) => (
            <button
              key={key}
              className={`topic-card ${topic === key ? "selected" : ""}`}
              onClick={() => chooseTopic(key)}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>

        <button className="main-button" onClick={startConsult}>
          내 사주 보러 가기 ✨
        </button>

        {showForm && (
          <form className="birth-form" onSubmit={submitBirth}>
            <h3>🔮 단이에게 태어난 정보를 알려줘</h3>

            <label>이름 또는 부르는 이름</label>
            <input placeholder="예: 언니" />

            <label>생년월일</label>
            <input type="date" required />

            <label>태어난 시간</label>
            <input type="time" />

            <label>성별</label>
            <select required defaultValue="">
              <option value="" disabled>선택해 줘</option>
              <option value="female">여성</option>
              <option value="male">남성</option>
              <option value="other">선택 안 함</option>
            </select>

            <button type="submit" className="main-button">
              단이에게 알려주기 💜
            </button>
          </form>
        )}
      </section>

      <footer>
        <div>✧ SECRET FORTUNE ✧</div>
        <p>당신의 작은 비밀 상담소</p>
      </footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .dani-page {
          min-height: 100vh;
          overflow: hidden;
          position: relative;
          color: #fffaff;
          background:
            radial-gradient(ellipse at 50% 35%, #8861bd 0%, transparent 42%),
            radial-gradient(ellipse at 10% 80%, #573c91 0%, transparent 45%),
            linear-gradient(155deg, #21143d, #39245d 50%, #211637);
          font-family: Arial, sans-serif;
          padding: 28px 20px 50px;
        }

        .top {
          position: relative;
          z-index: 2;
          text-align: center;
          margin-bottom: 22px;
        }

        .brand {
          color: #f5dfff;
          font-size: 12px;
          letter-spacing: 5px;
          text-shadow: 0 0 14px #e9baff;
        }

        .brand-sub {
          margin-top: 9px;
          color: #ead7ff;
          font-size: 15px;
          letter-spacing: 3px;
        }

        .hero {
          position: relative;
          z-index: 1;
          max-width: 680px;
          margin: auto;
          text-align: center;
        }

        .eyebrow, .section-label {
          color: #e7c6ff;
          font-size: 11px;
          letter-spacing: 4px;
        }

        h1 {
          font-size: clamp(32px, 7vw, 48px);
          line-height: 1.4;
          margin: 17px 0;
          text-shadow: 0 0 25px #d5a8ff;
        }

        .intro p, .section-desc {
          color: #e1d1f4;
          line-height: 1.9;
          font-size: 14px;
        }

        .character-area {
          position: relative;
          width: min(100%, 420px);
          height: 350px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .aura {
          position: absolute;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          background: #d8a8ff;
          filter: blur(75px);
          opacity: .38;
          animation: aura 4s ease-in-out infinite alternate;
        }

        .dani-character {
          position: relative;
          z-index: 2;
          width: 100%;
          max-height: 350px;
          object-fit: contain;
          filter: drop-shadow(0 0 16px #e7c0ff)
                  drop-shadow(0 0 38px #c18bff);
          animation: float 3.5s ease-in-out infinite;
        }

        .character-glow {
          position: absolute;
          z-index: 1;
          color: #fff;
          font-size: 100px;
          text-shadow: 0 0 35px #fff, 0 0 70px #d8a5ff;
          animation: rotate 18s linear infinite;
        }

        .character-star {
          position: absolute;
          z-index: 3;
          color: #fff5c7;
          text-shadow: 0 0 15px #fff, 0 0 25px #d9a6ff;
          animation: twinkle 1.8s infinite alternate;
        }

        .star-a { top: 22%; left: 8%; font-size: 28px; }
        .star-b { top: 30%; right: 8%; font-size: 35px; }
        .star-c { bottom: 18%; right: 18%; font-size: 24px; }

        .dialogue {
          max-width: 440px;
          margin: -4px auto 0;
          padding: 22px;
          border: 1px solid #e9caff88;
          border-radius: 22px;
          background: #ffffff12;
          box-shadow: 0 0 30px #d9a9ff30, inset 0 0 20px #fff1;
          backdrop-filter: blur(12px);
        }

        .dialogue-name {
          color: #f1cfff;
          font-size: 13px;
          text-align: left;
        }

        .dialogue-text {
          min-height: 48px;
          line-height: 1.8;
          font-size: 16px;
          animation: appear .4s ease;
        }

        button {
          cursor: pointer;
          font: inherit;
          transition: .25s;
        }

        button:hover {
          transform: translateY(-3px);
          filter: brightness(1.12);
        }

        .next-button {
          color: white;
          background: #ffffff18;
          border: 1px solid #e7c8ff88;
          padding: 10px 20px;
          border-radius: 30px;
          font-size: 13px;
        }

        .consult {
          position: relative;
          z-index: 1;
          max-width: 540px;
          margin: 80px auto 0;
          text-align: center;
        }

        h2 {
          font-size: 27px;
          margin: 15px 0 8px;
        }

        .topic-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin: 28px 0;
        }

        .topic-card {
          border: 1px solid #e8caff55;
          border-radius: 17px;
          background: #ffffff12;
          color: white;
          padding: 20px;
          font-size: 15px;
        }

        .topic-card span {
          display: block;
          font-size: 25px;
          color: #f4d3ff;
          margin-bottom: 8px;
        }

        .topic-card.selected {
          background: #c18bff55;
          border-color: #f4d5ff;
          box-shadow: 0 0 20px #d4a1ff55;
        }

        .main-button {
          display: block;
          width: 100%;
          padding: 17px;
          border: 0;
          border-radius: 40px;
          color: #48265f;
          font-weight: bold;
          background: linear-gradient(100deg, #f6d8ff, #d9b5ff, #fff0d2);
          box-shadow: 0 0 25px #d8a5ff66;
        }

        .birth-form {
          margin-top: 25px;
          padding: 24px;
          text-align: left;
          border: 1px solid #e9caff66;
          border-radius: 20px;
          background: #ffffff12;
        }

        .birth-form h3 {
          text-align: center;
          margin-bottom: 24px;
        }

        .birth-form label {
          display: block;
          margin: 15px 0 8px;
          color: #ead7ff;
          font-size: 13px;
        }

        .birth-form input, .birth-form select {
          width: 100%;
          padding: 13px;
          border: 1px solid #e9caff66;
          border-radius: 10px;
          color: #fff;
          background: #33234f;
        }

        .birth-form .main-button {
          margin-top: 25px;
        }

        footer {
          position: relative;
          z-index: 1;
          margin-top: 85px;
          text-align: center;
          color: #d8c3ef;
          font-size: 12px;
          letter-spacing: 2px;
        }

        footer p {
          letter-spacing: 1px;
        }

        .sparkle {
          position: absolute;
          color: #fff5d9;
          font-size: 19px;
          pointer-events: none;
          text-shadow: 0 0 12px #fff, 0 0 25px #d8a5ff;
          animation: twinkle 2.5s infinite alternate;
        }

        .moon {
          position: absolute;
          color: #f4d8ff;
          text-shadow: 0 0 20px #e3baff;
        }

        .moon-one { top: 18%; left: 7%; font-size: 55px; }
        .moon-two { top: 48%; right: 8%; font-size: 35px; }

        .magic-orb {
          position: absolute;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: white;
          box-shadow: 0 0 20px 7px #e2b8ff;
          animation: twinkle 2s infinite alternate;
        }

        .orb-one { top: 25%; left: 20%; }
        .orb-two { top: 68%; right: 20%; }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-13px); }
        }

        @keyframes twinkle {
          from { opacity: .3; transform: scale(.7) rotate(0deg); }
          to { opacity: 1; transform: scale(1.3) rotate(25deg); }
        }

        @keyframes aura {
          from { opacity: .2; transform: scale(.85); }
          to { opacity: .55; transform: scale(1.15); }
        }

        @keyframes rotate {
          to { transform: rotate(360deg); }
        }

        @keyframes appear {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 480px) {
          .dani-page { padding: 25px 16px 40px; }
          .character-area { height: 290px; }
          .dani-character { max-height: 290px; }
          .moon-one { left: 2%; }
          .moon-two { right: 3%; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </main>
  );
}
