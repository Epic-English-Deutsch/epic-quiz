# EPIC QUIZ · 2026년 10월 고2 영어 변형문제

2026학년도 10월 고2 전국연합학력평가(2026.10.20 시행, 경기도교육청 주관) 영어 영역 **29~42번** 지문으로 만든
어법·독해 변형문제 웹 앱입니다. 빌드 도구 없이 정적 파일만으로 동작하므로 GitHub Pages에서 바로 실행됩니다.

- 지문 출처: EBSi 공식 문제지·정답 및 해설 (2026학년도 10월 고2 전국연합학력평가 영어 영역)
- 문항: **4개 유형** · 지문 13편(41·42번은 공통 지문) 기준 — 어법 78빈칸 · 객관식 14문항 · 빈칸 14문항 · **문장배열 103문장**
- 2026-11-30: 세 사이트의 모든 변형문제를 새로 출제하고 4번째 유형 **문장배열**을 추가했습니다.

## 2026학년도 수능 영어 (홀수형) 29~36번 · `csat-2026/`

같은 앱 구조로 만든 별도 사이트입니다. 루트 주소는 그대로 10모 사이트이고, 수능판은 아래 주소로 열립니다.

- 미리보기: https://raw.githack.com/Epic-English-Deutsch/epic-quiz/main/csat-2026/index.html
- GitHub Pages: https://epic-english-deutsch.github.io/epic-quiz/csat-2026/ (Settings → Pages 활성화 후)
- 지문 출처: 2026학년도 대학수학능력시험 영어 영역 홀수형 문제지(한국교육과정평가원)
- 문항: 어법 양자택일 8세트·48빈칸 / 객관식 변형 8문항 / 빈칸 객관식 8문항 / **문장배열 58문장** (2026-11-30 시험범위 29~36번에 맞춰 37~42번 제외) (10모 기록과 분리), Supabase 행은 category `2026수능(홀수형) · <유형>` + answers `_exam` 태그

## 2026년 9월 고3 모의고사 영어 29~36번 · `g3-2026-09/`

같은 앱 구조로 만든 세 번째 사이트입니다. 루트·수능판은 그대로이고, 9모판은 아래 주소로 열립니다.

- 미리보기: https://raw.githack.com/Epic-English-Deutsch/epic-quiz/main/g3-2026-09/index.html
- GitHub Pages: https://epic-english-deutsch.github.io/epic-quiz/g3-2026-09/ (Settings → Pages 활성화 후)
- 지문 출처: 2026년 9월 고3 모의고사(2027학년도 9월 모의평가) 영어 영역 문제지(한국교육과정평가원)
- 문항: 어법 양자택일 8세트·48빈칸 / 객관식 변형 8문항 / 빈칸 객관식 8문항 / **문장배열 63문장** (2026-11-30 시험범위 29~36번에 맞춰 37~42번 제외)
- 기록 키: `epic_quiz_g3_202609_*` (10모·수능판 기록과 분리), Supabase 행은 category `2026 9모 고3 · <유형>` + answers `_exam` 태그 `2026_g3_09`

## 충북외고 1학년 2학기말 · `cbflhs-1-2f/`

같은 앱 구조로 만든 네 번째 사이트입니다. 충북외고 1학년 2학기말 영어 시험범위 전체를 다룹니다.

- 미리보기: https://raw.githack.com/Epic-English-Deutsch/epic-quiz/main/cbflhs-1-2f/index.html
- GitHub Pages: https://epic-english-deutsch.github.io/epic-quiz/cbflhs-1-2f/ (Settings → Pages 활성화 후)
- 시험범위: 교과서 **공통영어2 YBM(박준언) Lesson 4** 89~93쪽(Science for All) · 95쪽(Seokbinggo) · 96쪽(Helping Hands) — 94쪽과 Lesson 3은 제외 / **2026학년도 10월 고1 전국연합학력평가** 18~24, 26, 29~42번 — 25·27·28번과 43~45번 제외
- 문항: 빈칸 양자택일 24세트·144빈칸 / 객관식 변형 25문항 / 빈칸 객관식 24문항 / **문장배열 224문장** (총 97문항) + **고급어휘 플래시게임 436개** + **고급어휘 시험 2종(교과서 4과 20문항 · 10월 모의고사 30문항)**
- **모든 지문은 핵심 어휘를 고급·학술 어휘로 교체한 변형 지문**입니다(예: essential → indispensable, invented → devised, cheap → inexpensive). 각 문항 해설에 `원문 → 변형` 어휘를 밝혀 두었습니다.
- **고급 어휘 학습(2026-12-01 추가)**: 24개 지문에서 교체한 고급·학술 어휘 **436개**를 `원문 어휘 · 한국어 뜻 · 출제 지문 · 지문 속 예문`과 함께 정리했습니다.
  - **고급어휘 플래시게임**: 카드를 누르면 앞면(어휘·품사·출제 지문·예문) ↔ 뒷면(뜻·`원문: …`)으로 뒤집힙니다. `알고 있음` / `다시 볼 단어` 표시, **모르는 단어만 모아보기**, **카드 섞기**, 지문 범위 필터(전체 / 교과서 4과 / 모의 18~26 / 모의 29~42), 진행률 표시. 표시는 기기에 저장됩니다.
  - **고급어휘 시험 2종(2026-12-01 분리)**: 5지선다. **교과서 4과 20문항**(T1 8 · T2 6 · T3 6 = 지문별 고른 배분, 어휘→뜻 7 / 뜻·원문→어휘 7 / 문맥 빈칸 6)과 **10월 모의고사 30문항**(21개 지문 모두 1문항 이상, 어휘→뜻 10 / 뜻·원문→어휘 10 / 문맥 빈칸 10). 표제어 중복 없음, 정답 위치 5지선다에 고르게 분포. 기존 유형과 같은 이름·학생 코드 확인, 타이머, **시험별로 따로 저장되는** 자동 임시저장·이어 풀기, 채점·오답 해설, **틀린 문제만 다시 풀기**를 그대로 씁니다. 결과는 Supabase에 category `충북외고1 2학기기말 · 고급어휘 시험 (교과서 4과)` / `… (10월 모의고사)`로 저장되고(`_exam`·`_site` 유지), 관리자 학생 기록 탭의 `고급어휘 시험` · `교과서 4과` · `10월 모의` 필터와 PDF·인쇄 범위에서 각각 확인·출력할 수 있습니다.
