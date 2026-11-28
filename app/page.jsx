
"use client";

import { useState } from "react";

export default function Home() {
  const [started, setStarted] = useState(false);

  return (
    <main className="dani-page">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .dani-page {
          min-height: 100vh;
          padding: 35px 20px;
          background: linear-gradient(160deg, #eadcff, #fff5fc, #e8dcff);
          color: #593b78;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          font-family: sans-serif;
          position: relative;
        }

        .brand {
          font-size: 13px;
          letter-spacing: 5px;
          margin-bottom: 15px;
          color: #9874b7;
          font-weight: bold;
        }

        .title {
          font-size: clamp(27px, 6vw, 42px);
          margin: 5px 0;
        }

        .subtitle {
          font-size: 16px;
          color: #8b70a5;
          margin-bottom: 15px;
        }

        .character {
          width: min(85vw, 430px);
          height: auto;
          object-fit: contain;
          animation: float 3s ease-in-out infinite;
          filter: drop-shadow(0 15px 20px rgba(100, 65, 130, .2));
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(-2deg);
          }
          50% {
            transform: translateY(-18px) rotate(2deg);
          }
        }

        .speech {
          background: white;
          padding: 16px 24px;
          border-radius: 22px;
          box-shadow: 0 8px 25px rgba(110, 75, 145, .12);
          margin: 5px 0 22px;
          animation: appear 1s ease both;
          position: relative;
        }

        .speech:after {
          content: "";
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          border-width: 11px 11px 0;
          border-style: solid;
          border-color: white transparent transparent;
        }

        @keyframes appear {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .magic {
          position: absolute;
          color: white;
          font-size: 25px;
          animation: sparkle 2.5s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: .2;
            transform: scale(.7) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1.3) rotate(35deg);
          }
        }

        .main-button {
          border: none;
          border-radius: 30px;
          padding: 17px 38px;
          background: linear-gradient(135deg, #9b70c8, #7045a3);
          color: white;
          font-size: 17px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(112, 69, 163, .25);
          transition: transform .2s;
        }

        .main-button:hover {
          transform: translateY(-4px);
        }

        .menu {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-top: 25px;
        }

        .menu span {
          background: rgba(255,255,255,.7);
          padding: 10px 16px;
          border-radius: 20px;
          font-size: 13px;
        }

        .form-box {
          width: min(100%, 430px);
          background: rgba(255,255,255,.8);
          border-radius: 25px;
          padding: 25px;
          margin-top: 20px;
          box-shadow: 0 10px 30px rgba(100,65,130,.1);
          animation: appear .6s ease both;
        }

        .form-box input, .form-box select {
          width: 100%;
          padding: 14px;
          margin: 8px 0 15px;
          border: 1px solid #dfcbed;
          border-radius: 12px;
          background: white;
          color: #593b78;
          font-size: 15px;
        }

        .form-box label {
          display: block;
          text-align: left;
          font-size: 13px;
          font-weight: bold;
        }
      `}</style>

      <span className="magic" style={{top:"12%", left:"12%"}}>✦</span>
      <span className="magic" style={{top:"25%", right:"13%", animationDelay:".8s"}}>✧</span>
      <span className="magic" style={{bottom:"20%", left:"17%", animationDelay:"1.2s"}}>✦</span>
      <span className="magic" style={{bottom:"30%", right:"12%", animationDelay:".5s"}}>✧</span>

      <div className="brand">SECRET FORTUNE</div>
      <h1 className="title">단이의 비밀 상담소 💜</h1>
      <p className="subtitle">오늘 당신의 운명은?</p>

      <img
        className="character"
        src="https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp"
        alt="단이 캐릭터"
      />

      {!started ? (
        <>
          <div className="speech">
            <strong>어라? 새로운 손님이네!</strong>
            <p>언니, 오빠! 어떤 비밀이 궁금해?</p>
          </div>

          <button
            className="main-button"
            onClick={() => setStarted(true)}
          >
            ✨ 내 운명 알아보기
          </button>

          <div className="menu">
            <span>💕 연애운</span>
            <span>💰 재물운</span>
            <span>🌙 궁합</span>
            <span>🔮 직업운</span>
          </div>
        </>
      ) : (
        <div className="form-box">
          <h2>좋아! 단이에게 알려줘 💜</h2>
          <p>먼저 태어난 정보를 알려줘!</p>

          <form onSubmit={(e) => {
            e.preventDefault();
            alert("좋아! 다음 단계에서 단이의 사주 상담을 연결할게 💜");
          }}>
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

            <button className="main-button" type="submit">
              단이에게 알려주기 ✨
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
