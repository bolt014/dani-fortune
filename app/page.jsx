
"use client";

import { useState } from "react";

export default function Home() {
  const [birth, setBirth] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState("여성");

  const base =
    "https://raw.githubusercontent.com/bolt014/dani-fortune/main";

  return (
    <main className="min-h-screen overflow-hidden bg-[#160b2d] text-[#fff2ff]">
      <style jsx global>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        .stars {
          background-image:
            radial-gradient(white 1px, transparent 1px),
            radial-gradient(#d9aaff 1px, transparent 1px);
          background-size: 65px 65px, 105px 105px;
          background-position: 0 0, 30px 40px;
        }
        .gold { color: #f8d99a; }
        .glass {
          background: linear-gradient(145deg, rgba(95,55,139,.78), rgba(35,18,68,.9));
          border: 1px solid rgba(248,217,154,.65);
          box-shadow: 0 0 25px rgba(191,126,255,.2), inset 0 0 25px rgba(255,255,255,.05);
          backdrop-filter: blur(8px);
        }
        .arch {
          border: 3px solid #d9b477;
          border-bottom: 0;
          border-radius: 260px 260px 0 0;
          box-shadow: 0 0 30px #9e65d9;
        }
        .glow { text-shadow: 0 0 15px #d9aaff, 0 0 30px #9d5bd4; }
        .magic {
          border: 1px solid rgba(240,207,255,.6);
          border-radius: 50%;
          box-shadow: 0 0 25px rgba(194,124,255,.5), inset 0 0 25px rgba(194,124,255,.3);
        }
        .fortune:hover {
          transform: translateY(-7px);
          box-shadow: 0 0 28px rgba(224,174,255,.45);
        }
      `}</style>

      <div className="stars relative">
        <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-14">
          <div className="gold text-xl tracking-[.25em]">SECRET FORTUNE</div>
          <div className="text-sm text-purple-200">단이의 비밀 상담소</div>
        </header>

        <section className="relative mx-auto max-w-6xl px-5 pb-16 pt-8 text-center">
          <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-500/20 blur-[100px]" />

          <p className="gold relative mb-3 tracking-[.4em] text-sm">
            ✦ THE SECRET OF DESTINY ✦
          </p>
          <h1 className="glow relative text-4xl font-bold md:text-6xl">
            너의 운명, 살짝 들여다볼까?
          </h1>
          <p className="relative mt-4 text-purple-200">
            아무에게도 말하지 못한 비밀까지, 단이가 들어줄게.
          </p>

          <div className="relative mx-auto mt-12 max-w-4xl">
            <div className="arch relative min-h-[540px] overflow-hidden bg-gradient-to-b from-[#633b91] via-[#342052] to-[#160b2d] px-5 pt-12">
              <div className="absolute inset-x-8 top-12 h-64 rounded-t-full border border-amber-200/50 bg-gradient-to-b from-[#c5a2ff]/20 to-transparent" />
              <div className="absolute left-8 top-20 text-3xl gold">✧</div>
              <div className="absolute right-8 top-28 text-3xl gold">✦</div>
              <div className="absolute left-1/2 top-4 -translate-x-1/2 text-4xl gold">♛</div>

              <div className="magic absolute left-1/2 top-28 h-64 w-64 -translate-x-1/2" />
              <div className="absolute left-1/2 top-36 h-48 w-48 -translate-x-1/2 rounded-full border border-purple-200/40" />

              <div className="relative z-10 flex flex-col items-center">
                <div className="glass mb-5 rounded-2xl px-6 py-4 text-lg">
                  어서 와, 언니. 기다리고 있었어. ✨
                  <p className="mt-2 text-sm text-purple-200">
                    좋은 말만 해주진 않을 거야. 준비됐지?
                  </p>
                </div>

                <img
                  src={`${base}/%EB%8B%A8%EC%9D%B4.webp`}
                  alt="단이"
                  className="h-[300px] max-w-full object-contain drop-shadow-[0_0_30px_rgba(219,170,255,.7)]"
                />

                <div className="gold mt-2 text-sm tracking-[.3em]">
                  ✧ DANI ✧
                </div>
              </div>

              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-3xl tracking-[.6em] gold">
                ☾ ✦ ☽
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="mb-10 text-center">
          <p className="gold tracking-[.35em] text-sm">YOUR DESTINY</p>
          <h2 className="mt-3 text-3xl font-bold">어떤 운명이 궁금해?</h2>
          <p className="mt-3 text-purple-200">단이가 네 이야기를 들어줄게.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["♡", "연애운", "사랑과 인연의 흐름"],
            ["✧", "금전운", "돈과 재물의 흐름"],
            ["☾", "직업운", "일과 성공의 흐름"],
            ["♧", "인간관계", "사람들과의 인연"],
            ["✦", "종합운", "다가올 운명의 전체 흐름"],
            ["♢", "궁합", "두 사람의 특별한 인연"],
          ].map(([icon, title, desc]) => (
            <div key={title} className="glass fortune rounded-2xl p-7 text-center transition">
              <div className="gold text-3xl">{icon}</div>
              <h3 className="mt-3 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-purple-200">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 pb-24">
        <div className="glass rounded-3xl p-7 md:p-10">
          <div className="text-center">
            <p className="gold tracking-[.3em] text-sm">BIRTH INFORMATION</p>
            <h2 className="mt-3 text-3xl font-bold">운명의 문을 열어볼까?</h2>
            <p className="mt-3 text-sm text-purple-200">
              태어난 순간에 담긴 너의 이야기를 알려줘.
            </p>
          </div>

          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              alert("아직 운세 분석 기능은 연결되지 않았어. 다음 단계에서 연결하자!");
            }}
          >
            <label className="block">
              <span className="mb-2 block text-sm gold">생년월일</span>
              <input
                required
                type="date"
                value={birth}
                onChange={(e) => setBirth(e.target.value)}
                className="w-full rounded-xl border border-purple-300/40 bg-[#211238] p-4 text-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm gold">태어난 시간</span>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-xl border border-purple-300/40 bg-[#211238] p-4 text-white"
              />
            </label>

            <div>
              <span className="mb-2 block text-sm gold">성별</span>
              <div className="grid grid-cols-2 gap-3">
                {["여성", "남성"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setGender(item)}
                    className={`rounded-xl border p-4 ${
                      gender === item
                        ? "border-amber-200 bg-purple-500/40"
                        : "border-purple-300/40 bg-[#211238]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button className="w-full rounded-xl border border-amber-200 bg-gradient-to-r from-[#8050ad] to-[#b078d5] p-4 font-bold text-white shadow-lg">
              ✧ 단이에게 운명 물어보기 ✧
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-purple-300/20 py-8 text-center text-xs text-purple-300">
        SECRET FORTUNE · 단이의 비밀 상담소
      </footer>
    </main>
  );
}