- 기록 키: `epic_quiz_cbflhs_1_2f_*` (다른 사이트 기록과 분리), Supabase 행은 category `충북외고1 2학기기말 · <유형>` + answers `_exam` 태그 `2026_cbflhs_g1_2f`, `_site` `cbflhs-1-2f`

## 구성

| 유형 | 내용 | 문항 수 |
| --- | --- | --- |
| 빈칸 양자택일 (어법) | 지문 속 어법 포인트를 `[A / B]` 두 선택지로 만들고 알맞은 형태 선택 | 24세트 · 144빈칸 |
| 객관식 변형 | 주제·제목·요지·내용일치·어휘 5지선다 | 25문항 |
| 빈칸 객관식 | 핵심 문장을 빈칸으로 만들고 5지선다 | 24문항 |
| 문장배열 | 지문의 **모든 문장**을 의미 단위 조각(2~10개)으로 나누어, 조각을 순서대로 눌러 문장 완성 (다시 누르면 취소, 초기화 가능) | 224문장 (지문 24편의 모든 문장) |
| 고급어휘 시험 (교과서 4과) | 교과서 4과 3개 지문 어휘 126개에서 지문별 고르게 출제 · 5지선다 | 20문항 |
| 고급어휘 시험 (10월 모의고사) | 10월 모의 21개 지문 어휘 310개에서 모든 지문 1문항 이상 출제 · 5지선다 | 30문항 |

## 학생 사용법

1. 이름을 입력하고 유형을 고른 뒤 **문제 풀기 시작**.
2. 지문을 읽으며 빈칸/보기를 선택하고, 문장배열은 조각을 순서대로 눌러 문장을 완성 → **채점하기**.
3. 결과 화면에서 정답률, 문항별 해설, **틀린 문제만 다시 풀기**를 이용합니다.
4. (cbflhs-1-2f) **고급어휘 플래시게임**은 이름·코드 없이 바로 시작됩니다. 카드를 눌러 뜻을 확인하고
   `다시 볼 단어`로 모아 두었다가 `모르는 단어만`으로 반복하세요. 준비가 되면 **고급어휘 시험 (교과서 4과)** 또는 **고급어휘 시험 (10월 모의고사)**으로 확인합니다. 두 시험의 답안은 따로 임시저장되어 서로 덮어쓰지 않습니다.

## PDF · 인쇄

상단 **PDF·인쇄** 버튼 → 범위(전체/유형) 선택 →
**학생용 문제지(정답 숨김)** 또는 **해설지 포함(정답·해설)**.
브라우저 인쇄 창에서 ‘PDF로 저장’을 고르면 PDF 파일이 만들어집니다.

## 관리자 대시보드

상단 **관리자** → 비밀번호 입력.

- 학생별 기록: 이름 · 응시 시각 · 유형 · 점수 · **정답률(%)** · 오답 문항의 ‘내 답 vs 정답’ (문장배열은 학생이 만든 문장과 바른 문장을 함께 표시)
- **문항별 정답률**: 어떤 문항을 많이 틀렸는지 낮은 순/높은 순/번호 순으로 확인
- CSV 내려받기, 기록 삭제, Supabase 동기화 설정

> 비밀번호는 정적 사이트의 화면 잠금일 뿐, 소스를 보면 확인할 수 있습니다.
> 성적 데이터는 기본적으로 **응시한 기기의 localStorage**에 저장됩니다.

