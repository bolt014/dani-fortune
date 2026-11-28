"use client";

import React, { useState } from "react";

const CATEGORIES = [
  { id: "love", title: "연애운", sub: "사랑의 흐름", icon: "💜" },
  { id: "money", title: "금전운", sub: "재물의 기운", icon: "🪙" },
  { id: "career", title: "직업운", sub: "일과 성공", icon: "✦" },
  { id: "match", title: "궁합", sub: "두 사람의 인연", icon: "☯" },
];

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

export default function DaniSecretFortunePage() {
  const [selectedCategory, setSelectedCategory] = useState("love");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [gender, setGender] = useState("female");
  const [calendarType, setCalendarType] = useState("solar");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!birthDate) {
      alert("생년월일을 선택해 줘, 언니!");
      return;
    }

    setLoading(true);
    setResult("");

    const catLabel =
      CATEGORIES.find((c) => c.id === selectedCategory)?.title || "종합운";
    const genderLabel = gender === "female" ? "여성" : "남성";
    const calLabel = calendarType === "solar" ? "양력" : "음력";

    setTimeout(() => {
      setResult(
        `[${calLabel} ${birthDate} · ${birthTime || "시간 미상"} · ${genderLabel}] ` +
          `단이가 본 '${catLabel}' 미리보기야! 나중에 AI 풀이 API를 연결하면 여기에 진짜 상세 운세가 뜨게 만들 수 있어.`
      );
      setLoading(false);
    }, 600);
  };

  return (
    <div style={styles.page}>
      {/* 상단 네비게이션 */}
      <header style={styles.header}>
        <a href="#top" style={styles.logo}>
          <span>🌙</span>
          <span>DANI'S SECRET FORTUNE ♡</span>
        </a>

        <nav style={styles.nav}>
          <a href="#top" style={styles.navLink}>홈</a>
          <a href="#form-section" style={styles.navLink}>운세상담</a>
          <a href="#info" style={styles.navLink}>이용안내</a>
          <a href="#faq" style={styles.navLink}>FAQ</a>
          <button type="button" style={styles.loginBtn}>
            로그인
          </button>
        </nav>
      </header>

      {/* 메인 영역 */}
      <main id="top" style={styles.main}>
        {/* 타이틀 */}
        <section style={styles.titleSection}>
          <div style={{ fontSize: "24px", marginBottom: "4px" }}>👑</div>
          <h1 style={styles.mainTitle}>✦ 단이의 비밀 상담소 ✦</h1>
          <div style={styles.subBadge}>
            당신의 운명에 숨겨진 비밀을 알려줄게 ♡
          </div>
        </section>

        {/* 캐릭터 이미지 + 말풍선 */}
        <section style={styles.heroCard}>
          <img
            src="/dani-hero.png"
            alt="단이의 비밀 상담소 캐릭터와 강아지"
            style={styles.heroImg}
          />
          <div style={styles.speechBubble}>
            어라? 드디어 왔네, 언니 ♡
            <br />
            좋은 말만 해주진 않을 거야.
            <br />
            그래도 네 운명은 제대로 봐줄게!
          </div>
        </section>

        {/* 운세 4종 선택 버튼 */}
        <section style={styles.categoryGrid}>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  ...styles.categoryCard,
                  ...(active ? styles.categoryCardActive : {}),
                }}
              >
                <div style={{ fontSize: "22px", marginBottom: "6px" }}>
                  {cat.icon}
                </div>
                <div style={{ fontSize: "15px", fontWeight: "700", color: "#fff" }}>
                  {cat.title}
                </div>
                <div style={{ fontSize: "11px", color: "#d8b4fe", marginTop: "3px" }}>
                  {cat.sub}
                </div>
              </button>
            );
          })}
        </section>

        {/* 사주 입력 폼 카드 */}
        <section id="form-section" style={styles.formCard}>
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <h2 style={styles.formTitle}>✦ ✦ 운명의 정보를 알려줘 ✦ ✦</h2>
            <p style={{ fontSize: "12px", color: "#e9d5ff", margin: "6px 0 0" }}>
              정확한 사주 분석을 위한 기본 정보야!
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* 생년월일 & 태어난 시간 */}
            <div style={styles.twoColGrid}>
              <div>
                <label style={styles.label}>📅 생년월일</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  style={styles.input}
                />
              </div>

              <div>
                <label style={styles.label}>🕒 태어난 시간</label>
                <select
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  style={styles.input}
                >
                  <option value="">시간을 선택하세요</option>
                  {TIME_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 성별 & 달력 기준 */}
            <div style={{ ...styles.twoColGrid, marginTop: "14px" }}>
              <div>
                <span style={styles.label}>성별</span>
                <div style={styles.toggleRow}>
                  <button
                    type="button"
                    onClick={() => setGender("female")}
                    style={{
                      ...styles.pillBtn,
                      ...(gender === "female" ? styles.pillBtnActive : {}),
                    }}
                  >
                    여성 ♀
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("male")}
                    style={{
                      ...styles.pillBtn,
                      ...(gender === "male" ? styles.pillBtnActive : {}),
                    }}
                  >
                    남성 ♂
                  </button>
                </div>
              </div>

              <div>
                <span style={styles.label}>달력 기준</span>
                <div style={styles.toggleRow}>
                  <button
                    type="button"
                    onClick={() => setCalendarType("solar")}
                    style={{
                      ...styles.pillBtn,
                      ...(calendarType === "solar" ? styles.pillBtnActive : {}),
                    }}
                  >
                    양력
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalendarType("lunar")}
                    style={{
                      ...styles.pillBtn,
                      ...(calendarType === "lunar" ? styles.pillBtnActive : {}),
                    }}
                  >
                    음력
                  </button>
                </div>
              </div>
            </div>

            {/* 제출 버튼 */}
            <button type="submit" disabled={loading} style={styles.submitBtn}>
              {loading
                ? "🔮 단이가 사주 명반 펼치는 중..."
                : "🔮 단이에게 운명 물어보기 ✦"}
            </button>

            <p style={styles.privacyNote}>
              🔒 입력한 정보는 상담을 위한 정보로만 사용돼요
            </p>
          </form>

          {result && <div style={styles.resultBox}>{result}</div>}
        </section>
      </main>

      {/* 푸터 */}
      <footer style={styles.footer}>
        <div style={{ fontWeight: "700", letterSpacing: "2px", color: "#f3e8ff" }}>
          ✦ DANI'S SECRET FORTUNE ✦
        </div>
        <p style={{ margin: "6px 0", fontSize: "12px" }}>
          당신의 운명 속 숨겨진 이야기를 찾아서 ♡
        </p>
        <p style={{ margin: 0, fontSize: "11px", opacity: 0.7 }}>
          © 2026 DANI'S SECRET FORTUNE. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top, #3b1464 0%, #1d0a38 45%, #0e041d 100%)",
    color: "#f5f3ff",
    fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif",
    margin: 0,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    borderBottom: "1px solid rgba(216, 180, 254, 0.2)",
    backgroundColor: "rgba(22, 8, 44, 0.85)",
    position: "sticky",
    top: 0,
    zIndex: 20,
    flexWrap: "wrap",
    gap: "10px",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#f3e8ff",
    textDecoration: "none",
    fontWeight: "700",
    fontSize: "14px",
    letterSpacing: "1px",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    fontSize: "13px",
  },
  navLink: {
    color: "#e9d5ff",
    textDecoration: "none",
  },
  loginBtn: {
    padding: "6px 14px",
    borderRadius: "999px",
    border: "1px solid #fde68a",
    background: "linear-gradient(90deg, #a855f7, #ec4899)",
    color: "#fff",
    fontWeight: "700",
    fontSize: "12px",
    cursor: "pointer",
  },
  main: {
    maxWidth: "520px",
    margin: "0 auto",
    padding: "24px 16px 48px",
  },
  titleSection: {
    textAlign: "center",
    marginBottom: "18px",
  },
  mainTitle: {
    fontSize: "30px",
    fontWeight: "900",
    margin: "0",
    color: "#ffffff",
    textShadow: "0 0 18px rgba(192, 132, 252, 0.9)",
  },
  subBadge: {
    display: "inline-block",
    marginTop: "10px",
    padding: "6px 16px",
    borderRadius: "999px",
    backgroundColor: "rgba(46, 16, 101, 0.8)",
    border: "1px solid rgba(253, 224, 71, 0.5)",
    fontSize: "13px",
    color: "#f3e8ff",
  },
  heroCard: {
    position: "relative",
    borderRadius: "24px",
    overflow: "hidden",
    border: "1px solid rgba(216, 180, 254, 0.35)",
    boxShadow: "0 0 35px rgba(147, 51, 234, 0.45)",
    backgroundColor: "#240d46",
  },
  heroImg: {
    width: "100%",
    display: "block",
  },
  speechBubble: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    color: "#2e1065",
    padding: "12px 16px",
    fontSize: "13px",
    lineHeight: "1.5",
    fontWeight: "600",
    textAlign: "center",
    borderTop: "1px solid #e9d5ff",
  },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "8px",
    marginTop: "18px",
  },
  categoryCard: {
    backgroundColor: "rgba(46, 16, 101, 0.75)",
    border: "1px solid rgba(192, 132, 252, 0.35)",
    borderRadius: "16px",
    padding: "12px 6px",
    textAlign: "center",
    cursor: "pointer",
  },
  categoryCardActive: {
    background: "linear-gradient(180deg, #7e22ce 0%, #3b0764 100%)",
    border: "1.5px solid #fde047",
    boxShadow: "0 0 18px rgba(253, 224, 71, 0.4)",
  },
  formCard: {
    marginTop: "20px",
    padding: "24px 20px",
    borderRadius: "24px",
    background:
      "linear-gradient(180deg, rgba(88, 28, 135, 0.55) 0%, rgba(30, 10, 60, 0.9) 100%)",
    border: "1px solid rgba(253, 224, 71, 0.4)",
    boxShadow: "0 0 30px rgba(126, 34, 206, 0.4)",
  },
  formTitle: {
    fontSize: "19px",
    fontWeight: "800",
    margin: 0,
    color: "#fff",
  },
  twoColGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: "700",
    color: "#f3e8ff",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 12px",
    borderRadius: "12px",
    border: "1px solid rgba(192, 132, 252, 0.4)",
    backgroundColor: "#170730",
    color: "#f3e8ff",
    fontSize: "13px",
  },
  toggleRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "6px",
  },
  pillBtn: {
    padding: "9px 0",
    borderRadius: "999px",
    border: "1px solid rgba(192, 132, 252, 0.35)",
    backgroundColor: "#190836",
    color: "#d8b4fe",
    fontSize: "12px",
    fontWeight: "700",
    cursor: "pointer",
  },
  pillBtnActive: {
    background: "linear-gradient(90deg, #9333ea, #d946ef)",
    color: "#ffffff",
    border: "1px solid #fef08a",
    boxShadow: "0 0 12px rgba(217, 70, 239, 0.6)",
  },
  submitBtn: {
    width: "100%",
    marginTop: "18px",
    padding: "14px",
    borderRadius: "999px",
    border: "1px solid #fde047",
    background: "linear-gradient(90deg, #7e22ce, #d946ef, #7e22ce)",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0 0 22px rgba(217, 70, 239, 0.65)",
  },
  privacyNote: {
    fontSize: "11px",
    textAlign: "center",
    color: "#d8b4fe",
    marginTop: "10px",
    marginBottom: 0,
  },
  resultBox: {
    marginTop: "16px",
    padding: "14px",
    borderRadius: "16px",
    backgroundColor: "rgba(23, 7, 48, 0.9)",
    border: "1px solid rgba(253, 224, 71, 0.45)",
    fontSize: "13px",
    lineHeight: "1.6",
    color: "#faf5ff",
  },
  footer: {
    textAlign: "center",
    padding: "24px 16px",
    borderTop: "1px solid rgba(216, 180, 254, 0.15)",
    color: "#d8b4fe",
    fontSize: "13px",
  },
};
