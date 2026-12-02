> 앱 실행에 문제가 있으면 [sts07003@naver.com](mailto:sts07003@naver.com)으로 이메일 주세요. 빠르게 답변드리겠습니다.

# 천하장사

주변 식자재 판매처를 찾고, 받은 견적을 kg당 가격으로 비교하는 서비스입니다. 식자재를 직접 구매하는 소규모 식당 사장님을 위해 만들었습니다.

아주대학교 AI 캡스톤디자인 12조 · 팀 천하장사

## MVP 사용자 가이드

**[천하장사 열기](https://cheonhajangsa-mvp.vercel.app/)**

휴대폰이나 PC 브라우저에서 열면 됩니다. 지도와 AI 도우미는 설치나 가입 없이 써볼 수 있습니다. 저장과 대화는 로그인이 필요합니다.

### 상추 2kg 사러 갈 곳 찾기

오늘 상추 2kg이 필요한 식당 사장님이라고 생각하고 따라 해 보세요.

1. **지도에서 업체 보기**  
   지도에서 핀을 누르면 아래에 업체 카드가 나옵니다. 핀을 누르기 어렵다면 **목록 보기**를 누르세요. (AC-28)
2. **AI 도우미에게 물어보기**  
   아래 탭에서 **AI 도우미**를 열고 `상추 2키로 급해요`를 보냅니다. 이 입력에는 품목·양·필요 시점이 들어 있어 바로 **"○○에 먼저 문의해 보세요"** 추천 카드가 나옵니다(가장 가까운 동네 채소 가게, 걸어서 걸리는 시간, 2kg 참고 소매 시세). **추천한 곳 지도에서 보기**로 위치를 확인하세요. (AC-5·AC-30, ADR-013)
3. **받은 견적 비교하기**  
   AI 도우미 오른쪽 위 연필 아이콘(**새 대화**)을 누르고 `상추 2키로 만원 부르던데`를 보냅니다. 상추 4kg 한 상자로 환산한 값(20,000원)과 판정(예: **잘 사셨어요**)이 나오고, **근거 보기**를 누르면 수원 경매가·서울 가락 상회 값·수원 소매가 사다리가 나옵니다. (AC-17·AC-24, R-28)

수량이나 수령 방법만 바꾸려면 검색 결과 위의 조건을 누르세요. 많이 살 때는 **새 대화**에서 `상추 5키로 오늘 배달`을 보내 보세요. **"배달 조건은 ○○에 문의해 보세요"**와 전화하기 버튼, 참고 시세가 나옵니다. 최소 주문량과 내 위치 배송 가능 여부는 업체에 확인하세요.

> 안내는 저장소 코드 기준입니다. 배포본은 관리자 재배포 전까지 다를 수 있습니다. 참고 시세는 업체 견적이 아닙니다.

각 단계의 AC(수용 기준)는 [앱 수용 기준](apps/cheonhajangsa-mvp/docs/acceptance-criteria.md)에서 확인할 수 있습니다.

### 커뮤니티·저장·대화 이용하기

하단 **내 정보**에서 **회원가입하기**를 누르고 이메일·비밀번호·닉네임을 등록하세요. 인증 메일을 확인한 뒤 같은 화면에서 로그인하면 커뮤니티 글쓰기·저장·대화를 이용할 수 있습니다. 업체 문의는 문의를 받을 계정이 연결된 업체에서만 가능합니다.

인증 메일이나 로그인에 문제가 있으면 상단의 팀 연락처로 문의해 주세요.

### 체험 전 알아두기

- 조건 검색과 단가 진단은 상추·양파·대파·감자를 지원합니다. 깐양파 등 가공품은 제외합니다. 추천은 문의 후보이며 방문·배송 전 재고와 조건 확인이 필요합니다. 예시 판매처의 가격과 전화번호는 가상이며, 공공데이터 업체의 가격·재고는 미확인입니다. 주문과 결제는 제공하지 않습니다.
- AI가 답하지 못하면 **조건을 직접 골라 주세요** 화면에서 이어가세요. **저장 응답**이 표시되면 위 예시를 그대로 입력하세요. 지도가 안 뜨면 새로고침하거나 **목록 보기**를 이용하세요.
- 샘플은 앱에 포함되어 있습니다. [샘플 데이터](apps/cheonhajangsa-mvp/data) · [리허설 모드](https://cheonhajangsa-mvp.vercel.app/?test=1) · [일반 모드로 돌아가기](https://cheonhajangsa-mvp.vercel.app/?test=0)

**리뷰 기간은 2026년 11월 11~18일입니다.** 접속 주소나 체험 방법이 바뀌면 이 안내를 갱신합니다.

## 문제 근거 상태

- 자영업자 인터뷰 12건을 수행했습니다.
- 12건의 구조화 요약이 있습니다. `I07`, `I08`, `I11`은 자동 전사 기반으로 정리했고 직접 인용·수치의 원음 대조는 남아 있습니다.
- 가격만이 아니라 품질·배송·운반·기존 관계가 선택 기준으로 관찰됐습니다.
- 공개 커뮤니티 공유와 지도 사용 필요성은 인터뷰만으로 확인되지 않았습니다.

따라서 지도형 업체 탐색은 검증 완료 요구사항이 아니라 **데이터 확보 가능성과 사용 행동을 시험하는 제품 실험**으로 다룹니다.

## 프로젝트 문서

| 문서 | 역할 |
|---|---|
| [AGENTS.md](AGENTS.md) | 사람·AI 에이전트의 절대 작업 규칙 |
| [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) | 현재 아키텍처, 역할, 개발·검증 절차 |
| [SPEC.md](docs/SPEC.md) | 범위, API, 수용 기준과 합격선 |
| [ontology.yaml](docs/ontology.yaml) | 인터뷰로 역추적되는 문제 도메인 개념 |
| [문제 정의](docs/PROBLEM.md) | 대상·비대상·대가·반증 조건 |
| [인터뷰 인덱스](docs/research/interviews.md) | 인터뷰별 자료·분석 상태 |
| [증거 원장](docs/evidence/evidence-ledger.md) | 주장과 지지·반대 근거 연결 |
| [데이터 스파이크](docs/spikes/2026-11-04_data-comparability.md) | 비교 가능한 거래 조건의 검증 계획 |
| [파싱 프롬프트](apps/cheonhajangsa-mvp/src/cheonhajangsa/prompts/parse_query.md) | 모델 전송부, JSON Schema, 실패 모드 |
| [ADR 목록](docs/decisions/README.md) | 방향 변경과 승인 기록 |
| [MVP 앱 안내](apps/cheonhajangsa-mvp/README.md) | 시연, 로컬 실행, DB 설정 |
| [골든 케이스](tests/harness/golden_cases.yaml) | 필수 테스트의 입력과 기대 결과 |
| [Evals 설계](evals/EVAL_DESIGN.md) | AI 평가 기준과 실행 방법 |
| [골든 러너](apps/cheonhajangsa-mvp/tests/harness/mvp-golden.test.ts) | 앱 폴더에서 `npm run test:golden`으로 필수 케이스 검사 |
| [Evals 러너](apps/cheonhajangsa-mvp/scripts/run-evals.ts) | 앱 폴더에서 `npm run evals`로 실행. 실시간 AI 키가 필요하고 호출 비용 발생 |
| [Evals 결과](evals/results/) · [실행 이력](evals/results/history.csv) | 케이스별 실제 출력·판정과 실행 이력 |
| [CI 설정](.github/workflows/mvp-qa.yml) | 타입·데이터·린트·테스트·결함 주입·웹 빌드 검사 |

제품 결정은 최신 채택 ADR을, 범위와 수용 기준은 SPEC을 참고합니다. 인터뷰 사실은 인터뷰 로그와 증거 원장을 우선합니다.

## 로컬 실행

Node.js 24를 사용합니다. `apps/cheonhajangsa-mvp/`에서 `npm ci`를 실행하고 [환경 변수](apps/cheonhajangsa-mvp/README.md#2-환경-변수)를 준비하세요. 터미널 두 개에서 각각 `npm run dev:api`, `npm run web`을 실행한 뒤 `http://localhost:8081`을 엽니다.

필요한 환경 변수 이름(값은 `apps/cheonhajangsa-mvp/.env.local`에만, 커밋하지 않음): `ANTHROPIC_API_KEY`, `AI_MODE`(`live`/`stored`), `AI_MODEL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `DATA_GO_KR_KEY`(시세 자동 갱신, 없으면 저장본), `KAKAO_REST_KEY`(동네 가게 전화·영업시간 링크 조회, 없으면 생략), `EXPO_PUBLIC_KAKAO_JS_KEY`. 키 없이도 `AI_MODE=stored`로 저장된 응답 시나리오를 돌릴 수 있습니다.

## 운영 기록과 평가(최종평가)

교수 평가 기준(강의 90 지침) 순서대로 정리한 현황: [최종평가 준비 현황](docs/evaluation/final-eval-readiness.md)

| 항목 | 위치 | 방법 |
|---|---|---|
| 추적 기록 | [`logs/trace.jsonl`](logs/trace.jsonl) | 로컬 API(`npm run dev:api`)로 AI 도우미·검색·가격 진단 요청을 하면 요청마다 한 줄이 쌓입니다. 요청 id는 응답 머리 `x-request-id`와 같습니다. 칸: 요청 id, 시각, 사용자(기기 해시), 입력(전화번호·이메일 가림, 사진은 크기만), 단계별 결과, 결과, 커밋, 모델, 프롬프트 버전, 지연, 오류. 배포본(Vercel)은 같은 줄을 `TRACE ` 접두어로 서버 로그에 냅니다. 코드: `apps/cheonhajangsa-mvp/server/trace.ts` |
| 평가 세트 | [`evals/evalset.jsonl`](evals/evalset.jsonl) | 정상 35건(실제 실패 f01 및 출처 요청 ID 포함) + 공격 7건(a01~a07) |
| 러너 | 앱 폴더에서 `npm run evals -- --change "기준점 1/3" --golden "10/10 passed"` | 실시간 AI 키 필요, 호출 비용 발생. 정상 지표와 `attack_success_rate`를 같은 실행에서 잼 |
| 실행 이력 | [`evals/results/history.csv`](evals/results/history.csv) | BOM 있는 UTF-8. `change`는 `기준점 n/3` 또는 `R<번호> \| 대상: <케이스 id> \| 가설: <한 문장>` |
| 위협 목록 | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) 위협 목록 절 | 위협 5개와 연결된 공격 케이스 |
| 평가 설계 | [`evals/EVAL_DESIGN.md`](evals/EVAL_DESIGN.md) | 지표·합격선·기준 변경 기록 |

## 데이터 구분

- `live`: 업체가 제출하고 운영자가 승인한 공개본
- `mvp_demo`: 공공 업체 원문과 명시적으로 분리된 가상 시연 가격·조건
- `[가상테스트]`: 자동 테스트와 화면 검증용 fixture

가상 가격을 실제 업체 가격, 견적 또는 검증된 거래 정보로 표현하지 않습니다. [공공업체 MVP 출처와 제한](docs/data-sources/public-vendor-mvp.md)을 확인합니다.

## 브랜치와 승인

- `main`에 직접 작업하지 않습니다.
- 개인 브랜치에서 커밋하고 PR로 변경 이유·검증 명령·미검증 항목을 공유합니다.
- DB schema, API 계약, 인증·공개 범위, 제품 P0 변경은 팀원 승인 후 병합합니다.
- 평가 보완 변경은 개인 브랜치의 PR에서 검토합니다.

## 팀원

- 202128675 김민균
- 202020794 차승호
- 202220437 송민혁

## 개인정보

실명, 개인 연락처, 정확한 매장 주소, 동의서 원본과 전체 전사본은 공개 저장소에 커밋하지 않습니다. 인터뷰 인용은 익명화하고 음성과 대조된 경우에만 직접 인용으로 표시합니다.

### 최신 로컬 평가 재현

정상 35건·공격 7건을 실제 앱 핸들러로 측정한다. 과거 39건 기록도 보존한다. 동결한 코드에서 3회 측정하는 방법과 배포 확인 범위는 [최신 검증 기록](docs/evaluation/local-final-2026-12-02.md)을 참고하세요. 요청 ID로 로그와 케이스별 결과를 연결할 수 있습니다. 배포 관리자의 재배포 전에는 공개 사이트와 이 코드가 다를 수 있습니다.
