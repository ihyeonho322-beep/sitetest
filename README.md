# RankProof 7 · 사라진 서명

[게임](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/) · [커피와 빵 실험](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/lab/2026-12-27/5) · [디저트 실험](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/lab/2026-12-27/2) · [시연 영상](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/watch)

미디어 수업에서 둘씩 짝지어 푸는 AI 출처 추리 게임. 교사는 추리판과 정답지를 인쇄할 수 있고, 혼자서도 기기 안에서 답변의 주인을 추리할 수 있다. 이 게임은 기록에 있는 후보 중 하나를 맞히는 활동이다. 임의의 글을 쓴 모델을 판별하는 기능은 없다.

## 질문을 바꾸는 실험

RankProof.html에서 노란 실험 링크를 누른 뒤 ‘디저트만 보기’와 ‘커피와 빵만 보기’를 번갈아 누른다. 게임은 6개 기록의 추출된 이름을 사용한다. 실험에서는 세 주제 중 빈 목록이 있는 네이버 AI탭을 제외해 항상 같은 5개 모델끼리 비교한다. 순서와 중복을 무시하고 주제별로 이름 집합이 같을 때만 같은 조합으로 본다. 12월 27일 주 보관판에서 커피와 빵의 조합은 4가지, 디저트는 5가지다. 이것은 이 표본에 한정된 발견이다.

로컬 서버에서 /lab/2026-12-27/5 는 커피와 빵, /lab/2026-12-27/2 는 디저트다. 주제별 번호 1, 2, 4의 합으로 일곱 선택을 복원한다. 서버의 보관판에서만 문제 문구에 주소가 붙는다. 로컬 주소는 다른 기기에서 접속할 수 없다. 단독 HTML에서는 질문을 문구로 복사한다.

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
dist/server/index.js는 정적 자산을 내장한 Worker다. 기존 v5의 /check/bread 등과 /duo/0/1, /pairs-archive, /lookup, /pairs는 보존했다. 이전 버전 문서는 LEGACY.md에 보관했다. 레거시 공유 이미지 원본은 포함하지 않아 배포 전에 기존 이미지 경로를 확인한다.

## v7 검수

2027년 1월 2일. node verify.mjs 및 node test.mjs 통과. Chromium 320, 390, 1280px에서 python ui.py 및 python lab_test.py 통과. 각 화면에서 추천 경로로 여섯 사건을 풀고 저장을 확인했으며 실험 7개 주소와 존재하지 않는 주차의 404를 확인했다. 활동지는 두 쪽이다. 시연은 38.5초다.

1월 2일 개인 PC에서 실제 API 응답으로 검증했다. 2026-12-27 주(산정 방식 7.3) 기준 여섯 후보를 모두 최대 세 번에 구별했다. 보관판과 일부 풀이 경로는 달랐다. 비교 가능한 다섯 곳의 조합 수는 주제 번호 합 1~7 순서로 2, 5, 5, 4, 4, 5, 5였다. 공유 주소 일곱 개는 보관판으로 별도 검증했다.

공개 사이트는 개인 API 키를 저장하지 않아 보관판을 제공한다. API판은 로컬 환경에서 GENRANK_API_KEY를 설정해 실행한다.
