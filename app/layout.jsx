
export const metadata = {
  title: "단이의 비밀 상담소",
  description: "단이와 함께 알아보는 나만의 운명 이야기"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body style={{
        margin: 0,
        padding: 0,
        fontFamily: "sans-serif"
      }}>
        {children}
      </body>
    </html>
  );
}
