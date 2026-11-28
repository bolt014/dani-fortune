
"use client";

import { useState } from "react";

export default function Home() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [gender, setGender] = useState("여성");
  const [calendar, setCalendar] = useState("양력");
  const [category, setCategory] = useState("연애운");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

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

  const optionStyle = (selected) => ({
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    borderRadius: "30px",
    border: selected
      ? "1px solid #f3d9ff"
      : "1px solid rgba(221,190,255,0.6)",
    background: selected
      ? "linear-gradient(135deg, #c78af4, #9460d2)"
      : "rgba(42,25,66,0.96)",
    color: "#ffffff",
    fontWeight: selected ? "bold" : "normal",
    fontSize: "clamp(9px, 1.8vw, 13px)",
    boxShadow: selected ? "0 0 13px #d9a2ff" : "none",
    pointerEvents: "none"
  });

  async function submitFortune() {
    if (!birthDate) {
      setMessage("생년월일을 먼저 입력해 줘! 💜");
      return;
    }

    setMessage("");
    setResult("");
    setLoading(true);

    try {
      const response = await fetch("/api/fortune", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          birthDate,
          birthTime,
          gender,
          calendar,
          category
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "상담 연결에 실패했어."
        );
      }

      setResult(data.result);
    } catch (error) {
      setMessage(
        error.message || "잠시 후 다시 시도해 줘! 💜"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#160923",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: 0
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "667px",
          lineHeight: 0
        }}
      >
        <img
          src="/dani-bg.webp"
          alt="단이의 비밀 상담소"
          style={{
            display: "block",
            width: "100%",
            height: "auto"
          }}
        />

        {/* 운세 종류 */}
        {[
          { name: "연애운", left: "9.5%" },
          { name: "금전운", left: "30.3%" },
          { name: "직업운", left: "51.1%" },
          { name: "궁합", left: "71.9%" }
        ].map((item) => (
          <button
            key={item.name}
            onClick={() => setCategory(item.name)}
            aria-label={item.name}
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
        <div
          style={{
            position: "absolute",
            left: "16.5%",
            top: "66.7%",
            width: "32%",
            height: "3.7%"
          }}
        >
          {birthDate && (
            <>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 2,
                  background: "rgba(245,235,255,0.97)",
                  borderRadius: "8px",
                  pointerEvents: "none"
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "12%",
                  top: "25%",
                  zIndex: 4,
                  fontSize: "clamp(8px, 1.7vw, 13px)",
                  color: "#54356e",
                  lineHeight: 1,
                  pointerEvents: "none"
                }}
              >
                {birthDate}
              </span>
            </>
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
        <div
          style={{
            position: "absolute",
            left: "51.2%",
            top: "66.7%",
            width: "32%",
            height: "3.7%"
          }}
        >
          {birthTime && (
            <>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 2,
                  background: "rgba(245,235,255,0.97)",
                  borderRadius: "8px",
                  pointerEvents: "none"
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "12%",
                  top: "25%",
                  zIndex: 4,
                  fontSize: "clamp(8px, 1.7vw, 13px)",
                  color: "#54356e",
                  lineHeight: 1,
                  pointerEvents: "none"
                }}
              >
                {birthTime}
              </span>
            </>
          )}

          <select
            aria-label="태어난 시간"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            style={invisibleControl}
          >
            <option value="">시간 모름</option>
            {times.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>

        {/* 여성 / 남성 */}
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
              padding: 0,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              zIndex: 5
            }}
          >
            <span style={optionStyle(gender === item.name)}>
              {item.name}
            </span>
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
              padding: 0,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              zIndex: 5
            }}
          >
            <span style={optionStyle(calendar === item.name)}>
              {item.name}
            </span>
          </button>
        ))}

        {/* 상담 시작 버튼 */}
        <button
          onClick={submitFortune}
          disabled={loading}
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
            cursor: loading ? "wait" : "pointer"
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
              zIndex: 20,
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

        {/* 상담 중 */}
        {loading && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 30,
              background: "rgba(15,5,27,0.85)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px"
            }}
          >
            <div
              style={{
                width: "min(100%, 400px)",
                padding: "35px 20px",
                borderRadius: "22px",
                background: "linear-gradient(145deg,#59347a,#28143e)",
                color: "white",
                textAlign: "center",
                lineHeight: 1.7,
                boxShadow: "0 0 30px #c58aff"
              }}
            >
              <div style={{ fontSize: "38px" }}>🔮</div>
              <div style={{ fontSize: "19px", fontWeight: "bold" }}>
                단이가 운명을 살펴보는 중이야...
              </div>
              <div style={{ fontSize: "13px", marginTop: "10px" }}>
                잠시만 기다려 줘, 언니 💜
              </div>
            </div>
          </div>
        )}

        {/* AI 상담 결과 */}
        {result && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 40,
              background: "rgba(12,4,22,0.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "18px",
              lineHeight: 1.7
            }}
          >
            <div
              style={{
                width: "min(100%, 520px)",
                maxHeight: "85vh",
                overflowY: "auto",
                boxSizing: "border-box",
                padding: "25px 20px",
                borderRadius: "22px",
                border: "1px solid #c58aff",
                background: "linear-gradient(145deg,#38204f,#1b1029)",
                color: "#fff",
                boxShadow: "0 0 30px rgba(197,138,255,0.45)"
              }}
            >
              <div style={{ textAlign: "center", fontSize: "32px" }}>
                🔮
              </div>
              <h2
                style={{
                  textAlign: "center",
                  color: "#e7c5ff",
                  fontSize: "22px",
                  margin: "5px 0 18px"
                }}
              >
                단이의 {category} 풀이
              </h2>

              <div
                style={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "break-word",
                  fontSize: "14px",
                  lineHeight: 1.9
                }}
              >
                {result}
              </div>

              <button
                onClick={() => setResult("")}
                style={{
                  display: "block",
                  width: "100%",
                  marginTop: "25px",
                  padding: "13px",
                  border: "1px solid #e4c0ff",
                  borderRadius: "30px",
                  background: "linear-gradient(135deg,#c78af4,#9460d2)",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "15px",
                  cursor: "pointer"
                }}
              >
                상담소로 돌아가기
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
