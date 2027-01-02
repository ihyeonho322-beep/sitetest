# RankProof · 브랜드 조합 분석과 광고 문구 교정

[광고 문구 교정실 열기](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/check/bread) · [시연 영상](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/watch)

[겹침 영수증](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/)에서 컴포즈커피와 더벤티를 고른 뒤 스타벅스로 바꿔 보세요. 2026년 12월 27일 주 기준 최근 4주 공개 기록에서 중복을 뺀 답변은 57개에서 67개로 늘어납니다. 15개 브랜드의 확인된 28개 조합을 양방향으로 비교합니다. 표에 없는 조합은 제외합니다. 목표를 정하고 후보를 정렬한 후 CSV로 저장할 수 있습니다.

직접 계산은 POST /pairs에서 분류 검색, 전국 질문 목록, 질문별 결과를 조회합니다. 활성 전국 질문 최대 12개와 최신 주의 동일한 산정 방식으로 집계된 성공 답변에서 상위 20개 브랜드를 비교합니다. 질문별 한도가 차감되며 기본 표본과 기간이 다릅니다.

지난주 배너를 다시 쓰려는 가게 담당자에게 필요한 것은 순위표보다 **어떤 문장을 바꿔야 하는가**입니다. 질문의 범위와 기록이 이어진 기간을 따로 검사합니다.

## 로그인 없이 확인하기

1. [성심당](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/check/bread)에서 개별 빵지순례 질문 1위와 전체 카페 및 베이커리 5위를 비교합니다. 질문을 살리거나 전체 순위를 선택하면 문장과 출처가 함께 바뀝니다. 두 순위의 차이는 범위를 생략한 문구가 얼마나 다르게 읽히는지를 보여 주며 품질 차이가 아닙니다.
2. [뚜레쥬르](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/check/chain)의 전체 기록은 10 → 9 → 8위입니다. 이번 주 8위를 세 주에 그대로 적용하면 두 주가 틀립니다. 세 주의 순위 숫자 중 최댓값인 10을 쓰면 ‘3주 연속 10위 이내’가 성립합니다.
3. 출처 포함 복사, 기기 내 문구 보관, 다음 월요일 캘린더 파일과 치과 기록 PNG를 사용해 보세요. 일정은 사용자가 달력에 추가합니다. 저장한 항목은 같은 브라우저에서만 보입니다.

## 검증 사례

한국판 카페 및 베이커리의 2026년 12월 13일, 20일, 27일 주를 개인 PC에서 공식 API 응답과 대조했습니다. 최신 상위 50개 중 전주와 순위가 달라진 브랜드는 40개, 같은 브랜드는 10개였습니다. 3주 내내 같은 순위였던 브랜드는 7개였습니다. 해당 표본에 한정한 결과입니다.

## 실제 조회

문구 교정실의 API 조회에서 개인 키와 한국어 분류를 입력합니다. [GenRank.com API v2 문서](https://www.genrank.com/data/api) · [키 발급](https://www.genrank.com/api-key)

- GET https://www.genrank.com/api/v2/categories?language=ko&limit=20&q={검색어}
- GET https://www.genrank.com/api/v2/categories/{key}/history?language=ko&weeks=3&top=50

서버가 정확히 일치하는 분류 또는 첫 후보를 찾아 조회합니다. 분류명을 확인하세요. 세 주 모두 비교할 수 있는 브랜드 중 전주와 순위가 달라진 것만 골라 지난주 광고를 교정합니다. 누락, 주 간격 불일치, 측정 방식 주 버전 변경은 연속 판정에서 제외합니다. 기준 순위를 저장하면 같은 브랜드를 다시 조회할 때 차이를 보여 줍니다. 현재 상위 50위에서 빠진 브랜드는 집계 대상에 포함되지 않습니다.

키는 같은 출처의 POST 본문으로 받고 서버에서만 Bearer 인증에 사용합니다. 공개판에 운영자 키를 넣지 마세요. 앱은 키를 저장하지 않습니다. 비공개 환경에서는 GENRANK_API_KEY를 서버에 설정할 수 있습니다.

## 실행과 검증

Node.js 22 이상, 외부 npm 패키지 없이 실행합니다. 이 저장소의 RankProof 디렉터리에서 실행하세요.

~~~sh
node test.mjs
node build.mjs
node local.mjs
~~~

http://127.0.0.1:8787 에서 확인합니다. 배포 시 dist/server/index.js가 ES 모듈 Worker 진입점입니다. test.mjs는 모의 API로 인증 오류, 누락, 직전 주와의 변동, 직접 링크를 검증합니다. 영상과 공유 그림을 포함하려면 빌드 전에 아래 명령으로 공개 자료를 받습니다.

~~~sh
site=https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site
curl -fSL "$site/demo.mp4" -o demo.mp4
for id in bread cake chain coffee pair; do curl -fSL "$site/preview/$id.png" -o "$id.png"; done
node build.mjs
~~~

## 자료와 한계

출처: GenRank.com 한국판. 2026-12-27 주의 [카페 및 베이커리](https://www.genrank.com/ko-kr/c/places-cafes)와 [빵지순례](https://www.genrank.com/ko-kr/q/cafes-best-general-6), [디저트](https://www.genrank.com/ko-kr/q/cafes-best-general-3), [베이커리](https://www.genrank.com/ko-kr/q/cafes-best-general-5), [저가 커피](https://www.genrank.com/ko-kr/q/cafes-transactional-general) 공개 기록, [치과](https://www.genrank.com/ko-kr/c/services-health-dental) API 조회 기록을 사용했습니다. 첫 화면은 고정 사례이고 직접 조회만 최신 응답을 사용합니다. 질문별 결과는 소표본이며 상품 품질, 판매량, 진료 성과나 광고의 적법성을 보증하지 않습니다. 게시 전 원문 주차와 정정을 확인하세요.

ChatGPT 및 Codex로 기획, 화면 설계, 구현, 검증, 시연 제작과 소개 문구를 작업했습니다.

