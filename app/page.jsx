
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #211832, #49345f, #a58bbd)",
      color: "#fff",
      textAlign: "center",
      padding: "80px 20px",
      fontFamily: "sans-serif"
    }}>
      <div style={{ fontSize: "48px" }}>🔮</div>

      <p style={{ color: "#e5d5f5" }}>
        SECRET FORTUNE
      </p>

      <h1 style={{ fontSize: "42px", marginTop: "35px" }}>
        단이의 비밀 상담소
      </h1>

      <p style={{ fontSize: "18px", lineHeight: 1.8 }}>
        언니, 오빠! 💜
        <br />
        오늘은 어떤 비밀이 궁금해?
      </p>

      <div style={{
        maxWidth: "360px",
        margin: "45px auto",
        padding: "28px",
        borderRadius: "24px",
        background: "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.3)"
      }}>
        <div style={{ fontSize: "52px" }}>🧙🏻‍♀️</div>
        <h2>단이가 기다리고 있어!</h2>
        <p>생년월일을 알려주면 운명의 비밀을 살짝 알려줄게.</p>

        <input
          type="date"
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            boxSizing: "border-box"
          }}
        />

        <button style={{
          width: "100%",
          marginTop: "15px",
          padding: "15px",
          border: "none",
          borderRadius: "12px",
          background: "#e5c5ff",
          color: "#39264d",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer"
        }}>
          내 운명 확인하기 ✨
        </button>
      </div>

      <p style={{ fontSize: "12px", color: "#d9c9e8" }}>
        당신만을 위한 작은 운명의 이야기
      </p>
    </main>
  );
}
