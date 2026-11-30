/* 빈칸 양자택일 (어법) — 36번 · 2026년 9월 고3 모의고사 영어 */
QUIZ_DATA.items.push(
{
  id: "g36", cat: "grammar", no: "36", num: 36,
  title: "보상이 보내는 신호",
  type: "어법 양자택일",
  instruction: "다음 글의 빈칸 (1)~(6)에서 어법상 알맞은 것을 고르시오. (지문은 원문의 올바른 순서로 제시했습니다.)",
  paragraphs: [
    "Our choices and actions send messages to others about our values. Consider a manager who {{1}} to her employees in a call center that “customer care is the most important thing for our company.” That’s a signal to others regarding values. Now, imagine that the manager sets the incentives {{2}} that employees are paid by the number of calls they {{3}}. This incentive sends a very different signal about what the manager is looking for: it’s about being fast, {{4}} comes at the expense of quality of care.",
    "Such mixed signals leave the employees confused about the manager’s values and expectations. This mixed signals problem is channeled into a simple question: what should be rewarded? In many cases, performance is multidimensional, but compensation is only given to one aspect of performance, typically the one {{5}} is easiest to measure. Simple “one-aspect” compensation sends a clear message to the workers: concentrate on {{6}} we’re paying you for and ignore everything else."
  ],
  blanks: [
    { n: 1, opts: ["communicates", "communicate"], answer: 0, why: "관계대명사 who의 선행사가 단수 명사 a manager이므로 단수 동사 communicates가 맞습니다. 「a manager who communicates to her employees ~」." },
    { n: 2, opts: ["such", "so"], answer: 0, why: "「such that ~(~하도록, ~라는 식으로)」 구문입니다. 방식·정도를 나타내는 such가 필요하며, so는 형용사·부사와 함께 쓰여야 합니다. 「sets the incentives such that employees are paid by ~」." },
    { n: 3, opts: ["answer", "answered"], answer: 0, why: "관계대명사 that의 선행사가 복수 명사 calls이고 관계절의 동사가 필요하므로 동사원형 answer가 맞습니다. 「the number of calls they answer(직원들이 응답하는 전화 수)」." },
    { n: 4, opts: ["which", "what"], answer: 0, why: "앞 절(it’s about being fast) 전체를 선행사로 받는 계속적 용법의 관계대명사 which가 맞습니다. 「which comes at the expense of quality of care(그런데 그것은 돌봄의 질을 희생시키는 방식이다)」." },
    { n: 5, opts: ["that", "what"], answer: 0, why: "앞에 선행사 the one이 있으므로 관계대명사 that이 맞습니다. what은 선행사를 포함해 명사 뒤에 이어 쓸 수 없습니다. 「the one that is easiest to measure(측정하기 가장 쉬운 한 측면)」." },
    { n: 6, opts: ["what", "that"], answer: 0, why: "전치사 on 뒤에서 선행사를 포함한 관계대명사 what이 목적어 역할을 합니다. 「concentrate on what we’re paying you for(우리가 당신에게 돈을 주는 대가가 무엇인지에 집중하라)」. that은 선행사가 있어야 하므로 이 자리에 올 수 없습니다." }
  ],
  summary: "관리자의 말과 보상 방식이 서로 다른 신호를 보내면 직원들은 무엇이 보상받는 일인지 혼란스러워하며, 측정하기 쉬운 한 측면만 보상하면 다른 모든 것은 무시하라는 메시지가 된다."
}
);
