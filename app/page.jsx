
"use client";

import { useState, useEffect } from "react";

const base =
  "https://raw.githubusercontent.com/bolt014/dani-fortune/main";

const images = {
  idle: `${base}/dani-idle.png`,
  smile: `${base}/dani-smile.png`,
  talk: `${base}/dani-talk.png`,
  wave: `${base}/dani-wave.png`,
};

const dialogues = [
  {
    text: "어머, 언니 왔어? 기다리고 있었잖아!",
    mood: "smile",
    scene: "✨ 오늘은 어떤 비밀을 알아볼까?",
  },
  {
    text: "좋은 말만 해주진 않을 거야. 가끔은 팩폭도 필요하거든.",
    mood: "talk",
    scene: "🔮 단이의 솔직한 운명 상담",
  },
  {
    text: "그 사람 아직도 기다려? 언니 마음부터 챙겨야지.",
    mood: "talk",
    scene: "💜 마음속 깊은 비밀",
  },
  {
    text: "돈 들어올 운은 있는데... 나가는 구멍도 만만치 않네?",
    mood: "smile",
    scene: "🌙 다가오는 금전운",
  },
  {
    text: "걱정 마. 내가 옆에서 같이 봐줄게!",
    mood: "wave",
    scene: "⭐ 단이와 함께하는 운명 여행",
  },
];

const topics = ["오늘의 운세", "연애운", "금전운", "직업운", "인간관계"];

