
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
      <div style={{fontSize: "48px"}}>🔮</div>

      <p style={{letterSpacing: "5px", color: "#e5d5f5"}}>
        SECRET FORTUNE
      </p>

      <h1 style={{fontSize: "42px", marginTop: "35px"}}>
        단이의 비밀 상담소
      </h1>

      <p style={{fontSize: "18px", lineHeight: 1.8}}>
        언니, 오빠!<br />
        오늘은 어떤 비밀이 궁금해?
      </p>

      <div style={{
        margin: "45px auto",
        maxWidth: "360px",
        padding: "28px",
        borderRadius: "24px",
        background: "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.3)"
      }}>
        <div style={{fontSize: "64px"}}>🌙</div>
        <h2>단이가 기다리고 있어!</h2>
        <p>너의 운명 속에 숨겨진 이야기를 알려줄게.</p>
        <button style={{
          marginTop: "20px",
          padding: "15px 30px",
          borderRadius: "30px",
          border: "none",
          background: "#ead8ff",
          color: "#49345f",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer"
        }}>
          내 운명 알아보기
        </button>
      </div>

      <p style={{fontSize: "13px", color: "#e5d5f5"}}>
        당신만을 위한 작은 운명의 이야기
      </p>
    </main>
  );
}
