
"use client";

import { useState } from "react";

export default function Home() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [gender, setGender] = useState("여성");
  const [calendar, setCalendar] = useState("양력");
  const [category, setCategory] = useState("종합운");
  const [submitted, setSubmitted] = useState(false);

  return (
    <main style={{
      minHeight: "100vh",
      background: "#160d2d",
      color: "#fff",
      fontFamily: "sans-serif",
      padding: "0 0 60px"
    }}>

      {/* 원본 배경 이미지 */}
      <div style={{
        width: "100%",
        maxWidth: "1440px",
        margin: "0 auto"
      }}>
        <img
          src="/dani-bg.webp"
          alt="단이의 비밀 운명 상담소"
          style={{
            display: "block",
            width: "100%",
            height: "auto"
          }}
        />
      </div>

      {/* 실제 입력 기능 */}
      <section style={{
        maxWidth: "620px",
        margin: "35px auto",
        padding: "28px",
        background: "linear-gradient(145deg, #39215e, #21143d)",
        border: "1px solid #b58be8",
        borderRadius: "22px",
        boxShadow: "0 0 35px #a66bff44"
      }}>
        <h2 style={{
          textAlign: "center",
          color: "#f0d5ff",
          fontSize: "25px"
        }}>
          ✧ 단이에게 운명 물어보기 ✧
        </h2>

        <p style={{ textAlign: "center", color: "#d9c5ef" }}>
          생년월일을 알려주면 단이가 살펴봐 줄게!
        </p>

        <label>생년월일</label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => {
            setBirthDate(e.target.value);
            setSubmitted(false);
          }}
          style={inputStyle}
        />

        <label>태어난 시간</label>
        <select
          value={birthTime}
          onChange={(e) => setBirthTime(e.target.value)}
          style={inputStyle}
        >
          <option value="">시간 모름</option>
          {["자시 (23:30~01:30)", "축시 (01:30~03:30)",
            "인시 (03:30~05:30)", "묘시 (05:30~07:30)",
            "진시 (07:30~09:30)", "사시 (09:30~11:30)",
            "오시 (11:30~13:30)", "미시 (13:30~15:30)",
            "신시 (15:30~17:30)", "유시 (17:30~19:30)",
            "술시 (19:30~21:30)", "해시 (21:30~23:30)"
          ].map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>

        <label>성별</label>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={inputStyle}
        >
          <option>여성</option>
          <option>남성</option>
        </select>

        <label>달력</label>
        <select
          value={calendar}
          onChange={(e) => setCalendar(e.target.value)}
          style={inputStyle}
        >
          <option>양력</option>
          <option>음력</option>
        </select>

        <label>궁금한 운세</label>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "9px",
          margin: "12px 0 22px"
        }}>
          {["종합운", "연애운", "금전운", "직장운", "건강운", "궁합"].map((item) => (
            <button
              key={item}
              onClick={() => {
                setCategory(item);
                setSubmitted(false);
              }}
              style={{
                padding: "11px 17px",
                borderRadius: "20px",
                border: "1px solid #c59ae9",
                background: category === item ? "#c18af5" : "#382451",
                color: "white",
                cursor: "pointer"
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          onClick={() => setSubmitted(true)}
          style={{
            width: "100%",
            padding: "17px",
            border: "none",
            borderRadius: "14px",
            background: "linear-gradient(90deg, #b77aff, #ed9bdc)",
            color: "#28133e",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          ✨ 단이에게 운명 물어보기 ✨
        </button>

        {submitted && (
          <p style={{
            textAlign: "center",
            color: "#f2d9ff",
            marginTop: "20px"
          }}>
            입력 완료! 다음 단계에서 단이의 AI 운세 상담을 연결할게.
          </p>
        )}
      </section>
    </main>
  );
}

const inputStyle = {
  display: "block",
  boxSizing: "border-box",
  width: "100%",
  padding: "13px",
  margin: "9px 0 20px",
  borderRadius: "10px",
  border: "1px solid #b58be8",
  background: "#fff",
  color: "#29183d",
  fontSize: "16px"
};
