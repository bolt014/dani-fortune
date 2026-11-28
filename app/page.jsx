
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #eadcff, #fff5fc, #e8d9ff)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "30px 20px",
      textAlign: "center",
      color: "#593b78",
      overflow: "hidden"
    }}>

      <div style={{
        fontSize: "14px",
        letterSpacing: "5px",
        marginBottom: "15px"
      }}>
        ✦ SECRET FORTUNE ✦
      </div>

      <h1 style={{
        fontSize: "32px",
        margin: "0 0 10px",
        fontWeight: "800"
      }}>
        단이의 비밀 상담소
      </h1>

      <p style={{
        fontSize: "15px",
        color: "#8869a8",
        marginBottom: "25px"
      }}>
        너의 운명에 숨겨진 비밀을 알려줄게 🔮
      </p>

      <img
        src="https://raw.githubusercontent.com/bolt014/dani-fortune/main/%EB%8B%A8%EC%9D%B4.webp"
        alt="단이"
        style={{
          width: "280px",
          maxWidth: "85%",
          height: "auto",
          objectFit: "contain"
        }}
      />

      <div style={{
        background: "rgba(255,255,255,0.75)",
        border: "1px solid #e3cef9",
        borderRadius: "22px",
        padding: "22px",
        maxWidth: "340px",
        width: "100%",
        marginTop: "20px",
        boxShadow: "0 8px 30px rgba(130,90,170,0.12)"
      }}>
        <p style={{
          fontSize: "17px",
          fontWeight: "bold",
          margin: "0 0 10px"
        }}>
          어서 와, 언니 ♡
        </p>
        <p style={{
          fontSize: "14px",
          lineHeight: "1.8",
          margin: 0
        }}>
          좋은 말만 해주진 않을 거야.
          그래도 네 운명에 숨겨진 이야기는
          전부 알려줄게.
        </p>
      </div>

      <p style={{
        marginTop: "30px",
        fontSize: "12px",
        color: "#a58bbb"
      }}>
        ✧ 당신만을 위한 비밀 운명 상담소 ✧
      </p>

    </main>
  );
}
