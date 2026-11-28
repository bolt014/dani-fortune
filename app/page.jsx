
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      width: "100%",
      background: "#190c30",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      overflow: "hidden",
      padding: 0,
      margin: 0
    }}>
      <img
        src="/dani-home.png"
        alt="단이의 비밀 상담소"
        style={{
          display: "block",
          width: "100%",
          maxWidth: "1024px",
          height: "auto",
          objectFit: "contain"
        }}
      />
    </main>
  );
}
