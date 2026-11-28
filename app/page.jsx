
"use client";

import { useState } from "react";

const TIME_OPTIONS = [
  "모름 (시간 미상)",
  "자시 (23:30 ~ 01:29)",
  "축시 (01:30 ~ 03:29)",
  "인시 (03:30 ~ 05:29)",
  "묘시 (05:30 ~ 07:29)",
  "진시 (07:30 ~ 09:29)",
  "사시 (09:30 ~ 11:29)",
  "오시 (11:30 ~ 13:29)",
  "미시 (13:30 ~ 15:29)",
  "신시 (15:30 ~ 17:29)",
  "유시 (17:30 ~ 19:29)",
  "술시 (19:30 ~ 21:29)",
  "해시 (21:30 ~ 23:29)",
];

const CATEGORIES = ["연애운", "금전운", "종합운", "궁합", "직업운", "인간관계"];

export default function Home() {
  const [category, setCategory] = useState("연애운");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [gender, setGender] = useState("여성");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!birthDate) {
      alert("언니, 생년월일부터 알려줘!");
      return;
    }

    setLoading(true);
    setResult("");

    setTimeout(() => {
      setResult(
        `${category} 상담 정보가 입력됐어! 실제 사주 풀이 AI는 다음 단계에서 연결할게.`
      );
      setLoading(false);
    }, 700);
  }

  return (
    <main className="page">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #160b27;
        }

        .page {
          min-height: 100vh;
          padding: 0 12px 40px;
          background:
            radial-gradient(ellipse at top, #563078, transparent 65%),
            #160b27;
          display: flex;
          justify-content: center;
        }

        .poster {
          position: relative;
          width: 100%;
          max-width: 760px;
          height: auto;
          align-self: flex-start;
        }

        .poster-image {
          display: block;
          width: 100%;
          height: auto;
        }

        .hotspot {
          position: absolute;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
        }

        .hotspot:focus-visible {
          outline: 2px solid #fff0a8;
          outline-offset: 2px;
          border-radius: 12px;
        }

        .active {
          border: 2px solid #ffe5a5;
          border-radius: 16px;
          box-shadow: 0 0 18px #ffe2a5;
        }

        .field {
          position: absolute;
          height: 3.9%;
          padding: 0 12px;
          border: 1px solid #d9a9ef;
          border-radius: 30px;
          color: #66328d;
          background: rgba(255, 249, 255, 0.96);
          font-size: clamp(10px, 2vw, 15px);
          min-width: 0;
        }

        .field:focus {
          outline: 2px solid #c17ce9;
        }

        .gender-active {
          border: 2px solid #fff0a8;
          box-shadow: 0 0 15px #e9b9ff;
          border-radius: 30px;
        }

        .result {
          width: min(90%, 600px);
          margin: 20px auto 0;
          padding: 18px;
          border: 1px solid #e7baff;
          border-radius: 18px;
          color: white;
          background: #32194c;
          text-align: center;
          line-height: 1.7;
        }

        @media (max-width: 480px) {
          .page {
            padding: 0;
          }

          .field {
            padding: 0 5px;
            font-size: 10px;
          }
        }
      `}</style>

      <div style={{ width: "100%", maxWidth: 760 }}>
        <div className="poster">
          <img
            className="poster-image"
            src="/dani-bg.webp"
            alt="단이의 비밀 상담소"
          />

          {/* 상단 메뉴 */}
          <button
            className="hotspot"
            aria-label="홈"
            style={{ top: "1%", left: "32%", width: "8%", height: "4%" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />

          <button
            className="hotspot"
            aria-label="운세상담"
            style={{ top: "1%", left: "41%", width: "14%", height: "4%" }}
            onClick={() =>
              document.getElementById("fortune-form").scrollIntoView({
                behavior: "smooth",
              })
            }
          />

          <button
            className="hotspot"
            aria-label="이용안내"
            style={{ top: "1%", left: "55%", width: "14%", height: "4%" }}
            onClick={() => alert("이용안내 페이지는 준비 중이야!")}
          />

          <button
            className="hotspot"
            aria-label="FAQ"
            style={{ top: "1%", left: "69%", width: "9%", height: "4%" }}
            onClick={() => alert("자주 묻는 질문은 준비 중이야!")}
          />

          <button
            className="hotspot"
            aria-label="로그인"
            style={{ top: "1%", left: "88%", width: "10%", height: "4%" }}
            onClick={() => alert("로그인 기능은 준비 중이야!")}
          />

          {/* 왼쪽 상담 시작 버튼 */}
          <button
            className="hotspot"
            aria-label="상담 시작하기"
            style={{ top: "36%", left: "4%", width: "26%", height: "6%" }}
            onClick={() =>
              document.getElementById("fortune-form").scrollIntoView({
                behavior: "smooth",
              })
            }
          />

          {/* 운세 카드 6개 */}
          {CATEGORIES.map((name, index) => (
            <button
              key={name}
              aria-label={`${name} 선택`}
              title={name}
              className={`hotspot ${
                category === name ? "active" : ""
              }`}
              onClick={() => setCategory(name)}
              style={{
                top: "51%",
                left: `${3.5 + index * 15.65}%`,
                width: "14.5%",
                height: "10.5%",
              }}
            />
          ))}

          {/* 생년월일 */}
          <form id="fortune-form" onSubmit={handleSubmit}>
            <input
              className="field"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              aria-label="생년월일"
              style={{
                top: "71.8%",
                left: "29.5%",
                width: "41%",
              }}
            />

            {/* 태어난 시간 */}
            <select
              className="field"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              aria-label="태어난 시간"
              style={{
                top: "76.8%",
                left: "29.5%",
                width: "41%",
              }}
            >
              <option value="">태어난 시간을 선택하세요</option>
              {TIME_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* 여성 */}
            <button
              type="button"
              aria-label="여성"
              className={`hotspot ${
                gender === "여성" ? "gender-active" : ""
              }`}
              style={{
                top: "81.5%",
                left: "29.5%",
                width: "20%",
                height: "4.5%",
              }}
              onClick={() => setGender("여성")}
            />

            {/* 남성 */}
            <button
              type="button"
              aria-label="남성"
              className={`hotspot ${
                gender === "남성" ? "gender-active" : ""
              }`}
              style={{
                top: "81.5%",
                left: "50.5%",
                width: "20%",
                height: "4.5%",
              }}
              onClick={() => setGender("남성")}
            />

            {/* 상담 시작 */}
            <button
              type="submit"
              disabled={loading}
              aria-label="단이와 운명 상담 시작하기"
              className="hotspot"
              style={{
                top: "88.3%",
                left: "32%",
                width: "36%",
                height: "5.5%",
                borderRadius: "40px",
              }}
            />
          </form>
        </div>

        {result && (
          <div className="result">
            {loading ? "🔮 단이가 점괘 보는 중..." : "✨ 단이의 상담"}
            <br />
            {result}
          </div>
        )}
      </div>
    </main>
  );
}
