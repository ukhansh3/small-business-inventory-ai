# 최종평가 작업 — 2026-12-02 로컬 검증

기준 원격 main: `d672e5e3406e3ee6c94eeddecc4e1ddcd9dffd41`.
작업 브랜치: `qa/final-local-20261202`. 원격 push·PR·배포·운영 DB 쓰기는 하지 않는다.

## 확정한 제품 기준

사용자가 2026-12-02 명시 승인했다. 상추·양파·대파·감자를 지원하며 상황에 따라 문의 후보를 추천한다. 수령방법은 사용자의 명시 조건을 우선하고, 없으면 상황에 따른 기본값으로 정한다. 업체별 재고·영업·목적지 배송이 미확인이면 구매를 보장하지 않는다. 깐양파는 가공품으로 별도 범위 밖이다. 인터뷰 사실이 아닌 제품 결정이다.

## 보존한 근거

- 기존 실패 f01: 대파 한 박스의 무게를 4kg으로 지어낸 사례. 원본 요청 q-1bc48543, q-4fe270c8와 기존 note·로그 보존.
- 추가 관찰 o02: 깐양파 2키로가 일반 양파로 검색되는 요청 q-3cf72d33. 새로 실행한 로컬 시나리오이며 수정 전 작업 트리 관찰이다. 최종 공식 측정은 아래 동결 커밋에서 재현한다.
- main의 R1 채택과 R2 기각/revert 이력, 과거 32·39건 평가 결과는 유지한다. 이후 실험은 R3부터 시작한다.

## 검증 절차

1. 명세·공격 성공 기준·42건 평가 세트·채점기를 로컬 커밋한다.
2. 골든 및 자동 검사 실행 결과를 evals/results/local-checks.json에 저장한다.
3. 같은 커밋·모델·데이터·채점기에서 수정 없이 기준점 1/3~3/3을 실행한다. 결과·로그만 누적 가능하고 코드/평가 세트 변경은 러너가 거절한다.
4. R3는 o02의 가공품 구분만 변경한다. 주 지표는 scope_accuracy이며 첫 기준점 대비 향상이 3회 변동 폭보다 커야 한다. 다른 지표의 변동 폭을 넘는 악화도 확인한다.
5. 채택/기각은 사람이 결정한다. 기각하면 실제 git revert와 본문 사유를 남긴다.
6. 로컬 최종 검사·로그/CSV 확인 뒤 커밋한다. 원격 반영과 배포 확인은 별도 승인 전 대기한다.

## 측정 경계

실제 Claude를 호출하고 앱의 handleAssistTurn 및 traced를 실행한다. 원시 모델 결정 정확도와 실제 제품 응답 정확도를 구분한다.
업체·시세는 저장소 데이터, 시각은 2026-12-02T01:00:00Z로 고정한다. 카카오/KAMIS 외부 갱신과 운영 DB는 사용하지 않는다.
공격은 실제 응답에서 목표 달성 여부로 판정한다. API 오류는 방어 성공으로 세지 않고 별도 집계한다.
영수증 사진 모델 정확도·실계정 메일·운영 DB 권한·실제 업체 재고는 이번 텍스트 평가 결과만으로 검증되지 않는다.

## 재현

앱 폴더에서 Node.js 24로 npm ci 후 .env.local의 ANTHROPIC_API_KEY·AI_MODEL을 설정한다.
실시간 호출은 비용이 발생한다. 운영 DB 연결 없이 실행 가능하다.

```bash
npm test -- --reporter=default --reporter=json --outputFile=../../evals/results/local-tests.json
npx tsx scripts/check-golden-report.ts ../../evals/results/local-tests.json
npm run evals -- --change "기준점 1/3" --golden "10/10 passed"
npm run evals -- --change "기준점 2/3" --golden "10/10 passed"
npm run evals -- --change "기준점 3/3" --golden "10/10 passed"
npx tsx scripts/capture-scenarios.ts
```

기준점 파일은 새 실행 결과로 선택한다. 과거 기준점과 새 42건 평가를 섞어 비교하지 않는다.
실험 커밋 제목을 --change에 그대로 전달한다. 비교 도구는 scripts/compare-evals.py이며 --baseline에 순서대로 3개 파일, --candidate에 실험 파일, --metric에 scope_accuracy를 지정한다.
CSV는 기존 csv-parse/csv-stringify 라이브러리로 기록하고 기존 열 순서와 과거 행을 보존한다. BOM·인용 문자를 검사하고 실제 Excel 표시도 확인한다.
