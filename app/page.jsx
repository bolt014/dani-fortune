"use client";

import React, { useState } from "react";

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

export default function ExactPosterFortunePage() {
  const [selectedCategory, setSelectedCategory] = useState("연애운");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [gender, setGender] = useState("여성");
  const [calendarType, setCalendarType] = useState("양력");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!birthDate) {
      alert("생년월일을 선택해 줘!");
      return;
    }

    setLoading(true);
    setResult("");

    setTimeout(() => {
      setResult(
        `[${selectedCategory}] ${calendarType} ${birthDate} · ${
          birthTime || "시간 미상"
        } · ${gender} 사주 미리보기야! 나중에 AI 풀이 API를 연결하면 여기에 진짜 운세가 떠.`
      );
      setLoading(false);
    }, 500);
  };

  return (
    <div style={styles.wrapper}>
      {/* 시안 이미지 전체 컨테이너 (세로 비율 유지하면서 위에 투명 입력/버튼 배치) */}
      <div style={styles.posterBox}>
        <img
          src="/dani-bg.webp"
          alt="단이의 비밀 상담소"
          style={styles.bgImage}
        />

        {/* 상단 메뉴 투명 클릭 영역 (홈 / 운세상담 / 이용안내 / FAQ / 로그인) */}
        <a
          href="#fortune-form"
          aria-label="홈"
          style={{ ...styles.hotSpot, top: "0.5%", left: "63%", width: "6%", height: "2.5%" }}
        />
        <a
          href="#fortune-form"
          aria-label="운세상담"
          style={{ ...styles.hotSpot, top: "0.5%", left: "69.5%", width: "9%", height: "2.5%" }}
        />
        <a
          href="#fortune-form"
          aria-label="이용안내"
          style={{ ...styles.hotSpot, top: "0.5%", left: "78.5%", width: "8.5%", height: "2.5%" }}
        />
        <a
          href="#fortune-form"
          aria-label="FAQ"
          style={{ ...styles.hotSpot, top: "0.5%", left: "87%", width: "5.5%", height: "2.5%" }}
        />
        <button
          type="button"
          onClick={() => alert("로그인 기능은 곧 열릴 예정이야!")}
          aria-label="로그인"
          style={{ ...styles.hotSpot, top: "0.5%", left: "92.5%", width: "6.5%", height: "2.5%" }}
        />

        {/* 운세 4종 선택 버튼 투명 영역 */}
        <button
          type="button"
          onClick={() => setSelectedCategory("연애운")}
          style={{
            ...styles.hotSpot,
            top: "43.5%",
            left: "5%",
            width: "21.5%",
            height: "11%",
            ...(selectedCategory === "연애운" ? styles.activeGlow : {}),
          }}
          title="연애운 선택"
        />
        <button
          type="button"
          onClick={() => setSelectedCategory("금전운")}
          style={{
            ...styles.hotSpot,
            top: "43.5%",
            left: "27.5%",
            width: "21.5%",
            height: "11%",
            ...(selectedCategory === "금전운" ? styles.activeGlow : {}),
          }}
          title="금전운 선택"
        />
        <button
          type="button"
          onClick={() => setSelectedCategory("직업운")}
          style={{
            ...styles.hotSpot,
            top: "43.5%",
            left: "50.5%",
            width: "21.5%",
            height: "11%",
            ...(selectedCategory === "직업운" ? styles.activeGlow : {}),
          }}
          title="직업운 선택"
        />
        <button
          type="button"
          onClick={() => setSelectedCategory("궁합")}
          style={{
            ...styles.hotSpot,
            top: "43.5%",
            left: "73%",
            width: "21.5%",
            height: "11%",
            ...(selectedCategory === "궁합" ? styles.activeGlow : {}),
          }}
          title="궁합 선택"
        />

        {/* 입력 폼 오버레이 */}
        <form id="fortune-form" onSubmit={handleSubmit}>
          {/* 생년월일 입력칸 */}
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            aria-label="생년월일"
            style={{
              ...styles.overlayField,
              top: "66.2%",
              left: "13.5%",
              width: "35.5%",
              height: "4.6%",
            }}
          />

          {/* 태어난 시간 선택칸 */}
          <select
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            aria-label="태어난 시간"
            style={{
              ...styles.overlayField,
              top: "66.2%",
              left: "51.5%",
              width: "35.5%",
              height: "4.6%",
            }}
          >
            <option value="">시간을 선택하세요</option>
            {TIME_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          {/* 성별: 여성 / 남성 */}
          <button
            type="button"
            onClick={() => setGender("여성")}
            aria-label="여성"
            style={{
              ...styles.hotSpot,
              top: "74.3%",
              left: "15.5%",
              width: "16.5%",
              height: "4.3%",
              borderRadius: "999px",
              ...(gender === "여성" ? styles.activeRing : {}),
            }}
          />
          <button
            type="button"
            onClick={() => setGender("남성")}
            aria-label="남성"
            style={{
              ...styles.hotSpot,
              top: "74.3%",
              left: "34%",
              width: "16.5%",
              height: "4.3%",
              borderRadius: "999px",
              ...(gender === "남성" ? styles.activeRing : {}),
            }}
          />

          {/* 달력 기준: 양력 / 음력 */}
          <button
            type="button"
            onClick={() => setCalendarType("양력")}
            aria-label="양력"
            style={{
              ...styles.hotSpot,
              top: "74.3%",
              left: "52.5%",
              width: "16.5%",
              height: "4.3%",
              borderRadius: "999px",
              ...(calendarType === "양력" ? styles.activeRing : {}),
            }}
          />
          <button
            type="button"
            onClick={() => setCalendarType("음력")}
            aria-label="음력"
            style={{
              ...styles.hotSpot,
              top: "74.3%",
              left: "71%",
              width: "16.5%",
              height: "4.3%",
              borderRadius: "999px",
              ...(calendarType === "음력" ? styles.activeRing : {}),
            }}
          />

          {/* 단이에게 운명 물어보기 버튼 */}
          <button
            type="submit"
            disabled={loading}
            aria-label="단이에게 운명 물어보기"
            style={{
              ...styles.hotSpot,
              top: "81.2%",
              left: "24%",
              width: "52%",
              height: "5.5%",
              borderRadius: "999px",
            }}
          />
        </form>

        {/* 결과 창 (운세 물어보기 누르면 아래쪽에 떠) */}
        {result && (
          <div style={styles.resultOverlay}>
            <div style={{ fontWeight: "800", marginBottom: "6px" }}>
              {loading ? "🔮 단이가 점괘 보는 중..." : "✨ 단이의 운세 풀이"}
            </div>
            <div>{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "#0c0319",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "0",
    margin: "0",
  },
  posterBox: {
    position: "relative",
    width: "100%",
    maxWidth: "600px",
  },
  bgImage: {
    width: "100%",
    height: "auto",
    display: "block",
    userSelect: "none",
  },
  hotSpot: {
    position: "absolute",
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },
  activeGlow: {
    borderRadius: "18px",
    boxShadow: "0 0 16px rgba(253, 224, 71, 0.75)",
    border: "1.5px solid rgba(253, 224, 71, 0.85)",
  },
  activeRing: {
    boxShadow: "0 0 12px rgba(253, 224, 71, 0.8)",
    border: "1.5px solid rgba(253, 224, 71, 0.9)",
  },
  overlayField: {
    position: "absolute",
    borderRadius: "10px",
    border: "1px solid rgba(253, 224, 71, 0.55)",
    backgroundColor: "rgba(24, 8, 48, 0.85)",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: "600",
    padding: "0 8px",
    boxSizing: "border-box",
  },
  resultOverlay: {
    position: "relative",
    margin: "14px",
    padding: "16px",
    borderRadius: "16px",
    backgroundColor: "rgba(26, 8, 54, 0.96)",
    border: "1px solid #fde047",
    color: "#faf5ff",
    fontSize: "13px",
    lineHeight: "1.6",
  },
};