## 학생 명단 · 허용/차단 (세 사이트 공통)

관리자 → **학생 명단** 탭에서 학생의 **이름 + 코드**를 등록합니다. 등록된 학생만 문제를 시작할 수 있고,
세 사이트(10모 · 수능 · 9모)가 Supabase `public.allowed_students` 표 하나를 함께 씁니다.

- 학생 화면: **학생 이름**과 **학생 코드**를 넣고 유형을 고른 뒤 시작. 명단에 없거나 차단된 학생은
  “허용되지 않았거나 차단된 학생입니다. 원장님께 이름과 코드를 확인해 주세요.”라는 안내와 함께 막힙니다.
- 저장된 답안(새로고침 복원)도 같은 확인을 거칩니다. 차단된 학생은 복원되지 않습니다.
- `차단`은 삭제 대신 `active = false`로 두는 방식이라, 나중에 `허용`을 누르면 바로 되돌릴 수 있습니다.
- 관리자 버튼(0609)은 학생 확인 없이 항상 열립니다.
- 명단 표를 아직 만들지 않았거나 통신이 안 되면 학생을 막지 않고 그대로 진행합니다(사이트가 잠기지 않도록).

처음 한 번 Supabase SQL Editor에서 아래 SQL을 실행하세요.

```sql
create table if not exists public.allowed_students (
  id bigint generated always as identity primary key,
  name text not null,
  code text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create unique index if not exists allowed_students_name_code_uidx
  on public.allowed_students (lower(btrim(name)), btrim(code));
grant usage on schema public to anon;
grant select, insert, update, delete on public.allowed_students to anon;
grant usage, select on all sequences in schema public to anon;
alter table public.allowed_students disable row level security;
```

## Supabase 동기화 (선택)

관리자 → 설정에서 URL·anon key를 넣으면 제출할 때마다 `quiz_results` 테이블로 전송되어
여러 기기에서 같은 기록을 볼 수 있습니다.

- 기본 URL: `https://vxvhushnspkxalabzzjv.supabase.co`
- 테이블: `quiz_results` (`student_name`, `category`, `score`, `total`, `accuracy`, `wrong_items` jsonb, `answers` jsonb)
- anon key가 비어 있으면 localStorage만 사용합니다.
- 읽기/쓰기 정책 예시:

```sql
alter table quiz_results enable row level security;
create policy "quiz insert" on quiz_results for insert to anon with check (true);
create policy "quiz select" on quiz_results for select to anon using (true);
```

## 파일 구조

```
index.html          화면 뼈대
styles.css          디자인 · 모바일 · 인쇄(@media print) 스타일
app.js              화면 전환, 채점, 기록 저장, 관리자, 인쇄
data/core.js        시험 정보와 유형 정의(4개 유형)
data/grammar.js     어법 양자택일 (지문당 6빈칸)
data/multiple.js    객관식 변형 (지문당 1문항)
data/cloze.js       빈칸 객관식 (지문당 1문항)
data/scramble.js    문장배열 (지문의 모든 문장)
data/vocab.js       고급·학술 어휘 사전 436개 (원문 어휘 · 뜻 · 출제 지문 · 예문)
data/vocab_exam.js  고급어휘 시험 2종(교과서 4과 20문항 + 10월 모의고사 30문항)
csat-2026/          같은 구조의 2026 수능 영어 (홀수형) 29~36번 사이트
g3-2026-09/         같은 구조의 2026년 9월 고3 모의고사 영어 29~36번 사이트
cbflhs-1-2f/        충북외고 1학년 2학기말 (교과서 4과 + 10월 고1 모의 18~24, 26, 29~42번 · 어휘 변형 지문)
```

## 문항 수정 방법

`data/*.js`의 항목을 직접 고치면 됩니다.

- 어법: `paragraphs` 안의 `{{1}}` 위치에 `blanks`의 1번 선택지가 들어갑니다. `answer`는 정답 인덱스(0부터).
- 빈칸 객관식: `{{B}}`가 빈칸 자리, `options`와 `answer`로 채점합니다.
- 객관식: `options` 5개, `answer` 인덱스.
- 문장배열: `sentences[].chunks`가 정답 순서의 조각이고 `sent`가 완성 문장입니다. 화면 표시 순서는 앱이 문장 id로 자동으로 섞습니다.
- 고급어휘 사전: `data/vocab.js`의 `words`(word·pos·meaning·original·passage·group·example)를 고치면 플래시카드에 바로 반영됩니다. 시험 문항은 `data/vocab_exam.js`(`vtype` = `meaning`/`word`/`context`, `options`·`answer`·`why`).
- 보기 순서는 문항 id를 기준으로 자동 섞이므로, `options` 배열 순서를 바꿔도 정답 인덱스만 맞으면 됩니다.
  (어휘·순서·무관문장·요약처럼 보기 순서 자체가 의미를 갖는 문항은 `fixed: true`로 섞지 않습니다.)
