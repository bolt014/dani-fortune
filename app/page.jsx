
"use client";

import { useState } from "react";

export default function Home() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [gender, setGender] = useState("여성");
  const [calendar, setCalendar] = useState("양력");
  const [category, setCategory] = useState("종합운");
  const [message, setMessage] = useState("");

  const times = [
    "자시 (23:30~01:30)",
    "축시 (01:30~03:30)",
    "인시 (03:30~05:30)",
    "묘시 (05:30~07:30)",
    "진시 (07:30~09:30)",
    "사시 (09:30~11:30)",
    "오시 (11:30~13:30)",
    "미시 (13:30~15:30)",
    "신시 (15:30~17:30)",
    "유시 (17:30~19:30)",
    "술시 (19:30~21:30)",
    "해시 (21:30~23:30)"
  ];

  const invisibleControl = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    opacity: 0,
    cursor: "pointer",
    zIndex: 3
  };

  const choiceStyle = (selected) => ({
    position: "absolute",
    borderRadius: "30px",
    border: selected ? "2px solid #ffe6ff" : "2px solid transparent",
    boxShadow: selected ? "0 0 13px #f2b5ff" : "none",
    pointerEvents: "none",
    inset: 0
  });

  function submitFortune() {
    if (!birthDate) {
      setMessage("생년월일을 먼저 입력해 줘! 💜");
      return;
    }

    setMessage(
      `입력 완료! ${birthDate} / ${birthTime || "시간 모름"} / ${gender} / ${calendar} / ${category} 상담을 준비할게!`
    );
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#160923",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      padding: 0
    }}>
      <div style={{
        position: "relative",
        width: "100%",
        maxWidth: "667px",
        lineHeight: 0
      }}>

        <img
          src="/dani-bg.webp"
          alt="단이의 비밀 상담소"
          style={{
            display: "block",
            width: "100%",
            height: "auto"
          }}
        />

        {/* 운세 카드 */}
        {[
          { name: "연애운", left: "9.5%" },
          { name: "금전운", left: "30.3%" },
          { name: "직업운", left: "51.1%" },
          { name: "궁합", left: "71.9%" }
        ].map((item) => (
          <button
            key={item.name}
            aria-label={item.name}
            onClick={() => setCategory(item.name)}
            style={{
              position: "absolute",
              left: item.left,
              top: "47.2%",
              width: "18.7%",
              height: "9.5%",
              background: "transparent",
              border: "none",
              cursor: "pointer"
            }}
          />
        ))}

        {/* 생년월일 */}
        <div style={{
          position: "absolute",
          left: "16.5%",
          top: "66.7%",
          width: "32%",
          height: "3.7%"
        }}>
          {birthDate && (
            <span style={{
              position: "absolute",
              left: "12%",
              top: "25%",
              fontSize: "clamp(8px, 1.7vw, 13px)",
              color: "#54356e",
              lineHeight: 1
            }}>
              {birthDate}
            </span>
          )}

          <input
            type="date"
            aria-label="생년월일"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            style={invisibleControl}
          />
        </div>

        {/* 태어난 시간 */}
        <div style={{
          position: "absolute",
          left: "51.2%",
          top: "66.7%",
          width: "32%",
          height: "3.7%"
        }}>
          {birthTime && (
            <span style={{
              position: "absolute",
              left: "12%",
              top: "25%",
              fontSize: "clamp(8px, 1.7vw, 13px)",
              color: "#54356e",
              lineHeight: 1
            }}>
              {birthTime}
            </span>
          )}

          <select
            aria-label="태어난 시간"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            style={invisibleControl}
          >
            <option value="">시간 모름</option>
            {times.map((time) => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>

        {/* 성별 */}
        {[
          { name: "여성", left: "16.5%" },
          { name: "남성", left: "33.8%" }
        ].map((item) => (
          <button
            key={item.name}
            onClick={() => setGender(item.name)}
            aria-label={item.name}
            style={{
              position: "absolute",
              left: item.left,
              top: "73.1%",
              width: "15.8%",
              height: "3.8%",
              background: "transparent",
              border: "none",
              cursor: "pointer"
            }}
          >
            <span style={choiceStyle(gender === item.name)} />
          </button>
        ))}

        {/* 양력 / 음력 */}
        {[
          { name: "양력", left: "51.2%" },
          { name: "음력", left: "68.3%" }
        ].map((item) => (
          <button
            key={item.name}
            onClick={() => setCalendar(item.name)}
            aria-label={item.name}
            style={{
              position: "absolute",
              left: item.left,
              top: "73.1%",
              width: "15.8%",
              height: "3.8%",
              background: "transparent",
              border: "none",
              cursor: "pointer"
            }}
          >
            <span style={choiceStyle(calendar === item.name)} />
          </button>
        ))}

        {/* 운명 상담 버튼 */}
        <button
          onClick={submitFortune}
          aria-label="단이에게 운명 물어보기"
          style={{
            position: "absolute",
            left: "27.5%",
            top: "78.5%",
            width: "45%",
            height: "5.2%",
            border: "none",
            borderRadius: "40px",
            background: "transparent",
            cursor: "pointer"
          }}
        />

        {/* 안내 메시지 */}
        {message && (
          <div
            role="status"
            onClick={() => setMessage("")}
            style={{
              position: "fixed",
              left: "50%",
              bottom: "20px",
              transform: "translateX(-50%)",
              zIndex: 10,
              width: "min(90%, 440px)",
              padding: "15px",
              borderRadius: "15px",
              background: "#43235f",
              color: "white",
              fontSize: "14px",
              lineHeight: 1.5,
              textAlign: "center",
              boxShadow: "0 0 20px #c58aff"
            }}
          >
            {message}
            <div style={{ fontSize: "11px", marginTop: "5px" }}>
              화면을 누르면 닫혀요
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
