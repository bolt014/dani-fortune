
"use client";

import { useState, useEffect } from "react";

const base =
  "https://raw.githubusercontent.com/bolt014/dani-fortune/main";

const frames = {
  idle: `${base}/dani-idle.png`,
  smile: `${base}/dani-smile.png`,
  talk: `${base}/dani-talk.png`,
  wave: `${base}/dani-wave.png`,
};

const lines = [
  "언니, 오늘은 무슨 비밀을 알고 싶어서 찾아왔어?",
  "좋은 말만 해주진 않을 거야. 가끔은 따끔한 말도 필요하거든.",
  "에구, 표정 보니까 벌써 마음속에 고민이 한가득이네?",
  "운명은 정해져 있어도 선택은 언니 몫이야. 알겠지?",
];

export default function Home() {
  const [expression, setExpression] = useState("idle");
  const [lineIndex, setLineIndex] = useState(0);
  const [topic, setTopic] = useState("오늘의 운세");
  const [birth, setBirth] = useState("");
  const [birthTime, setBirthTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setExpression((current) =>
        current === "idle" ? "smile" : "idle"
      );
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  function nextLine() {
    setLineIndex((current) => (current + 1) % lines.length);
    setExpression("talk");
    setTimeout(() => setExpression("smile"), 1200);
  }

  function wave() {
    setExpression("wave");
    setTimeout(() => setExpression("idle"), 1500);
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #eadcff, #fff5fc, #e8d9ff)",
      color: "#593b78",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "28px 18px",
      textAlign: "center",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        @keyframes sparkle {
          0%, 100% { opacity: .25; transform: scale(.7) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(25deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }
        @keyframes appear {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .sparkle {
          position: absolute;
          color: white;
          animation: sparkle 2s infinite ease-in-out;
          pointer-events: none;
        }
        .dani {
          width: min(75vw, 340px);
          height: 340px;
          object-fit: contain;
          animation: float 3s ease-in-out infinite;
          filter: drop-shadow(0 12px 18px #a67bd655);
        }
        .speech {
          animation: appear .4s ease;
          background: #ffffffd9;
          border: 1px solid #e4cfff;
          border-radius: 22px;
          padding: 18px 22px;
          max-width: 430px;
          box-shadow: 0 8px 25px #a67bd522;
          line-height: 1.7;
          font-weight: 600;
        }
        .magic-button {
          border: 0;
          border-radius: 30px;
          background: linear-gradient(135deg, #9c70d5, #7650ae);
          color: white;
          padding: 13px 24px;
          font-size: 15px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 5px 15px #8d65bd55;
        }
        .topic-button {
          border: 1px solid #d8c1f1;
          border-radius: 20px;
          padding: 10px 15px;
          color: #75519b;
          background: #ffffffb8;
          cursor: pointer;
          font-weight: 600;
        }
        input {
          border: 1px solid #d8c1f1;
          border-radius: 12px;
          padding: 12px;
          background: white;
          color: #593b78;
          font-size: 15px;
        }
      `}</style>

      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            fontSize: `${12 + (i % 3) * 8}px`,
            animationDelay: `${i * 0.17}s`,
          }}
        >
          ✦
        </span>
      ))}

      <div style={{ fontSize: 13, letterSpacing: 4, marginBottom: 10 }}>
        ✧ SECRET FORTUNE ✧
      </div>

      <h1 style={{ fontSize: 30, margin: "0 0 8px", fontWeight: 800 }}>
        단이의 비밀 상담소
      </h1>

      <p style={{ fontSize: 14, opacity: .75, marginBottom: 10 }}>
        오늘도 비밀스러운 운명의 문이 열렸어.
      </p>

      <img
        key={expression}
        src={frames[expression]}
        alt="단이"
        className="dani"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = `${base}/dani-idle.png`;
        }}
      />

      <div className="speech" style={{ marginTop: 4, marginBottom: 18 }}>
        {lines[lineIndex]}
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
        <button className="magic-button" onClick={nextLine}>
          단이와 대화하기 ✨
        </button>
        <button className="topic-button" onClick={wave}>
          단이에게 인사하기 👋
        </button>
      </div>

      <div style={{
        width: "min(100%, 390px)",
        marginTop: 32,
        padding: 22,
        borderRadius: 24,
        background: "#ffffffa8",
        border: "1px solid #e4d2fa",
        boxShadow: "0 8px 30px #a67bd522",
      }}>
        <h2 style={{ fontSize: 20, margin: "0 0 16px" }}>
          ✧ 운명의 상담 시작하기 ✧
        </h2>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 16 }}>
          {["오늘의 운세", "연애운", "금전운", "직업운", "인간관계"].map((item) => (
            <button
              key={item}
              className="topic-button"
              onClick={() => setTopic(item)}
              style={{
                background: topic === item ? "#e8d8ff" : "#ffffffb8",
                borderColor: topic === item ? "#a77bd8" : "#d8c1f1",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <p style={{ fontWeight: 700, marginBottom: 10 }}>
          선택한 상담: {topic}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input
            type="date"
            value={birth}
            onChange={(e) => setBirth(e.target.value)}
          />
          <input
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
          />
        </div>

        <p style={{ fontSize: 12, opacity: .65, marginTop: 12 }}>
          아직 실제 사주 분석은 연결 전이야. 다음 단계에서 생년월일과 운세 분석 기능을 연결할 거야.
        </p>
      </div>

      <p style={{ fontSize: 12, opacity: .6, marginTop: 25 }}>
        ✧ 당신만을 위한 비밀스러운 운명의 이야기 ✧
      </p>
    </main>
  );
}
