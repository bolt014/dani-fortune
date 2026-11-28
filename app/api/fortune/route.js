
import { Solar, Lunar } from "lunar-javascript";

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

    // 생년월일 확인
    const dateParts = birthDate.split("-").map(Number);

    if (
      dateParts.length !== 3 ||
      dateParts.some(Number.isNaN)
    ) {
      return Response.json(
        { error: "생년월일을 확인해 줘." },
        { status: 400 }
      );
    }

    const [year, month, day] = dateParts;

    // 시간대별 대표 시각
    // 사이트의 시간 구간 가운데 시각을 사용해.
    const timeMap = {
      "자시": [0, 30],
      "축시": [2, 30],
      "인시": [4, 30],
      "묘시": [6, 30],
      "진시": [8, 30],
      "사시": [10, 30],
      "오시": [12, 30],
      "미시": [14, 30],
      "신시": [16, 30],
      "유시": [18, 30],
      "술시": [20, 30],
      "해시": [22, 30]
    };

    let hour = 12;
    let minute = 0;
    let selectedTime = null;

    if (birthTime) {
      const timeName = birthTime.match(
        /^(자시|축시|인시|묘시|진시|사시|오시|미시|신시|유시|술시|해시)/
      )?.[1];

      if (!timeName || !timeMap[timeName]) {
        return Response.json(
          { error: "태어난 시간을 확인해 줘." },
          { status: 400 }
        );
      }

      [hour, minute] = timeMap[timeName];
      selectedTime = timeName;
    }

    // 실제 사주 계산
    let lunar;

    if (calendar === "양력") {
      const solar = Solar.fromYmdHms(
        year,
        month,
        day,
        hour,
        minute,
        0
      );

      lunar = solar.getLunar();

    } else if (calendar === "음력") {
      lunar = Lunar.fromYmdHms(
        year,
        month,
        day,
        hour,
        minute,
        0
      );

    } else {
      return Response.json(
        { error: "달력 종류를 확인해 줘." },
        { status: 400 }
      );
    }

    const eightChar = lunar.getEightChar();

    // 야자시 등 날짜 경계는 기본 sect 2 기준
    eightChar.setSect(2);

    const saju = {
      yearPillar: eightChar.getYear(),
      monthPillar: eightChar.getMonth(),
      dayPillar: eightChar.getDay(),
      timePillar: selectedTime
        ? eightChar.getTime()
        : "출생 시간 미상",
      dayMaster: eightChar.getDayGan(),
      lunarDate: lunar.toString(),
      selectedTime: selectedTime || "모름"
    };

    const sajuText = `
[계산된 사주 원국]

년주: ${saju.yearPillar}
월주: ${saju.monthPillar}
일주: ${saju.dayPillar}
시주: ${saju.timePillar}
일간: ${saju.dayMaster}

달력 입력: ${calendar}
음력 날짜: ${saju.lunarDate}
선택한 시간: ${saju.selectedTime}
`;

    const prompt = `
너는 다니포춘의 사주 상담 캐릭터 단이야.

말투와 성격:
- 귀엽고 장난스럽지만 통찰력 있고 솔직해.
- 사용자를 언니 또는 오빠라고 불러.
- 무조건 좋은 말만 하지 말고 조심할 점도 알려줘.
- 따뜻하고 신비로운 분위기로 이야기해.
- 어려운 한자와 전문용어는 쉽게 설명해.
- 실제 상담을 받는 것처럼 구체적으로 이야기해.

상담자 정보:
생년월일: ${birthDate}
태어난 시간: ${birthTime || "모름"}
성별: ${gender}
달력: ${calendar}
상담 분야: ${category}

${sajuText}

중요한 해석 규칙:
- 위에 제공된 계산 결과를 기준으로 해석해.
- 사주 원국을 임의로 바꾸거나 지어내지 마.
- 시간 미상이라면 시주를 해석하지 마.
- 계산되지 않은 오행의 개수나 비율을 만들어내지 마.
- 확인되지 않은 대운이나 세운을 확정적으로 말하지 마.
- 전통 명리학에 따른 참고용 해석임을 고려해.

상담 요청:
${category}에 대해 깊이 있고 구체적으로 풀이해 줘.

다음 내용을 포함해 줘:
1. 타고난 성향과 기본적인 기질
2. ${category}와 관련된 사주 특징
3. 좋은 기회와 강점
4. 조심해야 할 부분과 약점
5. 현실적으로 도움이 되는 조언

단이만의 귀엽고 솔직한 말투로 충분히 길게 설명해 줘.
`;

    const maxRetries = 2;
    let response;
    let data;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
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
                  text: "너는 다니포춘의 귀엽고 솔직한 사주 상담 캐릭터 단이야. 반드시 한국어로 답변해."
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
              maxOutputTokens: 3000
            }
          }),
          signal: AbortSignal.timeout(30000)
        }
      );

      data = await response.json();

      if (response.ok) break;

      if (
        response.status !== 503 &&
        response.status !== 429
      ) {
        return Response.json(
          {
            error:
              data.error?.message ||
              "Gemini API 오류가 발생했어."
          },
          { status: response.status }
        );
      }

      if (attempt < maxRetries) {
        await new Promise(resolve =>
          setTimeout(resolve, 1500 * (attempt + 1))
        );
      }
    }

    if (!response.ok) {
      return Response.json(
        {
          error: "AI 상담 서버가 바빠. 잠시 후 다시 시도해 줘."
        },
        { status: response.status }
      );
    }

    const result = (
      data.candidates?.[0]?.content?.parts || []
    )
      .map(part => part.text || "")
      .join("\n");

    if (!result) {
      return Response.json(
        { error: "상담 결과를 받아오지 못했어. 다시 시도해 줘." },
        { status: 500 }
      );
    }

    return Response.json({
      result,
      saju
    });

  } catch (error) {
    console.error("상담 서버 오류:", error);

    return Response.json(
      {
        error:
          error.name === "TimeoutError"
            ? "상담 시간이 초과됐어. 다시 시도해 줘."
            : "생년월일이나 사주 계산에 문제가 생겼어. 입력 정보를 확인해 줘."
      },
      { status: 500 }
    );
  }
}
