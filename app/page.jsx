
"use client";

import { useState } from "react";

const daniImage =
  "https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp";

const fortunes = [
  { icon: "♡", title: "연애운", desc: "사랑과 인연의 비밀" },
  { icon: "✧", title: "금전운", desc: "재물과 행운의 흐름" },
  { icon: "♜", title: "직업운", desc: "일과 성공의 방향" },
  { icon: "☯", title: "궁합", desc: "두 사람의 운명" },
];

const times = [
  "자시 (23:00~01:00)", "축시 (01:00~03:00)",
  "인시 (03:00~05:00)", "묘시 (05:00~07:00)",
  "진시 (07:00~09:00)", "사시 (09:00~11:00)",
  "오시 (11:00~13:00)", "미시 (13:00~15:00)",
  "신시 (15:00~17:00)", "유시 (17:00~19:00)",
  "술시 (19:00~21:00)", "해시 (21:00~23:00)",
  "모름",
];

export default function Home() {
  const [birth, setBirth] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState("여성");
  const [calendar, setCalendar] = useState("양력");
  const [selected, setSelected] = useState("종합운");

  return (
    <main className="world">
      <div className="star-field" />
      <div className="nebula nebula-a" />
      <div className="nebula nebula-b" />

      <header className="topbar">
        <div className="brand">✦ DANI'S SECRET FORTUNE ✦</div>
        <nav>
          <a href="#home">HOME</a>
          <a href="#fortune">FORTUNE</a>
          <a href="#consult">CONSULTATION</a>
        </nav>
        <span className="top-moon">☾</span>
      </header>

      <section className="hero" id="home">
        <div className="hero-title">
          <div className="overline">✧ THE MYSTICAL DESTINY ROOM ✧</div>
          <h1>단이의 <span>비밀 상담소</span></h1>
          <p>너의 운명 속에 숨겨진 이야기를 찾아줄게</p>
          <div className="ornament">✦ ─────── ❖ ─────── ✦</div>
        </div>

        <div className="palace">
          <div className="ceiling">
            <div className="chandelier">
              <div className="chain" />
              <div className="crystal crown">♕</div>
              <div className="crystal drops">◆　◇　◆　◇　◆</div>
            </div>
            <div className="ceiling-star">✧</div>
          </div>

          <div className="arch arch-left">
            <div className="glass-window">
              <span>☾</span><span>✧</span><span>✦</span>
            </div>
            <div className="window-gold" />
          </div>

          <div className="arch arch-right">
            <div className="glass-window">
              <span>✦</span><span>☽</span><span>✧</span>
            </div>
            <div className="window-gold" />
          </div>

          <div className="pillar pillar-left" />
          <div className="pillar pillar-right" />

          <div className="wall-candle candle-left">
            <div className="flame">✧</div>
            <div className="candle-body" />
            <div className="candle-base" />
          </div>

          <div className="wall-candle candle-right">
            <div className="flame">✧</div>
            <div className="candle-body" />
            <div className="candle-base" />
          </div>

          <div className="hanging-stars">✧　☾　✦　☽　✧</div>

          <div className="center-stage">
            <div className="magic-circle">
              <div className="circle-inner">
                <span className="circle-symbol">✦</span>
              </div>
              <div className="circle-label">✧ THE DESTINY ✧</div>
            </div>

            <div className="dani-stage">
              <img src={daniImage} alt="단이" className="dani-img" />
              <div className="name-tag">♡ DANI ♡</div>
            </div>

            <div className="bolt-stage">
              <div className="bolt-frame">
                <img src="/bolt.png" alt="볼트" />
              </div>
              <div className="name-tag">♡ BOLT ♡</div>
            </div>

            <div className="speech">
              <span className="speech-title">DANI'S MESSAGE</span>
              <p>
                어라? 드디어 왔네, 언니 ♡
                <br />
                좋은 말만 해주진 않을 거야.
                <br />
                그래도 네 운명은 제대로 봐줄게!
              </p>
              <span className="speech-tail">✧</span>
            </div>
          </div>

          <div className="crystal-ball">
            <div className="ball">🔮</div>
            <span>YOUR DESTINY</span>
          </div>

          <div className="tarot tarot-left">
            <div>✦</div><strong>THE MOON</strong><small>XVIII</small>
          </div>

          <div className="tarot tarot-right">
            <div>☾</div><strong>THE STAR</strong><small>XVII</small>
          </div>

          <div className="floor">
            <div className="floor-pattern">✧　◇　✧　◇　✧</div>
          </div>
        </div>

        <div className="hero-caption">
          <span>✧</span> 당신만을 위한 아주 특별한 운명의 공간 <span>✧</span>
        </div>
      </section>

      <section className="fortune-section" id="fortune">
        <div className="section-heading">
          <span>✦ DISCOVER YOUR DESTINY ✦</span>
          <h2>어떤 이야기가 궁금해?</h2>
          <p>마음이 이끄는 운명을 선택해 봐.</p>
        </div>

        <div className="fortune-grid">
          {fortunes.map((item) => (
            <button
              key={item.title}
              onClick={() => setSelected(item.title)}
              className={`fortune-card ${selected === item.title ? "active" : ""}`}
            >
              <span className="card-icon">{item.icon}</span>
              <strong>{item.title}</strong>
              <small>{item.desc}</small>
              <span className="card-bottom">✧　✦　✧</span>
            </button>
          ))}
        </div>
      </section>

      <section className="consult-section" id="consult">
        <div className="form-ornament">✦　☾　✧　☽　✦</div>
        <div className="form-box">
          <div className="section-heading">
            <span>✧ YOUR BIRTH INFORMATION ✧</span>
            <h2>운명의 정보를 알려줘</h2>
            <p>단이가 너의 이야기를 들을 준비를 할게.</p>
          </div>

          <label>생년월일</label>
          <input
            type="date"
            value={birth}
            onChange={(e) => setBirth(e.target.value)}
          />

          <label>태어난 시간</label>
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="">태어난 시간을 선택해 줘</option>
            {times.map((t) => <option key={t}>{t}</option>)}
          </select>

          <label>성별</label>
          <div className="choice-row">
            {["여성", "남성"].map((v) => (
              <button
                key={v}
                className={gender === v ? "chosen" : ""}
                onClick={() => setGender(v)}
              >{v}</button>
            ))}
          </div>

          <label>달력 기준</label>
          <div className="choice-row">
            {["양력", "음력"].map((v) => (
              <button
                key={v}
                className={calendar === v ? "chosen" : ""}
                onClick={() => setCalendar(v)}
              >{v}</button>
            ))}
          </div>

          <div className="selected-fortune">
            선택한 상담: <strong>{selected}</strong>
          </div>

          <button
            className="submit-button"
            onClick={() => {
              if (!birth) {
                alert("생년월일을 먼저 입력해 줘!");
                return;
              }
              alert("정보가 입력됐어! 실제 사주 분석 기능은 다음 단계에서 연결할게.");
            }}
          >
            ✦ 단이에게 운명 물어보기 ✦
          </button>
          <p className="form-note">✧ 너의 이야기는 소중하게 다룰게 ✧</p>
        </div>
        <div className="form-ornament">✧　◇　✦　◇　✧</div>
      </section>

      <footer>
        <div className="footer-logo">☾ DANI'S SECRET FORTUNE ♡</div>
        <p>운명은 정해져 있어도, 이야기는 함께 만들어 가는 거야.</p>
        <small>© 2026 DANI'S SECRET FORTUNE</small>
      </footer>

      <style jsx>{`
        * { box-sizing: border-box; }
        .world {
          min-height: 100vh;
          overflow: hidden;
          position: relative;
          color: #fff4ff;
          background:
            radial-gradient(ellipse at 50% 15%, #75469b 0%, transparent 35%),
            linear-gradient(180deg,#180d2d,#32154d 45%,#1a0d2d);
          font-family: Georgia, "Apple SD Gothic Neo", sans-serif;
        }
        .star-field {
          position:absolute; inset:0; pointer-events:none; opacity:.55;
          background-image:
            radial-gradient(2px 2px at 20px 30px,#fff,transparent),
            radial-gradient(1px 1px at 100px 80px,#f7d9ff,transparent),
            radial-gradient(2px 2px at 180px 150px,#fff,transparent),
            radial-gradient(1px 1px at 230px 50px,#fff,transparent);
          background-size:250px 210px;
        }
        .nebula { position:absolute; width:400px;height:400px;border-radius:50%;filter:blur(100px);opacity:.18;pointer-events:none; }
        .nebula-a { top:350px;left:-250px;background:#c77bff; }
        .nebula-b { top:1000px;right:-250px;background:#e6a6ff; }
        .topbar {
          position:relative;z-index:5;display:flex;justify-content:space-between;
          align-items:center;padding:22px 6%;border-bottom:1px solid #f5d7ff33;
          background:#140923aa;
        }
        .brand { color:#f6d9ff;letter-spacing:3px;font-size:13px; }
        nav { display:flex;gap:28px; }
        nav a { color:#e9d5fa;text-decoration:none;font-size:10px;letter-spacing:2px; }
        .top-moon { color:#f4d7a7;font-size:25px; }
        .hero { position:relative;z-index:1;text-align:center;padding:65px 15px 30px; }
        .overline,.section-heading>span { color:#f2d2ff;letter-spacing:4px;font-size:11px; }
        h1 { font-size:clamp(40px,7vw,68px);line-height:1.2;margin:18px 0;color:#fff2ff;text-shadow:0 0 35px #d38cff; }
        h1 span { color:#e5b9ff; }
        .hero-title>p { color:#e6d2f5;font-size:14px; }
        .ornament { color:#f4d3a0;margin:28px 0;font-size:13px; }
        .palace {
          position:relative;max-width:1050px;height:620px;margin:0 auto;
          border:2px solid #dcb47c99;border-radius:46% 46% 18px 18px / 20% 20% 18px 18px;
          overflow:hidden;
          background:
            radial-gradient(ellipse at 50% 42%,#b37bd155,transparent 45%),
            linear-gradient(90deg,#29123e,#57316d 20%,#3d2058 50%,#57316d 80%,#29123e);
          box-shadow:0 0 45px #b879eb66,inset 0 0 75px #d4a1ff33;
        }
        .palace:before {
          content:"";position:absolute;inset:12px;border:1px solid #f2d4a477;
          border-radius:inherit;pointer-events:none;
        }
        .ceiling {
          position:absolute;top:0;left:15%;width:70%;height:120px;
          border-bottom:2px solid #e4bf8a88;
          background:linear-gradient(#180b2dcc,#774b8e88);
          border-radius:0 0 50% 50%;
        }
        .chandelier { position:absolute;top:0;left:50%;transform:translateX(-50%);color:#ffe2ad; }
        .chain { width:2px;height:28px;background:#d9b17b;margin:auto; }
        .crystal { font-size:40px;text-shadow:0 0 20px #f5cfff; }
        .drops { font-size:17px;white-space:nowrap;color:#f9dca8; }
        .ceiling-star { position:absolute;top:70px;left:20%;color:#fff0bf;font-size:25px; }
        .arch {
          position:absolute;top:115px;width:180px;height:365px;
          border:8px double #cba06f;
          border-radius:100px 100px 10px 10px;
          background:linear-gradient(180deg,#26113f,#74518a99);
          box-shadow:0 0 25px #d7a7ff55,inset 0 0 35px #e8c2ff22;
        }
        .arch-left { left:5%; }
        .arch-right { right:5%; }
        .glass-window {
          position:absolute;inset:12px;border:1px solid #e8c38e;
          border-radius:90px 90px 5px 5px;display:flex;
          flex-direction:column;align-items:center;justify-content:space-evenly;
          color:#ffe6b8;font-size:40px;
          background:radial-gradient(ellipse,#b88bd566,#28133d99);
        }
        .window-gold { position:absolute;inset:50% 0 auto;height:2px;background:#d8b47b; }
        .pillar {
          position:absolute;top:95px;height:420px;width:28px;
          background:linear-gradient(90deg,#57346a,#e2c08c,#76518a);
          box-shadow:0 0 18px #d6a7ff66;
        }
        .pillar-left { left:2%; }
        .pillar-right { right:2%; }
        .wall-candle { position:absolute;top:260px;z-index:2; }
        .candle-left { left:10%; }
        .candle-right { right:10%; }
        .flame { color:#ffe8a8;text-shadow:0 0 15px #ffdc80;font-size:25px; }
        .candle-body { width:14px;height:55px;margin:auto;background:linear-gradient(90deg,#fff0c5,#caa3e3);border-radius:4px; }
        .candle-base { width:36px;height:8px;border-radius:50%;background:#d9b37e; }
        .hanging-stars { position:absolute;top:145px;left:0;right:0;color:#f9dfa9;letter-spacing:18px;font-size:17px; }
        .center-stage { position:absolute;inset:120px 15% 35px; }
        .magic-circle {
          position:absolute;left:50%;top:30px;transform:translateX(-50%);
          width:410px;height:410px;border:2px solid #e5c18b99;border-radius:50%;
          box-shadow:0 0 35px #d8a0ff55,inset 0 0 40px #c993ff33;
          outline:1px dashed #f2d3a877;outline-offset:12px;
        }
        .circle-inner { position:absolute;inset:30px;border:1px solid #f1d3a877;border-radius:50%; }
        .circle-symbol { display:block;margin-top:10px;color:#f8e1b6;font-size:28px; }
        .circle-label { position:absolute;bottom:18px;left:0;right:0;color:#f3d9ae;font-size:9px;letter-spacing:4px; }
        .dani-stage {
          position:absolute;left:50%;bottom:0;transform:translateX(-50%);
          height:420px;width:340px;display:flex;justify-content:center;align-items:flex-end;
        }
        .dani-img {
          position:relative;z-index:2;max-height:390px;max-width:100%;
          object-fit:contain;filter:drop-shadow(0 0 25px #e4b4ff77);
        }
        .name-tag { color:#ffe1b2;font-size:10px;letter-spacing:3px;margin-top:6px;text-shadow:0 0 10px #e7baff; }
        .bolt-stage {
          position:absolute;bottom:18px;left:calc(50% + 180px);
          width:125px;display:flex;flex-direction:column;align-items:center;z-index:3;
        }
        .bolt-frame {
          width:115px;height:125px;border:2px solid #e5c18b;
          border-radius:55% 55% 35% 35%;overflow:hidden;
          background:linear-gradient(145deg,#f7e5ff,#a985c8);
          box-shadow:0 0 25px #d7a2ff88;
        }
        .bolt-frame img { width:100%;height:100%;object-fit:cover; }
        .speech {
          position:absolute;z-index:4;right:-3%;top:110px;
          padding:19px 23px;border:1px solid #f6dbab;
          border-radius:20px;background:linear-gradient(145deg,#fff0ff,#ead3f9);
          color:#56316d;font-size:13px;line-height:1.9;
          box-shadow:0 0 25px #e2b5ff88;
        }
        .speech-title { font-size:9px;letter-spacing:3px;color:#9863b4; }
        .speech p { margin:8px 0 0; }
        .speech-tail { position:absolute;bottom:-14px;left:30px;color:#f1d9fb;font-size:22px; }
        .crystal-ball { position:absolute;left:7%;bottom:45px;color:#f8dba9;font-size:10px;letter-spacing:2px; }
        .ball { font-size:55px;filter:drop-shadow(0 0 15px #e0aaff); }
        .tarot {
          position:absolute;bottom:55px;width:82px;height:125px;
          border:2px solid #d9b47b;border-radius:8px;
          background:linear-gradient(145deg,#48245f,#241039);
          color:#f7dba9;display:flex;flex-direction:column;
          align-items:center;justify-content:space-around;
          box-shadow:0 0 20px #d6a0ff55;
        }
        .tarot div { font-size:32px; }
        .tarot strong { font-size:8px;letter-spacing:1px; }
        .tarot small { font-size:9px; }
        .tarot-left { left:23%;transform:rotate(-10deg); }
        .tarot-right { right:23%;transform:rotate(10deg); }
        .floor {
          position:absolute;bottom:0;left:0;right:0;height:38px;
          background:linear-gradient(#4d2b62,#1a0b2c);
          border-top:2px solid #d5af7c;
        }
        .floor-pattern { color:#f4d7a6;letter-spacing:24px;font-size:15px; }
        .hero-caption { margin:25px 0 0;color:#e7c9f7;font-size:12px;letter-spacing:2px; }
        .hero-caption span { color:#f3d59e; }
        .fortune-section,.consult-section { position:relative;z-index:1;max-width:900px;margin:75px auto;padding:0 20px;text-align:center; }
        .section-heading h2 { font-size:29px;margin:17px 0 9px;text-shadow:0 0 20px #d99cff77; }
        .section-heading p { color:#d6c1e8;font-size:13px; }
        .fortune-grid { display:grid;grid-template-columns:repeat(4,1fr);gap:15px;margin-top:35px; }
        .fortune-card {
          min-height:180px;padding:22px 12px;color:white;cursor:pointer;
          border:1px solid #e9c68d99;border-radius:18px;
          background:linear-gradient(145deg,#754b8a99,#29133e);
          box-shadow:inset 0 0 25px #e5baff22,0 8px 25px #10071e66;
          transition:.2s;
        }
        .fortune-card:hover,.fortune-card.active {
          transform:translateY(-4px);border-color:#ffe5b4;
          box-shadow:0 0 25px #d99cff88,inset 0 0 25px #e6baff33;
        }
        .card-icon { display:block;font-size:35px;color:#ffdfaa;margin-bottom:14px; }
        .fortune-card strong { display:block;font-size:16px; }
        .fortune-card small { display:block;color:#dfc7f0;margin-top:9px;font-size:11px; }
        .card-bottom { display:block;color:#e6c18c;margin-top:16px;font-size:12px; }
        .consult-section { max-width:680px;margin-top:90px; }
        .form-ornament { color:#f1d19b;letter-spacing:14px;margin:25px 0;font-size:17px; }
        .form-box {
          padding:42px 48px;border:2px solid #e7c18c;
          outline:1px solid #e8c8f0;outline-offset:8px;
          border-radius:28px;background:
            radial-gradient(ellipse at top,#9b6ab155,transparent 50%),
            linear-gradient(145deg,#57336fdd,#26123d);
          box-shadow:0 0 45px #d39aff55,inset 0 0 35px #e8c2ff22;
          text-align:left;
        }
        .form-box .section-heading { text-align:center;margin-bottom:30px; }
        .form-box label { display:block;margin:20px 0 9px;color:#f5dfff;font-size:13px; }
        .form-box input,.form-box select {
          width:100%;padding:15px;border:1px solid #d9b47b;
          border-radius:12px;background:#241239;color:#fff0ff;font-size:14px;
        }
        .choice-row { display:flex;gap:12px; }
        .choice-row button {
          flex:1;padding:13px;border:1px solid #d8b47d;border-radius:12px;
          color:#fff0ff;background:#ffffff10;cursor:pointer;
        }
        .choice-row button.chosen { background:#9a66bd99;border-color:#ffe3b0;box-shadow:0 0 15px #dcaaff55; }
        .selected-fortune { margin-top:22px;color:#e7d3f5;font-size:12px; }
        .selected-fortune strong { color:#ffe0ae; }
        .submit-button {
          width:100%;padding:18px;margin-top:25px;border:1px solid #fff0c8;
          border-radius:40px;background:linear-gradient(90deg,#f5d6ad,#e5baff,#f4d3a5);
          color:#3b2051;font-size:16px;font-weight:bold;cursor:pointer;
          box-shadow:0 0 25px #e0aaff88;
        }
        .form-note { text-align:center;color:#d9c0e9;font-size:10px;margin-top:16px; }
        footer {
          position:relative;z-index:1;text-align:center;padding:45px 15px;
          border-top:1px solid #e6c28b66;background:#150a25cc;color:#eacfff;
        }
        .footer-logo { letter-spacing:4px;font-size:13px; }
        footer p { color:#cbb1dd;font-size:12px; }
        footer small { color:#aa8bbb;font-size:9px;letter-spacing:2px; }
        @media(max-width:700px) {
          .topbar { flex-direction:column;gap:14px; }
          nav { gap:14px; }
          .palace { height:520px; }
          .arch { width:95px;height:280px;top:110px; }
          .pillar { width:12px; }
          .center-stage { inset:120px 5% 30px; }
          .magic-circle { width:290px;height:290px;top:55px; }
          .dani-stage { width:245px;height:340px; }
          .dani-img { max-height:310px; }
          .bolt-stage { left:calc(50% + 100px);width:80px;bottom:15px; }
          .bolt-frame { width:75px;height:85px; }
          .speech { top:8px;right:2%;padding:10px 13px;font-size:10px; }
          .tarot { display:none; }
          .crystal-ball { left:5%;bottom:35px; }
          .ball { font-size:37px; }
          .wall-candle { top:300px; }
          .fortune-grid { grid-template-columns:repeat(2,1fr); }
          .form-box { padding:30px 22px; }
        }
        @media(max-width:380px) {
          .palace { height:480px; }
          .dani-stage { width:210px; }
          .bolt-stage { left:calc(50% + 75px); }
          .speech { font-size:9px; }
        }
      `}</style>
    </main>
  );
}
