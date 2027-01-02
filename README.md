# RankProof 6 · 사라진 서명

[게임 시작](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/) · [시연 영상](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/watch) · [GenRank.com](https://www.genrank.com/)

미디어 수업에서 둘씩 짝지어 푸는 AI 출처 추리 게임. 교사는 추리판과 정답지를 인쇄할 수 있고, 혼자서도 기기 안에서 답변의 주인을 추리할 수 있다. 이 게임은 기록에 있는 후보 중 하나를 맞히는 활동이다. 임의의 글을 쓴 모델을 판별하는 기능은 없다.

[소스 코드와 실행 파일](./RankProof/) · [수업 활동지 PDF](./RankProof/activity.pdf)

## 30초 체험
RankProof.html을 브라우저로 연다. 숫자가 3 대 3인 투썸플레이스를 누르고 줄어든 후보를 살펴본다. ‘어떤 단서가 좋을까?’로 최적 질문을 확인하거나 직접 고른다. 결과에서 실제 질문 페이지를 열고 추리 기록을 저장한다. 교실에서는 ‘수업에서 둘이 함께 풀기’를 열어 두 장을 인쇄한다. demo.mp4는 오프라인 공개기록판을 직접 실행해 녹화한 무음 시연이다.

## 데이터와 계산
출처: GenRank.com. 2026-12-27 주 v7.3 한국어 공개 질문 세 개의 유효 이름을 언급 순으로 2개, 3개, 3개까지 기록했다. 같은 브랜드의 긴 표기는 줄였다. 네이버 AI탭의 디저트 응답은 화면상 업체명이 없어서 빈 목록으로 두었다. 보관판은 질문별 공개 기록에서 정리한 데이터로 API 원본이 아니다.
- https://www.genrank.com/ko-kr/q/cafes-transactional-general
- https://www.genrank.com/ko-kr/q/cafes-best-general-3
- https://www.genrank.com/ko-kr/q/cafes-best-general-6

서버판은 GET https://www.genrank.com/api/v2/questions/results?language=ko&slugs=cafes-transactional-general,cafes-best-general-3,cafes-best-general-6 로 조회한다. 서버의 GENRANK_API_KEY만 사용한다. 성공 응답의 model_id 교집합과 entity id를 사용한다. 질문 셋의 측정 주와 산정 버전이 일치해야 한다. 새 기록으로 후보와 질문 수, 풀이, 활동지를 함께 계산한다. 주가 바뀌거나 오류가 나도 이전 기록을 최신 결과라고 표시하지 않는다. 원문이 바뀌므로 현재 공식 페이지와 과거 판의 단서가 다를 수 있다.

한 단서는 특정 질문의 앞쪽 이름 목록에 특정 브랜드가 있는지 여부다. 각 후보 집합 S에서 분할되는 단서만 쓴다. D(S) = 1 + min max(D(있음), D(없음)). 한 후보면 0, 구별할 수 없으면 무한대. 6곳은 두 번의 이진 질문으로 모두 구별할 수 없다. 보관판에서 디저트 ‘투썸플레이스’가 Claude, Gemini, 구글 AI 개요와 나머지 세 곳을 나눈다. 양쪽 모두 두 번 안에 끝나는 경로가 있다. 이 최소 횟수는 최악의 경우 기준이고 매주 달라진다.

## 실행과 검증
Node 22 이상에서 node build.mjs && node verify.mjs && node test.mjs 실행. node serve.mjs 실행 후 http://127.0.0.1:8787/ 접속. API 키를 코드나 배포물에 넣지 않는다. 키 없는 서버와 HTML은 보관판이다. 서버는 인스턴스 내 최대 1시간 캐시, 일요일 0시 KST 만료, 동시 조회 병합, 실패 시 1분 후 재시도. 1.8초 지연 시 보관판을 먼저 보여준다. 최신 기록 확인을 누르면 변경된 판으로 이동 가능하다. 인스턴스 종료 시 캐시가 초기화된다.
브라우저 시험은 Python Playwright 및 Chromium에서 python ui.py 실행. 별도 실행 파일은 CHROME 환경변수로 지정한다. demo.py는 시연용으로 보관판에서 같은 답변자가 선택되도록 난수를 고정하며 배포 게임은 매번 섞는다. 녹화에는 FFmpeg가 필요하다.
dist/server/index.js는 정적 자산을 내장한 Worker다. 기존 v5의 /check/bread 등과 /duo/0/1, /pairs-archive, /lookup, /pairs는 보존했다. 이전 버전 문서는 LEGACY.md에 보관했다. 이전 공유 카드 이미지는 v6 게임에서 사용하지 않는다.

## 실제 API 검증

2027년 1월 2일에 2026년 12월 27일 주 자료(7.3)로 검증했다. 세 질문을 조회해 HTTP 200을 받았고 화면에 반영된 데이터와 응답을 대조했다. 6개 모델을 모두 최대 3회 안에 구분했다. 보관판과 API판은 일부 풀이 경로가 다르다. 다른 주차의 결과는 확인하지 않았다.

공개 사이트에서는 개인 키를 저장하지 않고 보관판을 제공한다. API판을 재현하려면 로컬에서 GENRANK_API_KEY 환경 변수를 설정하고 서버를 시작한다. /edition에서 적용 주차와 연결 상태를 볼 수 있다.
