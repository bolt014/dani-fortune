
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #eadcff, #fff5fc)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "30px",
      textAlign: "center",
      color: "#593b78"
    }}>
      <h1>SECRET FORTUNE</h1>
      <h2>단이의 비밀 상담소 💜</h2>

      <img
        src="https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp"
        alt="단이 캐릭터"
        style={{
  width: "420px",
  maxWidth: "90%",
  height: "auto",
  objectFit: "contain",
  filter: "drop-shadow(0 12px 20px rgba(120, 80, 160, 0.2))"
}}
      />

      <p>언니, 오빠! 오늘은 어떤 비밀이 궁금해?</p>
      <p>🔮 단이가 운명의 비밀을 알려줄게!</p>
    </main>
  );
}
