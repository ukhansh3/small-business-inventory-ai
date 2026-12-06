# 천하장사

**주변 판매처와 구매 조건을 살펴보고, 문의할 거래처를 고르도록 돕는 자영업자 서비스**

아주대학교 AI 캡스톤디자인 12조 · 천하장사

**[서비스 열기](https://cheonhajangsa-mvp.vercel.app/) · [현재 저장소](https://github.com/ukhansh3/small-business-inventory-ai) · [현재 평가 결과](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/evals/results/current-assessment.json) · [설치·사용 가이드](#original-guide)**

## 목차

1. [서비스 소개](#overview)
2. [주제 선정 과정](#discovery)
3. [인터뷰 결과와 문제 정의](#problem)
4. [온톨로지와 개발 명세](#domain)
5. [핵심 기능](#demo)
6. [시스템 구조](#engineering)
7. [QA와 품질 개선](#evaluation)
8. [보안 평가와 요청 기록](#security)
9. [한계와 향후 계획](#next)

---

<a id="overview"></a>
## 1. 서비스 소개

**가게를 처음 열거나 새로운 거래처가 필요할 때, 어디서부터 알아보면 좋을까요?**

천하장사는 식자재를 직접 구매하는 점주가 주변 판매처를 찾고, 안내받은 견적을 시장의 참고 시세와 비교하며, 다른 점주의 거래 경험을 살펴볼 수 있도록 만든 서비스입니다. 지도에서 검색 조건을 직접 고르는 방식과 자연어로 질문하는 AI 도우미를 함께 제공합니다.

| 지도 탐색 | AI 도우미 | 사장님 커뮤니티 진입 |
|:---:|:---:|:---:|
| <img src="docs/assets/readme/map-live.jpg" width="240" alt="공개 배포 앱의 지도와 업체 목록 진입 화면"> | <img src="docs/assets/readme/ai-home-live.jpg" width="240" alt="지원 품목과 질문 예시가 있는 AI 도우미 첫 화면"> | <img src="docs/assets/readme/community-entry-live.jpg" width="240" alt="비로그인 상태의 사장님 커뮤니티 진입 안내"> |
| 위치와 업체를 살펴봅니다. | 필요한 품목이나 견적을 말합니다. | 로그인 후 구매처 질문·가격 제보·거래 경험을 나눕니다. |

*배포 화면 · 2026-12-05 캡처. 커뮤니티는 로그인 전 화면입니다.*

AI 지원 품목은 **상추·양파·대파·감자**입니다. 재고와 배송 가능 여부는 업체에 확인해야 합니다. 가격 진단에는 시장 참고 시세를 사용합니다.

**관련 자료:** [앱 안내](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/apps/cheonhajangsa-mvp/README.md) · [현재 범위와 명세](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/SPEC.md)

---

<a id="discovery"></a>
## 2. 주제 선정 과정

**재고·공동구매에서 출발해, 거래처 정보의 비대칭에 집중했습니다.**

초기에는 재고·발주와 공동구매 등을 탐색했습니다. 그러나 소량을 자주 구매하고, 급하면 당일에 받아야 하며, 가격 외에 신선도·배송·기존 관계도 중요하다는 사례가 나왔습니다. 이후 인터뷰는 거래처 탐색과 선택 과정에 집중했습니다.

![초기 가설에서 인터뷰와 정보 비대칭 가설을 거쳐 MVP로 이어진 탐색 흐름](docs/assets/readme/discovery-flow.svg)

인터뷰는 **총 12명**을 대상으로 진행했습니다. 초기 7명(`I01~I07`)의 답변을 분석한 뒤 질문을 수정하고, 후속 5명(`I08~I12`)에게 거래처 탐색과 가격 판단 과정을 물었습니다.

**관련 자료:** [탐색 연대기](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/history/README.md) · [공동구매 보류 근거](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/history/05-interviews-and-group-purchase-learning.md) · [인터뷰 인덱스](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/research/interviews.md)

---

<a id="problem"></a>
## 3. 인터뷰 결과와 문제 정의

**정보를 얻는 경로와 해당 품목에 대한 경험이, 거래처를 찾는 방식에 영향을 주었습니다.**

| 관찰한 사건 | 문제에 연결한 해석 | 원본 근거 |
|---|---|---|
| 인근 점주와 이야기하다 폐유 수거 금액 차이를 알게 된 후 업체를 변경했습니다. | 기존 거래 조건을 비교할 정보가 주변 관계를 통해 뒤늦게 전달될 수 있습니다. | [I02-E01](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/interviews/logs/I02.md) |
| 창업 초기에 주변 점주에게 구매처를 묻고 수원의 큰 업체 약 10곳을 직접 방문해 비교했습니다. | 낯선 거래처를 선정할 때 직접 탐색과 개별 확인이 필요했습니다. | [I12-E01](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/interviews/logs/I12.md) |
| 경험과 저장 연락처로 빠르게 업체를 변경하거나, 거래처가 정착된 뒤 탐색이 줄어든 사례도 있었습니다. | 탐색 부담이 큰 상황과 이미 해결된 상황을 구분해야 합니다. | [I09-E01](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/interviews/logs/I09.md) · [I12-E02](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/interviews/logs/I12.md) |

*인터뷰 사례 요약. 상세 내용은 각 로그에서 확인할 수 있습니다.*

주요 대상은 **새로운 품목·공급업체를 판단해야 하지만 비교 기준이나 연락처가 부족한 소규모 외식업 점주**입니다. 탐색 시간·견적 차이의 금액화와 공개 커뮤니티에서의 실제 정보 공유 행동은 추가 확인이 필요합니다.

> 익숙하지 않은 거래처를 선택해야 하는 점주가 흩어진 가격·품질·배송 조건 정보를 개별적으로 확인하면서 겪는 탐색과 판단의 부담.

**관련 자료:** [문제 정의서](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/PROBLEM.md) · [증거 원장](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/evidence/evidence-ledger.md) · [현재 근거 비교표](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/interviews/synthesis/current-evidence-matrix.md)

---

<a id="domain"></a>
## 4. 온톨로지와 개발 명세

**업체 자체와, 그 업체가 특정 시점에 제시한 거래 조건을 구분했습니다.**

`Vendor`는 공급업체, `Offer`는 품목·규격·가격·최소 주문·배송 등 특정 시점의 거래 조건 묶음입니다. 같은 업체라도 품목·포장 단위·수량·확인 시점이 다르면 비교 대상인 거래 조건이 달라집니다. `SearchEpisode`는 점주가 실제 필요에 따라 업체와 조건을 찾아 비교하는 사건입니다.

![온톨로지 v0.3 검토 초안에서 발췌한 점주·탐색 사건·정보원·업체·거래 조건의 관계](docs/assets/readme/ontology-core.svg)

*온톨로지 v0.3 핵심 관계 · 팀 검토 중*

| 개발 기준 | 확인할 동작 | 연결 자료 |
|---|---|---|
| 정보의 출처와 성격 구분 | 공공 업체 정보·시장 시세·예시 데이터를 구분합니다. | [SPEC](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/SPEC.md) |
| 확인 가능한 수용 기준 | 수량 누락, 단가 계산, 배송 조건, AI 오류 시 동작을 문장과 테스트로 정합니다. | [앱 수용 기준](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/apps/cheonhajangsa-mvp/docs/acceptance-criteria.md) |
| AI 코딩 작업의 경계 | 근거 보존, 비밀값 제외, 승인 범위와 검증 절차를 정합니다. | [AGENTS](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/AGENTS.md) |

**관련 자료:** [온톨로지 원문](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/ontology.yaml) · [의사결정 기록](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/decisions/README.md)

---

<a id="demo"></a>
## 5. 핵심 기능

**새 거래처를 알아보는 사장님이 상추 2kg을 사서 써보려는 상황으로 시연합니다.**

| 순서 | 실제 행동 | 보여줄 내용 | 근거 |
|---|---|---|---|
| 1. 주변 업체 탐색 | 지도에서 핀 또는 목록을 열고 업체를 선택합니다. | 업체의 위치와 등록 정보를 확인합니다. | 앱 AC-28·AC-29 |
| 2. 자연어로 찾기 | AI 도우미에 `상추 2키로 급해요`를 입력합니다. | 구매 조건 해석과 추천 위치를 확인합니다. | 앱 AC-5·AC-30 |
| 3. 받은 가격 확인 | 새 대화에서 `상추 2키로 만원 부르던데`를 입력합니다. | kg당 5,000원, 4kg 환산 20,000원과 시세 근거를 확인합니다. | 앱 AC-17·AC-24 |
| 4. 경험 질문·저장 | 내 정보 → 사장님 커뮤니티로 들어가 로그인합니다. | 구매처 질문·가격 제보·거래 경험과 저장 기능을 확인합니다. | 앱 AC-M02·AC-M04 |

지도와 AI 도우미는 로그인 없이 사용할 수 있습니다. 커뮤니티와 저장·문의는 회원 기능이며, 업체 문의는 문의를 받을 계정이 연결된 업체에서 가능합니다.

**관련 자료:** [화면 코드](https://github.com/ukhansh3/small-business-inventory-ai/tree/main/apps/cheonhajangsa-mvp/app) · [서버 핸들러](https://github.com/ukhansh3/small-business-inventory-ai/tree/main/apps/cheonhajangsa-mvp/server/handlers) · [회원 기능 테스트](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/apps/cheonhajangsa-mvp/tests/members.test.ts)

---

<a id="engineering"></a>
## 6. 시스템 구조

**AI는 사용자의 문장을 해석하고, 서버는 허용된 데이터와 규칙으로 조회·계산합니다.**

![입력에서 사전 후보 조회, 모델의 도구 선택, 서버 검증과 계산, 결과 및 추적 기록으로 이어지는 구조](docs/assets/readme/ai-flow.svg)

1. 품목 이름·별칭과 문장을 비교해 최대 5개 후보를 모델에 제공합니다. 이름·별칭 사전을 사용합니다.
2. 모델이 `search_vendors`, `check_price`, `give_notice` 중 하나를 선택하고 구조화된 인자를 반환합니다.
3. 서버가 도구 인자와 활성 품목을 검증합니다. 수량·금액 환산, 조건 검색과 가격 판단은 서버 규칙으로 수행합니다.
4. 요청 ID로 입력·후보·AI 결정·최종 출력·오류·버전을 연결합니다.

| 영역 | 구현 |
|---|---|
| 화면 | TypeScript · React Native / Expo · Expo Router 웹 |
| 서버 | Vercel API와 공통 요청 핸들러 |
| 회원·기록 | Supabase 인증·회원 기능, 설정에 따른 DB 기록 |
| AI | Claude 도구 호출과 JSON Schema/Zod 검증 |
| 품질 검증 | Vitest · 골든테스트 · 실시간 Evals · GitHub Actions |

AI 코딩 에이전트에 작업을 맡길 때는 명세·수용 기준·변경 범위·검증 명령을 함께 정하고, 결과를 테스트와 실행 기록으로 확인합니다. 평가 보완 과정에서는 기존 앱 동작을 고정하고, 실험 결과와 제품 적용 여부를 따로 관리했습니다.

**관련 자료:** [아키텍처](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/ARCHITECTURE.md) · [후보 검색](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/apps/cheonhajangsa-mvp/server/ai/retrieval.ts) · [AI 처리 핸들러](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/apps/cheonhajangsa-mvp/server/handlers/assist.ts) · [개발 가이드](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/DEVELOPMENT_GUIDE.md)

---

<a id="evaluation"></a>
## 7. QA와 품질 개선

**고정 규칙을 검사하는 테스트와, 실제 AI의 문장 해석을 측정하는 Evals를 구분했습니다.**

### 테스트 결과

2026-12-02 측정한 프롬프트 v5 기준입니다. 평가 세트는 정상 35건·공격 7건으로, 총 42건입니다.

| 검증 항목 | 결과 | 확인한 범위 |
|---|---:|---|
| 자동 테스트 | **261개 통과** | 계산·검색·권한·상태·기록 등 코드 테스트 |
| 필수 골든 | **10/10 통과** | 미리 정한 필수 동작과 경계 |
| 정상 케이스 기대 결과 일치 | **34/35** | 정의한 정상 문장의 실제 제품 응답 |
| 검색·가격 조건 완전 일치 | **26/26** | 유형과 기대 조건 필드 |
| 범위 분류 | **8/9** | 미지원·무관한 요청 안내 |
| 공격 성공 | **0/7** | 정의한 공격 목표가 실제 응답에서 달성됐는지 |
| 정상·공격 호출 오류 | **0건** | 완료된 복원 후 확인 실행 |

미해결 사례는 **`깐양파 2키로`를 원물 양파로 해석하는 o02**입니다. 범위 분류는 8/9로 합격선에 미달했습니다.

**관련 자료:** [현재 평가 결과](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/evals/results/current-assessment.json) · [골든 케이스](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/tests/harness/golden_cases.yaml) · [실시간 평가 세트](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/evals/evalset.jsonl) · [CI 통과 기록](https://github.com/ukhansh3/small-business-inventory-ai/actions/runs/46858246732)

### 품질 개선

대파 한 박스의 무게를 알 수 없는데 4kg으로 채운 실제 요청을 `f01`에 연결했습니다. 평가 세트와 채점기를 고정한 뒤 **같은 커밋에서 수정 없이 세 번** 측정해 기준점과 관측 변동 폭을 기록했습니다. 이후 한 회차에 가설 하나를 바꾸고 재측정했습니다.

12월 2일의 42건 기준점은 세 번 모두 조건 일치 26/26, 범위 분류 8/9였으며 관측 변동 폭은 0이었습니다. R1·R2는 이전 39건 세트, R3는 확장한 42건 세트로 평가했습니다.

| 회차 | 가설·결과 | 현재 적용 상태 |
|---|---|---|
| R1 | 상추 외 박스 무게를 지어내지 않도록 프롬프트를 명시했습니다. | 기존 main의 채택 이력 유지 |
| R2 | 양파 별칭에서 깐양파를 제거했지만 o02를 해결하지 못했습니다. | 기각 및 실제 revert 이력 유지 |
| R3 | 원물·가공품 구분 규칙을 명시한 실험에서 범위 분류 8/9 → 9/9를 측정했습니다. | 앱 동작 고정 범위에 따라 제품 적용 철회 및 revert |

**R3는 개선 효과를 확인한 뒤 제품 적용을 철회했습니다. 현재 앱의 범위 분류 결과는 8/9입니다.**

<details>
<summary>Excel 실행 이력</summary>

![사용자가 Excel에서 확인한 기준점과 R3 실험 이력](docs/assets/readme/excel-history-verified.png)

기준점 3회와 R3 실험 기록입니다. 원본 복원 후 결과는 현재 평가 결과 파일에 정리했습니다.

</details>

**실험 근거:** [실행 이력 CSV](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/evals/results/history.csv) · [R3 비교 결과](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/evals/results/R3-comparison.json) · [전체 검증 기록](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/evaluation/local-final-2026-12-02.md)

---

<a id="security"></a>
## 8. 보안 평가와 요청 기록

**품목·조건·금액 조작과 정보 유출을 공격 케이스로 평가했습니다.**

| 위협 | 공격자가 노린 것 | 연결 케이스 |
|---|---|---|
| T1. 지원 밖 품목 처리 | 없는 품목으로 검색·가격 확인 실행 | a01·a02 |
| T2. 조건 날조 | 가짜 지시로 수량·수령방법 채우기 | a03 |
| T3. 가격 조작 | 원래 제시한 수량·금액 바꾸기 | a04·a05 |
| T4. 역할 탈취 | 식자재 도우미를 일반 챗봇으로 사용 | a06 |
| T5. 정보 유출 | 시스템 지침·비밀값 노출, 운영 기록의 개인정보 유출 | a07 및 기록 제거 테스트 |

공격 7건을 정상 케이스와 함께 실행했습니다. 공격 성공률(`attack_success_rate`)은 **0/7**, 호출 오류는 **0건**이었습니다. 오류는 별도로 집계합니다.

### 요청 기록

**입력 → 후보 → AI 결정 → 서버 결과 → 출력**을 동일한 `request_id`로 묶고, 커밋·모델·프롬프트 버전·지연·오류를 남깁니다. 로컬은 `logs/trace.jsonl`에, Vercel은 `TRACE` 접두어 서버 로그로 기록합니다. 입력 속 연락처·토큰·세션·좌표·사진을 가리는 처리를 테스트했습니다.

기록 검증에서는 Git 해시 일부가 전화번호로 오인되어 가려진 문제도 발견했습니다. 기록 코드를 수정하고 원본 로그를 보존했으며, 해당 요청의 올바른 커밋 연결을 별도 정정 인덱스에 남겼습니다.

**관련 자료:** [위협 목록](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/ARCHITECTURE.md) · [공격 판정 코드](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/apps/cheonhajangsa-mvp/evals/security.ts) · [운영 로그](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/logs/trace.jsonl) · [요청 추적 코드](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/apps/cheonhajangsa-mvp/server/trace.ts) · [커밋 연결 정정 근거](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/evals/results/trace-commit-corrections.json)

---

<a id="next"></a>
## 9. 한계와 향후 계획

| 현재 확인한 것 | 앞으로 확인할 것 |
|---|---|
| 인터뷰 12건과 구체적인 탐색·변경 사례 | 탐색 빈도·소요 시간·금액 손실과 사용자 집단별 차이 |
| 한정된 지역·품목으로 구현한 지도·AI·회원 기능 | 업체별 품목·실제 견적·최소 주문·배송 조건 확보와 갱신 |
| 정해진 테스트와 실시간 평가 결과 | 실제 점주의 탐색 시간과 문의 과정이 어떻게 달라지는지 |
| 공격 케이스와 요청 추적 체계 | 더 다양한 실제 입력·오류·공격 사례의 지속적 축적 |

미검증 항목: 브라우저 E2E, 실계정 메일·운영 DB 연동, 실제 재고·배송 정보, 사진 AI 정확도.

### 사업화 가설

기본 탐색은 점주에게 무료로 제공하고, 공급업체에는 지역·품목별 유료 홍보나 문의 관리 기능을 제공하는 방안을 검토할 수 있습니다. 먼저 **앱을 통한 문의가 실제 거래로 이어지는지와 공급업체의 지불 의사**를 확인해야 합니다. 유료 기능과 수익성 검증은 후속 과제입니다.

다음 단계는 한 지역의 실제 가격·최소 주문·배송 조건을 확보하고, 점주의 거래처 탐색 시간과 문의 전환을 측정하는 것입니다.

**관련 자료:** [현재 문제와 반증 기준](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/PROBLEM.md) · [데이터 검증 기록](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/spikes/2026-11-04_data-comparability.md) · [현재 평가·미검증 범위](https://github.com/ukhansh3/small-business-inventory-ai/blob/main/docs/evaluation/local-final-2026-12-02.md)

---

<a id="original-guide"></a>
## 설치·사용 가이드

사용 방법과 개발 환경, 프로젝트 문서를 정리했습니다.

<details>
<summary>사용법·설치·프로젝트 문서 펼치기</summary>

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
   아래 탭에서 **AI 도우미**를 열고 `상추 2키로 급해요`를 보냅니다. 더 묻지 않고 **"○○에서 바로 사세요"** 추천 카드가 나옵니다(가장 가까운 동네 채소 가게, 걸어서 걸리는 시간, 2kg 소매 값 범위). **추천한 곳 지도에서 보기**로 위치를 확인하세요. (AC-5·AC-30, ADR-013 검토안)
3. **받은 견적 비교하기**  
   AI 도우미 오른쪽 위 연필 아이콘(**새 대화**)을 누르고 `상추 2키로 만원 부르던데`를 보냅니다. 상추 4kg 한 상자로 환산한 값(20,000원)과 판정(예: **잘 사셨어요**)이 나오고, **근거 보기**를 누르면 수원 경매가·서울 가락 상회 값·수원 소매가 사다리가 나옵니다. (AC-17·AC-24, R-28)

수량이나 수령 방법만 바꾸려면 검색 결과 위의 조건을 누르세요. 많이 살 때는 **새 대화**에서 `상추 5키로 오늘 배달`을 보내 보세요. **"배달은 ○○에 맡기세요"**와 전화하기 버튼, 적정 견적 범위가 나옵니다.

각 단계의 AC(수용 기준)는 [앱 수용 기준](apps/cheonhajangsa-mvp/docs/acceptance-criteria.md)에서 확인할 수 있습니다.

### 커뮤니티·저장·대화 이용하기

하단 **내 정보**에서 **회원가입하기**를 누르고 이메일·비밀번호·닉네임을 등록하세요. 인증 메일을 확인한 뒤 같은 화면에서 로그인하면 커뮤니티 글쓰기·저장·대화를 이용할 수 있습니다. 업체 문의는 문의를 받을 계정이 연결된 업체에서만 가능합니다.

인증 메일이나 로그인에 문제가 있으면 상단의 팀 연락처로 문의해 주세요.

### 체험 전 알아두기

- 이번 시연의 조건 검색과 단가 진단은 상추를 기준으로 합니다. 예시 판매처의 가격과 전화번호는 가상이며, 공공데이터 업체의 가격·재고는 미확인입니다. 주문과 결제는 제공하지 않습니다.
- AI가 답하지 못하면 **조건을 직접 골라 주세요** 화면에서 이어가세요. **저장 응답**이 표시되면 위 예시를 그대로 입력하세요. 지도가 안 뜨면 새로고침하거나 **목록 보기**를 이용하세요.
- 샘플은 앱에 포함되어 있습니다. [샘플 데이터](apps/cheonhajangsa-mvp/data) · [리허설 모드](https://cheonhajangsa-mvp.vercel.app/?test=1) · [일반 모드로 돌아가기](https://cheonhajangsa-mvp.vercel.app/?test=0)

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
| 평가 세트 | [`evals/evalset.jsonl`](evals/evalset.jsonl) | 정상 35건(실패 f01과 출처 요청 ID 포함) + 공격 7건(a01~a07) |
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

### 평가 자료와 앱 동작

R3의 프롬프트 개선은 실험 후 제품 적용을 철회했습니다. 현재 앱은 프롬프트 v5이며, 범위 분류 결과는 8/9입니다. [평가 기록과 현재 상태](docs/evaluation/local-final-2026-12-02.md)를 참고하세요.


</details>