export default function Home() {
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [expression, setExpression] = useState("idle");
  const [topic, setTopic] = useState("오늘의 운세");
  const [birth, setBirth] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [entered, setEntered] = useState(false);
  const [sceneKey, setSceneKey] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (expression === "wave" || expression === "talk") return;

    const timer = setInterval(() => {
      setExpression((current) =>
        current === "idle" ? "smile" : "idle"
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [expression]);

  function nextDialogue() {
    const next = (dialogueIndex + 1) % dialogues.length;
    setDialogueIndex(next);
    setExpression(dialogues[next].mood);
    setSceneKey((current) => current + 1);
  }

  function sayHello() {
    setExpression("wave");
    setDialogueIndex(4);
    setSceneKey((current) => current + 1);
    setTimeout(() => setExpression("idle"), 1800);
  }

  function chooseTopic(item) {
    setTopic(item);
    setExpression("talk");
    setDialogueIndex(
      item === "연애운" ? 2 :
      item === "금전운" ? 3 : 1
    );
    setSceneKey((current) => current + 1);
  }

  return (
    <main className="universe">
      <style jsx global>{`
        * { box-sizing: border-box; }

        body {
          margin: 0;
          background: #180d32;
          font-family: Arial, "Apple SD Gothic Neo", sans-serif;
        }

        .universe {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          padding: 35px 18px 65px;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #fff7ff;
          background:
            radial-gradient(ellipse at 50% 25%, #7955a9 0%, transparent 40%),
            radial-gradient(ellipse at 10% 70%, #573b8b 0%, transparent 35%),
            radial-gradient(ellipse at 90% 65%, #493071 0%, transparent 35%),
            linear-gradient(180deg, #211039 0%, #40235e 48%, #211339 100%);
        }

        .moon {
          position: absolute;
          width: 210px;
          height: 210px;
          border-radius: 50%;
          top: 100px;
          left: 50%;
          transform: translateX(-50%);
          background: radial-gradient(circle at 35% 30%, #fffaff, #e9d4ff 45%, #ae8bd8 80%);
          box-shadow: 0 0 35px #eedbff, 0 0 100px #cda4ff88, 0 0 180px #b78aff55;
          opacity: .72;
          pointer-events: none;
        }

        .moon::after {
          content: "";
          position: absolute;
          width: 210px;
          height: 210px;
          border-radius: 50%;
          background: #30204f;
          left: 55px;
          top: -28px;
        }

        .stars {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .star {
          position: absolute;
          color: #fff;
          text-shadow: 0 0 9px #fff, 0 0 18px #d9b4ff;
          animation: twinkle 2.5s ease-in-out infinite;
        }

        @keyframes twinkle {
          0%, 100% { opacity: .25; transform: scale(.65) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.3) rotate(35deg); }
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          background: #f1d9ff;
          filter: blur(2px);
          box-shadow: 0 0 18px 5px #d4aaff88;
          animation: drift 7s ease-in-out infinite alternate;
          pointer-events: none;
        }

        @keyframes drift {
          from { transform: translateY(0) translateX(0); }
          to { transform: translateY(-35px) translateX(15px); }
        }

        .magic-circle {
          position: absolute;
          width: 360px;
          height: 360px;
          border: 1px solid #e5c9ff55;
          border-radius: 50%;
          left: 50%;
          top: 310px;
          transform: translateX(-50%);
          box-shadow: 0 0 30px #cdaaff22, inset 0 0 30px #cdaaff22;
          animation: rotate 35s linear infinite;
          pointer-events: none;
        }

        .magic-circle::before,
        .magic-circle::after {
          content: "";
          position: absolute;
          inset: 22px;
          border: 1px dashed #f0d9ff66;
          border-radius: 50%;
        }

        .magic-circle::after {
          inset: 55px;
          border-style: solid;
          transform: rotate(45deg);
        }

        @keyframes rotate {
          to { transform: translateX(-50%) rotate(360deg); }
        }

        .header {
          position: relative;
          z-index: 2;
          text-align: center;
          margin-bottom: 15px;
          text-shadow: 0 0 20px #e4c5ff99;
        }

        .eyebrow {
          font-size: 11px;
          letter-spacing: 6px;
          color: #e6caff;
          margin-bottom: 12px;
        }

        .heading {
          font-size: clamp(27px, 6vw, 38px);
          margin: 0;
          font-weight: 800;
          letter-spacing: -1px;
          text-shadow: 0 0 18px #d5a9ff88;
        }

        .subtitle {
          font-size: 13px;
          color: #eadbff;
          margin-top: 12px;
          letter-spacing: 1px;
        }

        .character-stage {
          width: min(100%, 430px);
          height: 390px;
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .character-glow {
          position: absolute;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: #d9b0ff55;
          filter: blur(45px);
          top: 85px;
          animation: glow 3s ease-in-out infinite alternate;
        }

        @keyframes glow {
          from { opacity: .4; transform: scale(.85); }
          to { opacity: .9; transform: scale(1.15); }
        }

        .character {
          position: relative;
          z-index: 2;
          width: min(80vw, 340px);
          height: 340px;
          object-fit: contain;
          filter: drop-shadow(0 12px 24px #160a2e99);
          opacity: 0;
          transform: translateX(-150px) scale(.8);
        }

        .character.entered {
          animation: enterDani 1.4s cubic-bezier(.2,.8,.2,1) forwards,
                     floatDani 3.5s ease-in-out 1.4s infinite;
        }

        @keyframes enterDani {
          0% { opacity: 0; transform: translateX(-150px) scale(.8); }
          70% { opacity: 1; transform: translateX(12px) scale(1.04); }
          100% { opacity: 1; transform: translateX(0) scale(1); }
        }

        @keyframes floatDani {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -10px; }
        }

        .character.wave {
          animation: waveDani .7s ease-in-out 2;
        }

        @keyframes waveDani {
          0%, 100% { transform: rotate(0deg) translateY(0); }
          25% { transform: rotate(-5deg) translateY(-8px); }
          75% { transform: rotate(5deg) translateY(-8px); }
        }

        .speech-wrap {
          position: relative;
          z-index: 3;
          width: min(100%, 440px);
          margin-top: -12px;
        }

        .scene-label {
          color: #e6caff;
          font-size: 12px;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }

        .speech {
          background: linear-gradient(135deg, #fffaff, #f0e2ff);
          color: #563575;
          border: 2px solid #e3caff;
          border-radius: 24px;
          padding: 20px 22px;
          min-height: 88px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          line-height: 1.7;
          font-weight: 700;
          box-shadow: 0 0 25px #d6b0ff55, 0 8px 25px #170b2e66;
          animation: speechIn .45s ease;
        }

        @keyframes speechIn {
          from { opacity: 0; transform: translateY(12px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .buttons {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-top: 18px;
        }

        .main-button {
          border: 1px solid #f0d9ff;
          border-radius: 30px;
          padding: 13px 22px;
          color: white;
          background: linear-gradient(135deg, #b18ae5, #7950b4);
          box-shadow: 0 0 20px #cba3ff55;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: transform .2s, box-shadow .2s;
        }

        .main-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 30px #e5caff99;
        }

        .secondary-button {
          border: 1px solid #d9b9ff88;
          border-radius: 30px;
          padding: 13px 20px;
          color: #f5eaff;
          background: #ffffff16;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
        }

        .panel {
          width: min(100%, 450px);
          position: relative;
          z-index: 2;
          margin-top: 45px;
          padding: 25px 20px;
          border: 1px solid #e2c7ff66;
          border-radius: 28px;
          background: linear-gradient(145deg, #ffffff1d, #ffffff09);
          backdrop-filter: blur(14px);
          box-shadow: 0 0 35px #c59aff22, inset 0 0 25px #ffffff08;
        }

        .panel h2 {
          margin: 0 0 8px;
          font-size: 21px;
          color: #fff3ff;
        }

        .panel-desc {
          font-size: 12px;
          color: #e5d3ff;
          margin-bottom: 20px;
        }

        .topic-list {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .topic {
          padding: 10px 14px;
          border-radius: 25px;
          border: 1px solid #e1c5ff66;
          background: #ffffff12;
          color: #f4eaff;
          cursor: pointer;
          font-size: 13px;
        }

        .topic.selected {
          color: #593779;
          background: #f0dcff;
          border-color: #fff;
          box-shadow: 0 0 16px #dcbaff88;
        }

        .birth-fields {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 20px;
        }

        .birth-fields input {
          width: 100%;
          padding: 13px;
          border-radius: 13px;
          border: 1px solid #e4caff;
          background: #fffaff;
          color: #593779;
          font-size: 14px;
        }

        .footnote {
          position: relative;
          z-index: 2;
          margin-top: 25px;
          color: #d9c4f2;
          font-size: 11px;
          letter-spacing: 1px;
        }

        @media (max-width: 480px) {
          .character-stage { height: 340px; }
          .character { height: 310px; }
          .moon { top: 120px; width: 170px; height: 170px; }
          .magic-circle { top: 300px; width: 300px; height: 300px; }
          .panel { margin-top: 35px; }
        }
      `}</style>

      <div className="moon" />
      <div className="magic-circle" />

      <div className="stars">
        {Array.from({ length: 55 }).map((_, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${(i * 47 + 7) % 100}%`,
              top: `${(i * 61 + 3) % 100}%`,
              fontSize: `${8 + (i % 4) * 4}px`,
              animationDelay: `${(i % 9) * 0.3}s`,
            }}
          >
            {i % 4 === 0 ? "✧" : "✦"}
          </span>
        ))}

        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={`orb-${i}`}
            className="orb"
            style={{
              width: `${4 + (i % 3) * 3}px`,
              height: `${4 + (i % 3) * 3}px`,
              left: `${(i * 31 + 13) % 100}%`,
              top: `${(i * 43 + 17) % 100}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <header className="header">
        <div className="eyebrow">✧ SECRET FORTUNE ✧</div>
        <h1 className="heading">단이의 비밀 상담소</h1>
        <p className="subtitle">달빛 아래, 너만을 위한 운명의 이야기</p>
      </header>

      <section className="character-stage">
        <div className="character-glow" />
        <img
          key={expression}
          src={images[expression]}
          alt="단이"
          className={`character ${entered ? "entered" : ""} ${expression === "wave" ? "wave" : ""}`}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = images.idle;
          }}
        />
      </section>

      <section className="speech-wrap">
        <div className="scene-label" key={`scene-${sceneKey}`}>
          {dialogues[dialogueIndex].scene}
        </div>

        <div className="speech" key={`speech-${sceneKey}`}>
          {dialogues[dialogueIndex].text}
        </div>

        <div className="buttons">
          <button className="main-button" onClick={nextDialogue}>
            다음 이야기 보기 ✨
          </button>
          <button className="secondary-button" onClick={sayHello}>
            단이에게 인사하기 👋
          </button>
        </div>
      </section>

      <section className="panel">
        <h2>✧ 운명의 문을 열어볼까? ✧</h2>
        <p className="panel-desc">
          궁금한 운명을 선택하고 단이에게 알려줘.
        </p>

        <div className="topic-list">
          {topics.map((item) => (
            <button
              key={item}
              className={`topic ${topic === item ? "selected" : ""}`}
              onClick={() => chooseTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="birth-fields">
          <input
            type="date"
            value={birth}
            onChange={(e) => setBirth(e.target.value)}
            aria-label="생년월일"
          />
          <input
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            aria-label="태어난 시간"
          />
        </div>

        <p className="panel-desc" style={{ marginTop: 15, marginBottom: 0 }}>
          현재는 화면 연출 단계야. 실제 사주 계산과 AI 상담은 다음 개발 단계에서 연결할 거야.
        </p>
      </section>

      <footer className="footnote">
        ✧ YOUR SECRET FORTUNE IS WAITING ✧
      </footer>
    </main>
  );
}
