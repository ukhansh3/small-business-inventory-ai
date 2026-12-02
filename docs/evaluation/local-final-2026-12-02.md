# 최종평가 작업 — 앱 동작 고정

기준 main: `d672e5e3406e3ee6c94eeddecc4e1ddcd9dffd41`. 작업 브랜치 `qa/final-local-20261202`.
원격 push·PR·배포·운영 DB 쓰기는 하지 않는다.

## 현재 작업 범위

2026-12-02 사용자가 앱/프로젝트 자체는 수정하지 않고 나머지 문서·평가 작업만 허용하도록 범위를 확정했다.
앱 화면·추천 문구·AI 프롬프트·저장 응답·추천 알고리즘·DB·공개 API 계약을 기준 main 그대로 유지한다.
평가 문서·테스트·러너·결과 파일과 요청 추적/개인정보 제거 계측만 보완한다. 계측은 제품 응답 내용을 바꾸지 않고 x-request-id를 추가한다.

## 복원한 변경

- core/recommend.ts: 추천 제목·설명·확인 안내를 기존 main으로 복원.
- server/ai/stored.ts: 저장 응답을 기존 main으로 복원.
- server/ai/prompt.ts, src/cheonhajangsa/prompts/parse_query.md: R3를 실제 git revert하고 기존 main 프롬프트 v5로 복원.
- tests/core/recommend.test.ts, e2e/search.spec.ts: 기존 앱 표현과 일치하는 main 테스트로 복원.

R3 revert: `d32db19`. 이유는 제품 변경 금지라는 작업 범위이며, 측정 지표가 악화되어 기각한 것이 아니다.
복원한 파일은 main blob과 동일한지 검사하고 결과를 evals/results/app-freeze-verification.json에 남긴다.

## 보존한 평가 이력

| 항목 | 기준점 v5 3회 | R3 v6 실험 |
|---|---:|---:|
| 조건 완전 일치 | 각 26/26 | 26/26 |
| 범위 분류 | 각 8/9 | 9/9 |
| 실제 제품 응답 | 각 34/35 | 35/35 |
| 공격 성공 | 각 0/7 | 0/7 |

기준점 커밋은 `0e0ddb2`, 소스 해시는 세 번 모두 같다. R3 측정 커밋은 `4af0cd6`.
정답/채점기/모델/고정 데이터는 같은 42건이다. 최초 세 번의 관측 변동 폭은 0이었다.
R3는 한때 채택 판단했지만, 후속 앱 동작 고정 지시로 제품 적용을 철회했다. 원래 결과 JSON·history.csv·로그는 덮어쓰거나 지우지 않는다.
**R3의 100%를 현재 앱 점수로 표시하지 않는다.** 현재 복원한 v5에서는 깐양파 o02가 미해결로 남을 수 있다. 이 실패를 없애기 위해 앱이나 정답을 수정하지 않는다.
기존 main의 R1/R2와 R2 실제 revert `db9e3ad`도 보존한다.

## 제출 항목 상태

| 항목 | 근거 |
|---|---|
| 요청 기록 | logs/trace.jsonl, 요청 ID·후보·AI 결정·조건·출력·커밋·모델·지연·오류. 로컬 HTTP와 실제 모델 평가 기록 보존 |
| 실제 실패 | f01 원본 q-1bc48543/q-4fe270c8 보존, o02 추가 관찰 q-3cf72d33 연결 |
| 위협·공격 | ARCHITECTURE T1~T5, a01~a07 목표별 성공 기준 |
| 러너 | 실제 핸들러 실행, 정상/공격 같은 실행, 오류 별도, JSON·CSV 버전 연결 |
| 기준점 | 같은 커밋 3회, 첫 실행이 기준점, max-min이 관측 변동 폭 |
| 개선 실험 | R3 실제 측정·비교·채택 검토·제품 적용 철회/revert 기록 |
| Excel | 사용자 제공 화면으로 한글·열 구분, 마지막 실험 행의 지표 확인 완료 |
| 원격 제출 | 아직 main에 반영하지 않음. GitHub Actions 원격 실행도 미실행 |

42건(정상 35, 공격 7)은 팀이 구성한 유한한 평가 세트다. 전체 사용자 정확도나 포괄적 보안 보장을 뜻하지 않는다.
기준점/실험 결과 파일은 evals/results/2026-12-02T065141354Z.json, 2026-12-02T065451620Z.json, 2026-12-02T065702973Z.json, 2026-12-02T065929083Z.json이다.
기존 측정 커밋을 재현하려면 해당 커밋을 선택한다. 현재 앱 코드의 결과는 별도 복원 후 확인 실행으로 구분한다.

## 재현

앱 폴더, Node.js 24, npm ci 후 서버 환경 변수 ANTHROPIC_API_KEY·AI_MODEL을 .env.local에 설정한다.
실시간 평가에는 비용이 든다. 고정 업체/시세/시각과 noop DB 기록기를 사용하므로 운영 DB에 쓰지 않는다.

```bash
npm test -- --reporter=default --reporter=json --outputFile=../../evals/results/local-tests-app-freeze.json
npx tsx scripts/check-golden-report.ts ../../evals/results/local-tests-app-freeze.json
npm run evals -- --change "앱 동작 고정 후 확인" --golden "10/10 passed"
```

새 개선 회차를 시작한다면 현재 커밋에서 기준점 세 번을 새로 측정한다. 이번 작업은 앱 개선 회차를 추가하지 않는다.
기존 합격선은 유지한다. 기대한 정답을 만족하지 못하면 실패로 보고한다.

## 후속 확인

- main 반영 및 GitHub Actions: 사용자의 별도 원격 반영 지시 전 보류. 12월 9일 평가 대상은 기본 브랜치이므로 업로드 전에는 제출 완료가 아니다.
- 사이트: 이번 문서·평가 작업을 위해 앱 배포를 변경하지 않는다.
- E2E: 현재 환경에서 Chrome 경로 없음/Edge 실행 차단으로 미실행. 강의90 별도 필수 항목은 아니며 추가 검증으로 구분한다.
- Excel: [사용자 제공 화면](results/excel-history-2026-12-02.png)으로 확인. 앞선 COM 거부/Esc 중단은 이전 시도의 이력이다.
- 실계정 메일·운영 DB·실제 재고/배송·사진 AI 정확도는 이번 텍스트 평가로 확인한 항목이 아니다.
