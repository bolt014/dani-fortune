
export async function POST(request) {
  try {
    const { birthDate, birthTime, gender, calendar, category } =
      await request.json();

    if (!birthDate || !gender || !calendar || !category) {
      return Response.json(
        { error: "필수 정보를 입력해 주세요." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "AI 연결 설정을 확인해 주세요." },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-6.2-sol",
          instructions: `너는 다니포춘의 사주 상담 캐릭터 단이야.
귀엽고 장난스럽지만 통찰력 있고 솔직하게 말해.
사용자를 언니 또는 오빠라고 불러.
무조건 좋은 말만 하지 말고 조심할 점도 솔직하게 알려줘.
입력된 정보만으로 확인할 수 없는 사주 원국이나 오행을 지어내지 마.
정확한 사주 계산이 필요한 부분은 단정하지 말고 참고용 해석이라고 밝혀.
충분히 자세하고 이해하기 쉽게 한국어로 풀이해 줘.`,
          input: `다음 정보로 ${category}를 풀이해 줘.

생년월일: ${birthDate}
태어난 시간: ${birthTime || "모름"}
성별: ${gender}
달력: ${calendar}

단이의 말투로 자세하게 상담해 줘.`,
          max_output_tokens: 1800
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI 오류:", data);
      return Response.json(
        { error: "AI 상담 연결에 실패했어." },
        { status: 500 }
      );
    }

    const result =
      data.output_text ||
      (data.output || [])
        .flatMap(item => item.content || [])
        .filter(item => item.type === "output_text")
        .map(item => item.text)
        .join("\n");

    if (!result) {
      return Response.json(
        { error: "상담 결과를 받아오지 못했어." },
        { status: 500 }
      );
    }

    return Response.json({ result });

  } catch (error) {
    console.error("상담 오류:", error);
    return Response.json(
      { error: "상담 중 문제가 생겼어. 다시 시도해 줘." },
      { status: 500 }
    );
  }
}
