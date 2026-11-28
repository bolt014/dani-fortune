
export async function POST(request) {
  try {
    const {
      birthDate,
      birthTime,
      gender,
      calendar,
      category
    } = await request.json();

    if (!birthDate || !gender || !calendar || !category) {
      return Response.json(
        { error: "필수 정보를 입력해 주세요." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Gemini API 키가 등록되지 않았어." },
        { status: 500 }
      );
    }

    const prompt = `
너는 다니포춘의 사주 상담 캐릭터 단이야.

성격과 말투:
- 귀엽고 장난스럽지만 통찰력 있고 솔직해.
- 사용자를 언니 또는 오빠라고 불러.
- 무조건 좋은 말만 하지 말고 조심할 점도 알려줘.
- 따뜻하고 신비로운 분위기로 이야기해.
- 어려운 한자나 전문용어는 쉽게 설명해.

상담 정보:
생년월일: ${birthDate}
태어난 시간: ${birthTime || "모름"}
성별: ${gender}
달력: ${calendar}
상담 분야: ${category}

요청:
${category}에 대해 자세하고 읽기 쉽게 상담해 줘.
확인되지 않은 사주 원국이나 오행을 지어내지 마.
정확한 계산이 불가능한 부분은 참고용 해석이라고 밝혀 줘.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: "너는 다니포춘의 귀엽고 솔직한 사주 상담 캐릭터 단이야. 한국어로 답변해."
              }
            ]
          },
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 1500
          }
        }),
        signal: AbortSignal.timeout(8000)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API 오류:", data);
      return Response.json(
        {
          error: data.error?.message || "Gemini 상담 연결에 실패했어."
        },
        { status: response.status }
      );
    }

    const result = (
      data.candidates?.[0]?.content?.parts || []
    )
      .map((part) => part.text || "")
      .join("\n");

    if (!result) {
      return Response.json(
        { error: "상담 결과를 받아오지 못했어. 다시 시도해 줘." },
        { status: 500 }
      );
    }

    return Response.json({ result });

  } catch (error) {
    console.error("상담 서버 오류:", error);

    return Response.json(
      {
        error: error.name === "TimeoutError"
          ? "단이가 답변을 준비하는 데 시간이 너무 오래 걸렸어. 다시 시도해 줘."
          : "상담 중 문제가 생겼어. 다시 시도해 줘."
      },
      { status: 500 }
    );
  }
}
