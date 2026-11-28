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

    // TODO: 나중에 만세력 계산 + AI API(/api/fortune) 연동으로 교체
    setTimeout(() => {
      setResult(
        `[${calLabel} ${birthDate} · ${birthTime || "시간 미상"} · ${genderLabel}] ` +
          `단이가 본 '${catLabel}' 미리보기야! 나중에 AI 풀이 API를 연결하면 여기에 진짜 상세 운세가 뜨게 만들 수 있어.`
      );
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#120824] text-purple-50 flex flex-col items-center selection:bg-fuchsia-500 selection:text-white">
      {/* 상단 네비게이션 바 */}
      <header className="w-full max-w-5xl px-4 py-3 flex items-center justify-between border-b border-purple-400/20 bg-[#1a0b33]/80 backdrop-blur-md sticky top-0 z-20">
        <a
          href="#"
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider text-purple-100"
        >
          <span>🌙</span>
          <span>DANI'S SECRET FORTUNE ♡</span>
        </a>

        <nav className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm text-purple-200/90">
          <a href="#top" className="hover:text-white transition">
            홈
          </a>
          <a href="#form-section" className="hover:text-white transition">
            운세상담
          </a>
          <a href="#info" className="hover:text-white transition">
            이용안내
          </a>
          <a href="#faq" className="hover:text-white transition">
            FAQ
          </a>
          <button
            type="button"
            className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-amber-300/80 text-slate-950 font-bold text-xs shadow-md hover:brightness-110 transition cursor-pointer"
          >
            로그인
          </button>
        </nav>
      </header>

      {/* 메인 컨테이너 */}
      <main id="top" className="w-full max-w-[540px] px-4 pt-6 pb-12">
        {/* 타이틀 영역 */}
        <section className="text-center mb-4">
          <div className="text-amber-300 text-xl mb-1">👑</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-purple-100 to-amber-200 drop-shadow-[0_0_18px_rgba(192,132,252,0.8)]">
            ✦ 단이의 비밀 상담소 ✦
          </h1>
          <p className="mt-2 inline-block px-4 py-1 rounded-full text-xs sm:text-sm text-purple-100 bg-purple-950/70 border border-amber-300/40">
            당신의 운명에 숨겨진 비밀을 알려줄게 ♡
          </p>
        </section>

        {/* 메인 일러스트 + 말풍선 */}
        <section className="relative rounded-3xl overflow-hidden border border-purple-300/30 shadow-[0_0_40px_rgba(147,51,234,0.45)] bg-purple-950/50">
          <img
            src="/dani-hero.png"
            alt="단이의 비밀 상담소 캐릭터와 강아지"
            className="w-full h-auto object-cover block"
          />

          {/* 말풍선 오버레이 */}
          <div className="sm:absolute sm:top-8 sm:right-4 max-w-[230px] mx-auto my-3 sm:my-0 bg-white/95 text-purple-950 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed font-medium shadow-xl border border-purple-200">
            어라? 드디어 왔네, 언니 ♡
            <br />
            좋은 말만 해주진 않을 거야.
            <br />
            그래도 네 운명은 제대로 봐줄게!
          </div>
        </section>

        {/* 운세 카테고리 4종 선택 */}
        <section
          aria-label="운세 종류 선택"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`group rounded-2xl py-3 px-2 text-center transition cursor-pointer border ${
                  active
                    ? "bg-gradient-to-b from-purple-600/90 to-indigo-900/95 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.4)] scale-[1.02]"
                    : "bg-purple-950/65 border-purple-400/30 hover:border-purple-300/70"
                }`}
              >
                <div className="text-xl mb-1">{cat.icon}</div>
                <div className="text-sm font-bold text-white">{cat.title}</div>
                <div className="text-[11px] text-purple-200/80 mt-0.5">
                  {cat.sub}
                </div>
              </button>
            );
          })}
        </section>

        {/* 사주 입력 카드 */}
        <section
          id="form-section"
          className="mt-6 rounded-3xl p-5 sm:p-6 bg-gradient-to-b from-purple-900/55 via-[#241047]/80 to-[#170930]/90 border border-amber-300/35 shadow-[0_0_35px_rgba(126,34,206,0.4)] backdrop-blur-md"
        >
          <div className="text-center mb-5">
            <h2 className="text-lg sm:text-xl font-bold text-purple-50">
              ✦ ✦ 운명의 정보를 알려줘 ✦ ✦
            </h2>
            <p className="text-xs text-purple-200/80 mt-1">
              정확한 사주 분석을 위한 기본 정보야!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 생년월일 & 태어난 시간 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-purple-100 mb-1.5">
                  📅 생년월일
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full rounded-xl px-3 py-2.5 text-sm bg-[#16092e]/90 text-purple-100 border border-purple-400/35 focus:outline-none focus:border-amber-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-purple-100 mb-1.5">
                  🕒 태어난 시간
                </label>
                <select
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full rounded-xl px-3 py-2.5 text-sm bg-[#16092e]/90 text-purple-100 border border-purple-400/35 focus:outline-none focus:border-amber-300"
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <span className="block text-xs font-semibold text-purple-100 mb-1.5">
                  성별
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGender("female")}
                    className={`py-2 rounded-full text-xs font-bold transition cursor-pointer border ${
                      gender === "female"
                        ? "bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white border-amber-200 shadow-[0_0_12px_rgba(232,121,249,0.6)]"
                        : "bg-[#190a34]/80 text-purple-200 border-purple-400/30"
                    }`}
                  >
                    여성 ♀
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("male")}
                    className={`py-2 rounded-full text-xs font-bold transition cursor-pointer border ${
                      gender === "male"
                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-amber-200 shadow-[0_0_12px_rgba(129,140,248,0.6)]"
                        : "bg-[#190a34]/80 text-purple-200 border-purple-400/30"
                    }`}
                  >
                    남성 ♂
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-purple-100 mb-1.5">
                  달력 기준
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCalendarType("solar")}
                    className={`py-2 rounded-full text-xs font-bold transition cursor-pointer border ${
                      calendarType === "solar"
                        ? "bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white border-amber-200 shadow-[0_0_12px_rgba(192,132,252,0.6)]"
                        : "bg-[#190a34]/80 text-purple-200 border-purple-400/30"
                    }`}
                  >
                    양력
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalendarType("lunar")}
                    className={`py-2 rounded-full text-xs font-bold transition cursor-pointer border ${
                      calendarType === "lunar"
                        ? "bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white border-amber-200 shadow-[0_0_12px_rgba(192,132,252,0.6)]"
                        : "bg-[#190a34]/80 text-purple-200 border-purple-400/30"
                    }`}
                  >
                    음력
                  </button>
                </div>
              </div>
            </div>

            {/* 메인 CTA 버튼 */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-3 py-3.5 px-4 rounded-full font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-600 border border-amber-300/80 shadow-[0_0_24px_rgba(217,70,239,0.65)] hover:brightness-110 active:scale-[0.99] transition cursor-pointer disabled:opacity-60"
            >
              {loading
                ? "🔮 단이가 사주 명반 펼치는 중..."
                : "🔮 단이에게 운명 물어보기 ✦"}
            </button>

            <p className="text-[11px] text-center text-purple-200/70 pt-1">
              🔒 입력한 정보는 상담을 위한 정보로만 사용돼요
            </p>
          </form>

          {/* 결과 출력 영역 */}
          {result && (
            <div className="mt-5 p-4 rounded-2xl bg-purple-950/90 border border-amber-300/40 text-xs sm:text-sm leading-relaxed text-purple-50">
              {result}
            </div>
          )}
        </section>
      </main>

      {/* 푸터 */}
      <footer className="w-full py-6 px-4 text-center border-t border-purple-400/15 text-purple-200/70">
        <div className="text-xs sm:text-sm font-semibold tracking-widest text-purple-100">
          ✦ DANI'S SECRET FORTUNE ✦
        </div>
        <p className="text-xs mt-1">당신의 운명 속 숨겨진 이야기를 찾아서 ♡</p>
        <p className="text-[11px] mt-2 text-purple-300/60">
          © 2026 DANI'S SECRET FORTUNE. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
