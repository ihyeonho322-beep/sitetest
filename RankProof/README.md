# RankProof · 광고에 ‘1위’라고 써도 될까?

[직접 체험](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/) · [시연 영상](https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site/watch)

광고 문구를 게시하기 전 AI 추천 순위와 연속 기간을 확인하고, 근거와 측정 주가 담긴 문장 또는 PNG 카드를 만듭니다.

- 키 없이 카페 순위 수정과 치과 3주 연속 검증을 시도하세요. 예시는 2026-12-27 주에 확인한 [카페 공개 기록](https://www.genrank.com/ko-kr/c/places-cafes)과 [치과](https://www.genrank.com/ko-kr/c/services-health-dental) API 조회 기록입니다.
- 최신 조회는 [GenRank API v2](https://www.genrank.com/data/api)의 categories와 category history를 한국판으로 호출합니다. 분류와 브랜드를 확인하세요. 주가 누락되거나 측정 방식의 주 버전이 다르면 연속 판정을 제한합니다.
- 키는 직접 조회 때만 POST로 받아 서버에서 사용합니다. 키를 코드, 저장소, URL에 넣지 마세요. 운영자 전용 배포라면 GENRANK_API_KEY 서버 환경 변수도 지원합니다.
- Node.js 22 이상에서 node test.mjs 후 node build.mjs 실행. dist/server/index.js를 ES 모듈 Worker로 배포하세요. 영상은 배포 주소의 /demo.mp4 를 demo.mp4로 내려받아 빌드 전에 같은 폴더에 두면 포함됩니다.
- 검증 결과는 AI 답변 기준의 순위 대조입니다. 원문 정정, 의료 효과, 법적 광고 적합성은 별도로 확인해야 합니다.
