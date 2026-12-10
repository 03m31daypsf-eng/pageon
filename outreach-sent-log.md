# 페이지온 영업 메일 발송 로그

## 2차 (2026-12-01) — 공방·카페 10곳

- 발송 계정: 박세환 `<03m31daypsf@gmail.com>`
- 발송 일시: 2026-12-01 22:58 (Asia/Seoul) — 10곳 모두 같은 분(약 47초 내)에 순차 발송
- 발송 방식: Gmail 초안 생성 → `drafts get`으로 수신자·제목·본문 확인 → `drafts send` (건별 확인 후 다음 건)
- 확인: 보낸편지함(`in:sent newer_than:1d`) 11건 = 이번 10건 + 오늘 21:36 타다도자기공방 1건

| # | 상호 | 받는사람 | messageId | threadId | 발송시각 |
|---|------|----------|-----------|----------|----------|
| 1 | 도자기공방 무구 | sumin3833@naver.com | 1a231e61799281a7 | 1a231e5e0aad84ce | 2026-12-01T22:58:12+09:00 |
| 2 | MAKE.O.PEACE | dojagikim@gmail.com | 1a231e649974e5e5 | 1a231e644987f1d8 | 2026-12-01T22:58:25+09:00 |
| 3 | 더프레임스튜디오 | theframe_studio@naver.com | 1a231e65a26ab247 | 1a231e6540fafeb7 | 2026-12-01T22:58:29+09:00 |
| 4 | 비위치드 | nejeon@naver.com | 1a231e66a3d99401 | 1a231e664bff8fb9 | 2026-12-01T22:58:33+09:00 |
| 5 | 하마마베이크 | skgpwn89@naver.com | 1a231e67b97f8179 | 1a231e676ad8bf41 | 2026-12-01T22:58:38+09:00 |
| 6 | 나비상점 | 1841jbd@naver.com | 1a231e68c7fd06c8 | 1a231e6862a1dca5 | 2026-12-01T22:58:42+09:00 |
| 7 | 설세라믹 | leeminyoung83@gmail.com | 1a231e69d1bd8eb1 | 1a231e699ea61467 | 2026-12-01T22:58:46+09:00 |
| 8 | 프롬로그케이크 | fromlogue@gmail.com | 1a231e6ad4cd9001 | 1a231e6a884e3764 | 2026-12-01T22:58:50+09:00 |
| 9 | 끄적끄적 미술공방 | gamjungsunhh@naver.com | 1a231e6bcf3e615f | 1a231e6b84b53486 | 2026-12-01T22:58:55+09:00 |
| 10 | 카페유어데이 | fks0172@naver.com | 1a231e6cdf5a0f15 | 1a231e6c8a9dc40f | 2026-12-01T22:58:59+09:00 |

## 참고

- 오늘 21:36에 1차 발송한 타다도자기공방(tada_ceramic@naver.com)은 이번 10곳에 포함되지 않아 중복 발송 없음.
- 발송 후 20초 시점에 반송(mailer-daemon/배달 실패) 메일 없음. 단, 네이버 주소는 스팸함으로 들어갈 수 있어 3일 내 반응 확인 필요.
- Gmail 앱 설정에서 "이메일 보내기"가 Ask first였고, 사용자가 첫 승인 카드에서 **"항상 허용"** 을 선택해 이후 발송은 승인 없이 진행됨. 현재 설정은 Allow.
- 이 파일은 git에 커밋하지 않습니다.

---

# 페이지온 3차 영업 — 1차분(1~25번, 베이커리·디저트 25곳)

- 발송 계정: 박세환 `<03m31daypsf@gmail.com>`
- 발송 일시: 2026-12-02 22:57:05 ~ 22:58:38 (Asia/Seoul) · 25곳 순차 발송, 건별 2.6초 간격
- 발송 방식: `gog gmail send` (본문 파일 `projects/pageon/outreach-3-bodies/*.txt`)
- 사전 확인: 보낸편지함의 기존 페이지온 발송 11곳(타다도자기공방 + 2차 10곳)과 수신 주소 대조 → **중복 0건**
- 확인: 보낸편지함(`in:sent subject:페이지온 newer_than:1d`)에 이번 25건 전부 SENT로 기록됨. 1번(사,여백,찻잔)은 발송 후 메시지를 다시 읽어 수신자·제목·본문 전문 일치 확인.
- 반송: 발송 후 약 8분 시점까지 mailer-daemon·배달 실패(Undeliverable) 메일 0건. 25곳 모두 보낸편지함에 남아 있음 (스팸함行 여부는 수신 측에서만 확인 가능)

| # | 상호 | 받는사람 | messageId | threadId | 발송시각 |
|---|------|----------|-----------|----------|----------|
| 1 | 사,여백,찻잔 | jyw8797@naver.com | 1a2370b6c1033bfe | 1a2370b6c1033bfe | 2026-12-02T22:57:05+09:00 |
| 2 | 버터플레이어 | butterplayer119@gmail.com | 1a2370b90f7ece39 | 1a2370b90f7ece39 | 2026-12-02T22:57:14+09:00 |
| 3 | 차곡파티세리 | 0409guswn@naver.com | 1a2370b9f1652549 | 1a2370b9f1652549 | 2026-12-02T22:57:18+09:00 |
| 4 | 리요리요 | qttyh98@naver.com | 1a2370bad75cf367 | 1a2370bad75cf367 | 2026-12-02T22:57:21+09:00 |
| 5 | 헤리티진 | heritajin@naver.com | 1a2370bbaae239d1 | 1a2370bbaae239d1 | 2026-12-02T22:57:25+09:00 |
| 6 | 용산 베이킹 | yongsan-baking@naver.com | 1a2370bc9a238b40 | 1a2370bc9a238b40 | 2026-12-02T22:57:29+09:00 |
| 7 | 여름, 달 | 199468@naver.com | 1a2370bd73b69e9c | 1a2370bd73b69e9c | 2026-12-02T22:57:32+09:00 |
| 8 | 수제빵조아 | gudwns0107@naver.com | 1a2370be5778a30b | 1a2370be5778a30b | 2026-12-02T22:57:36+09:00 |
| 9 | 손수베이커리 | jh6sung@naver.com | 1a2370bf3d61385c | 1a2370bf3d61385c | 2026-12-02T22:57:40+09:00 |
| 10 | 허니모먼트 | yanghyejin0@gmail.com | 1a2370c010062687 | 1a2370c010062687 | 2026-12-02T22:57:43+09:00 |
| 11 | 그레이코드 | zxcsd12@naver.com | 1a2370c0e08c9384 | 1a2370c0e08c9384 | 2026-12-02T22:57:47+09:00 |
| 12 | 달콤부엌 | 33kiwi@hanmail.net | 1a2370c1e6c09f78 | 1a2370c1e6c09f78 | 2026-12-02T22:57:50+09:00 |
| 13 | 써니88케이크 | a01091664178@gmail.com | 1a2370c2c6d7a2ef | 1a2370c2c6d7a2ef | 2026-12-02T22:57:54+09:00 |
| 14 | 옐로우브릭로드 | ukipanda@naver.com | 1a2370c3bae10489 | 1a2370c3bae10489 | 2026-12-02T22:57:58+09:00 |
| 15 | 빠또롱 베이킹공방 | rnlehfoddl@naver.com | 1a2370c482ccd77a | 1a2370c482ccd77a | 2026-12-02T22:58:01+09:00 |
| 16 | 스윗드림 | skysh0402@naver.com | 1a2370c563e03768 | 1a2370c563e03768 | 2026-12-02T22:58:05+09:00 |
| 17 | 참새방앗간 | dduk2121@naver.com | 1a2370c64b355307 | 1a2370c64b355307 | 2026-12-02T22:58:09+09:00 |
| 18 | 그루터기 | parkyoujung11@naver.com | 1a2370c73f9acf83 | 1a2370c73f9acf83 | 2026-12-02T22:58:12+09:00 |
| 19 | 케이크시즌 | tkddnjs0100@naver.com | 1a2370c80eac96e8 | 1a2370c80eac96e8 | 2026-12-02T22:58:16+09:00 |
| 20 | 두잉케이크 | sky200010@naver.com | 1a2370c8f84253cd | 1a2370c8f84253cd | 2026-12-02T22:58:19+09:00 |
| 21 | 이아뜰리에 | e-atelier@naver.com | 1a2370c9c20a13df | 1a2370c9c20a13df | 2026-12-02T22:58:23+09:00 |
| 22 | 케익클로버 | m20091129@gmail.com | 1a2370caa207df86 | 1a2370caa207df86 | 2026-12-02T22:58:27+09:00 |
| 23 | 티키룸 홍대점 | odters@naver.com | 1a2370cb981abe38 | 1a2370cb981abe38 | 2026-12-02T22:58:30+09:00 |
| 24 | 주빌리 | 0913ann@naver.com | 1a2370cc8f85607b | 1a2370cc8f85607b | 2026-12-02T22:58:34+09:00 |
| 25 | 설렌다과 | seollendagwa@gmail.com | 1a2370cd6b683b9b | 1a2370cd6b683b9b | 2026-12-02T22:58:38+09:00 |

## 참고 (3차)

- 제목은 2차와 동일 형식 `[페이지온] {상호} 원페이지 홈페이지 제안 (선착순 5곳 0원)`. 아직 답장·계약 0곳이라 '선착순 5곳 0원' 문구 유지.
- 본문: 가게 특징 1줄 맞춤 + 페이지온 소개 + 샘플(픽업·판매 케이크 17곳은 '카페, 모퉁이', 베이킹·화과자 클래스 8곳은 '아틀리에 결') + 0원 제안 + 회신/카카오 오픈채팅 안내. 가격·메뉴는 본문에 확정 표기하지 않음.
- 2차까지와 달리 마지막 줄에 카카오톡 오픈채팅(`https://open.kakao.com/o/sER7fwZi`) 안내를 넣어, 메일 회신이 부담스러운 사장님이 바로 연락할 수 있게 함.
- 보낸 본문 원본: `projects/pageon/outreach-3-bodies/` (01~25)
- 누적 발송: 1차 타다도자기공방 1곳 + 2차 10곳 + 3차 1차분 25곳 = **36곳** (중복 0)
- 작성 검증: 25개 본문 모두 인사말의 상호·샘플 링크(케이크 17곳 카페 샘플 / 클래스 8곳 아틀리에 결)·링크 3개·가격 숫자 없음 확인
- 발송 기록 JSON: `projects/pageon/outreach-3-sent.json` (작업용 사본 `.run/outreach3/sent.json`), 발송 목록 `projects/pageon/outreach-3-manifest.json`
- 이 파일은 git에 커밋하지 않습니다.

---

# 페이지온 3차 영업 — 2차분(26~50번, 베이킹 클래스·케이크·꽃집 25곳)

- 발송 계정: 박세환 `<03m31daypsf@gmail.com>`
- 발송 일시: 2026-12-03T12:02:32+0900 ~ 2026-12-03T12:03:58+0900 (Asia/Seoul) · 25곳 순차 발송, 건별 2.6초 간격
- 발송 방식: `gog gmail send` (본문 파일 `projects/pageon/outreach-3-bodies/*.txt`)

| # | 상호 | 받는사람 | messageId | threadId | 발송시각 |
|---|------|----------|-----------|----------|----------|
| 26 | 동경설기 | tokyo_siru@naver.com | 1a239da8740b9874 | 1a239da8740b9874 | 2026-12-03T12:02:32+0900 |
| 27 | 라뮤제 베이크하우스 | lamuse_bakehouse@naver.com | 1a239da94383ffd9 | 1a239da94383ffd9 | 2026-12-03T12:02:36+0900 |
| 28 | 꼬소베이킹 | kkoso_baking@naver.com | 1a239daa36a7cf1a | 1a239daa36a7cf1a | 2026-12-03T12:02:39+0900 |
| 29 | 순수화과 | soonsoohwagwa@naver.com | 1a239dab0aecc3df | 1a239dab0aecc3df | 2026-12-03T12:02:43+0900 |
| 30 | 메종세컨드 | kima3134@naver.com | 1a239dabfba72b53 | 1a239dabfba72b53 | 2026-12-03T12:02:46+0900 |
| 31 | 레서 | hellolesser@naver.com | 1a239dacc66c4679 | 1a239dacc66c4679 | 2026-12-03T12:02:50+0900 |
| 32 | 드미룬케이크 | pp078200@naver.com | 1a239dadaac8d204 | 1a239dadaac8d204 | 2026-12-03T12:02:53+0900 |
| 33 | 에이사(ASA) | kmggg96@naver.com | 1a239dae871d54ae | 1a239dae871d54ae | 2026-12-03T12:02:57+0900 |
| 34 | 듀레스트 | bacoss1@naver.com | 1a239daf77c2d193 | 1a239daf77c2d193 | 2026-12-03T12:03:01+0900 |
| 35 | 37도케이크 | hklee910217@naver.com | 1a239db05f5939e9 | 1a239db05f5939e9 | 2026-12-03T12:03:04+0900 |
| 36 | 리틀파티쉐 | littlejanemom@naver.com | 1a239db13daa9574 | 1a239db13daa9574 | 2026-12-03T12:03:08+0900 |
| 37 | 오구움 | dkrldndbqud@naver.com | 1a239db21f72adea | 1a239db21f72adea | 2026-12-03T12:03:11+0900 |
| 38 | 오몽카페 | ysg02238@naver.com | 1a239db2e11d70f9 | 1a239db2e11d70f9 | 2026-12-03T12:03:15+0900 |
| 39 | 크레뮤 클럽 | cremeuxclub@gmail.com | 1a239db3ca109922 | 1a239db3ca109922 | 2026-12-03T12:03:19+0900 |
| 40 | 오월애플라워 | ohwolae@naver.com | 1a239db4a8b3f876 | 1a239db4a8b3f876 | 2026-12-03T12:03:22+0900 |
| 41 | 꽃피움 | sun_kyung5607@naver.com | 1a239db59e9e939c | 1a239db59e9e939c | 2026-12-03T12:03:26+0900 |
| 42 | 본투비가드너 | borntobegardener@gmail.com | 1a239db65d229474 | 1a239db65d229474 | 2026-12-03T12:03:29+0900 |
| 43 | 오니리크 플라워 | oniriqueflower@naver.com | 1a239db7388d575f | 1a239db7388d575f | 2026-12-03T12:03:33+0900 |
| 44 | 르코스모스 | lecosmosflower@naver.com | 1a239db81dcfcf67 | 1a239db81dcfcf67 | 2026-12-03T12:03:36+0900 |
| 45 | 꽃다 아뜰리에 | dyoung8907@naver.com | 1a239db8f8d2917b | 1a239db8f8d2917b | 2026-12-03T12:03:40+0900 |
| 46 | 수운플라워 | soounflower@naver.com | 1a239db9d031c8ca | 1a239db9d031c8ca | 2026-12-03T12:03:43+0900 |
| 47 | 노헤 | eunhyeflower@naver.com | 1a239dbaacb1171d | 1a239dbaacb1171d | 2026-12-03T12:03:47+0900 |
| 48 | 꽃길 플라워 | junhee7250@naver.com | 1a239dbb9fe63fe1 | 1a239dbb9fe63fe1 | 2026-12-03T12:03:51+0900 |
| 49 | 스위티플라워 | tnqkdlcu@naver.com | 1a239dbc7fe85f6f | 1a239dbc7fe85f6f | 2026-12-03T12:03:54+0900 |
| 50 | 솔화플라워 | acfd1210@gmail.com | 1a239dbd48b352b9 | 1a239dbd48b352b9 | 2026-12-03T12:03:58+0900 |

- 확인: 발송 전 `in:sent subject:페이지온 newer_than:2d` 36건으로 26~50번 중 기발송 0건 확인 후 발송, 발송 후 `in:sent` 검색에서 25건 모두 SENT 상태.
- 반송: mailer-daemon·Undeliverable·배달 실패 메일 0건 (발송 직후 + 약 4분 후 두 번 확인).
- 본문 링크 4개(`pageon-kr.netlify.app`, `…/samples/atelier-gyeol/`, `03m31daypsf-eng.github.io/sample-cafe/`, 카카오 오픈채팅) HTTP 200 확인.
- 누적 발송: 1차 타다도자기공방 1곳 + 2차 10곳 + 3차 1차분 25곳 + 3차 2차분 25곳 = **61곳** (중복 0)
- 발송 기록 JSON: `projects/pageon/outreach-3-sent-batch2.json` (작업용 사본 `.run/outreach3/sent2.json`), 발송 목록 `projects/pageon/outreach-3-manifest-batch2.json`


---

# 페이지온 3차 영업 — 3차분(51~75번, 꽃집·플라워 17 · 도자기 공방 5 · 주얼리·공예 3 / 25곳)

- 발송 계정: 박세환 `<03m31daypsf@gmail.com>`
- 발송 일시: 2026-12-04T10:17:54+09:00 ~ 2026-12-04T10:19:24+09:00 (Asia/Seoul) · 25곳 순차 발송, 건별 2.6초 간격
- 발송 방식: `gog gmail send` (본문 파일 `projects/pageon/outreach-3-bodies/51-*.txt` ~ `75-*.txt`)
- 사전 확인: `in:sent newer_than:5d` 63건(페이지온 61건 + 아이플레이 배터리 문의 2건)의 수신 주소와 51~75번 25개 주소를 대조 → **중복 0건**. 25곳 모두 신규 주소.
- 사전 확인(조건): 2026-12-04 10:06 KST 기준 기존 61곳 답장·계약 0건 → '선착순 5곳 0원' 문구 유지.
- 확인: `in:sent subject:페이지온 newer_than:1d` 50건(전일 25건 + 이번 25건) 전부 SENT. 51번(스텔링플라워)·68번(로 세라믹 클럽)은 메시지를 다시 읽어 본문 전문과 링크 3개 일치 확인.
- 반송: 발송 직후 + 약 3분 뒤 두 번 확인 → mailer-daemon·DSN·배달 실패 메일 0건. (아래 '주의' 참고)
- 본문 링크 4종 HTTP 200 확인: `https://pageon-kr.netlify.app`, `https://pageon-kr.netlify.app/samples/atelier-gyeol/`, `https://03m31daypsf-eng.github.io/sample-cafe/`, `https://open.kakao.com/o/sER7fwZi`
- 샘플 배정: 51~67번 꽃집·플라워 17곳 → '카페, 모퉁이'(매장·문의형), 68~75번 도자기·주얼리 클래스 8곳 → '아틀리에 결'(클래스형). 본문에 가격·숫자 표기 없음(68번의 '15분'은 체험 시간 표기).

| # | 상호 | 받는사람 | messageId | threadId | 발송시각 |
|---|------|----------|-----------|----------|----------|
| 51 | 스텔링플라워 | stelling_flower@naver.com | 1a23ea11801a8d02 | 1a23ea11801a8d02 | 2026-12-04T10:17:54+09:00 |
| 52 | 아무무플라워스튜디오 | ammflowerstudio@naver.com | 1a23ea12623c9a01 | 1a23ea12623c9a01 | 2026-12-04T10:17:58+09:00 |
| 53 | 디플리에 | diffluer@naver.com | 1a23ea1347aa2669 | 1a23ea1347aa2669 | 2026-12-04T10:18:02+09:00 |
| 54 | 몽샤플라워샵 | ghddus195@naver.com | 1a23ea142c012d46 | 1a23ea142c012d46 | 2026-12-04T10:18:05+09:00 |
| 55 | 자몽드 | jamonde1215@naver.com | 1a23ea1500a91863 | 1a23ea1500a91863 | 2026-12-04T10:18:09+09:00 |
| 56 | 끌레망스플라워 | namplus@naver.com | 1a23ea15ee4b726a | 1a23ea15ee4b726a | 2026-12-04T10:18:12+09:00 |
| 57 | 베르세종 | bellesaison_studio@naver.com | 1a23ea16cb3fc138 | 1a23ea16cb3fc138 | 2026-12-04T10:18:16+09:00 |
| 58 | 봄뜰화원 | you_dkfma@naver.com | 1a23ea17a610d648 | 1a23ea17a610d648 | 2026-12-04T10:18:19+09:00 |
| 59 | 채화 | chaehwa_flower@naver.com | 1a23ea1883d0d6dc | 1a23ea1883d0d6dc | 2026-12-04T10:18:23+09:00 |
| 60 | 턴어라운드플랜트 | coffeeplant2023@naver.com | 1a23ea196d280fab | 1a23ea196d280fab | 2026-12-04T10:18:27+09:00 |
| 61 | 핸즈온버드 | handsonbud@naver.com | 1a23ea1a58c1a216 | 1a23ea1a58c1a216 | 2026-12-04T10:18:30+09:00 |
| 62 | 누아블룸 | nuabloom.office@gmail.com | 1a23ea1b22554316 | 1a23ea1b22554316 | 2026-12-04T10:18:34+09:00 |
| 63 | 무채화 | dlals931201@naver.com | 1a23ea1c163d89ca | 1a23ea1c163d89ca | 2026-12-04T10:18:37+09:00 |
| 64 | 피엘피엘 플라워 | plantsplayground@gmail.com | 1a23ea1dcb6bb168 | 1a23ea1dcb6bb168 | 2026-12-04T10:18:45+09:00 |
| 65 | 쎄리스아뜰리에 | ceriseatelier@naver.com | 1a23ea1eaf574000 | 1a23ea1eaf574000 | 2026-12-04T10:18:48+09:00 |
| 66 | 카리스가든홈 | gierszal1010@gmail.com | 1a23ea1f9676b2dc | 1a23ea1f9676b2dc | 2026-12-04T10:18:52+09:00 |
| 67 | 에르데플라워 | erde4286@naver.com | 1a23ea206b538b01 | 1a23ea206b538b01 | 2026-12-04T10:18:55+09:00 |
| 68 | 로 세라믹 클럽 | koseligceramic@naver.com | 1a23ea2150e7e526 | 1a23ea2150e7e526 | 2026-12-04T10:18:59+09:00 |
| 69 | 또딩동 | dingdong.a9ain@gmail.com | 1a23ea2223f357ec | 1a23ea2223f357ec | 2026-12-04T10:19:02+09:00 |
| 70 | 영오크래프트 | youngohcrafts@gmail.com | 1a23ea2317a731df | 1a23ea2317a731df | 2026-12-04T10:19:06+09:00 |
| 71 | 세이모어 | seymourgut@gmail.com | 1a23ea23fd93d431 | 1a23ea23fd93d431 | 2026-12-04T10:19:09+09:00 |
| 72 | 삼작소 스튜디오 | justin.samjakso@gmail.com | 1a23ea24db0f3298 | 1a23ea24db0f3298 | 2026-12-04T10:19:13+09:00 |
| 73 | 웯우드스튜디오 나무반지공방 | wetwoodstudio@naver.com | 1a23ea25b0c0bde0 | 1a23ea25b0c0bde0 | 2026-12-04T10:19:17+09:00 |
| 74 | 서울피스 | jeunhyungjun@naver.com | 1a23ea2697daeb48 | 1a23ea2697daeb48 | 2026-12-04T10:19:20+09:00 |
| 75 | 반지공방8그램 | legwahe@hanmail.net | 1a23ea2766fc1e32 | 1a23ea2766fc1e32 | 2026-12-04T10:19:24+09:00 |

- 누적 발송: 1차 타다도자기공방 1곳 + 2차 10곳 + 3차 1차분 25곳 + 3차 2차분 25곳 + 3차 3차분 25곳 = **86곳** (중복 0)
- 발송 기록 JSON: `projects/pageon/outreach-3-sent-batch3.json`, 발송 목록 `projects/pageon/outreach-3-manifest-batch3.json`

## 답장·회신 (2026-12-04)

- **영오크래프트**(`youngohcrafts@gmail.com`, 3차 3차분 70번) — 2026-12-04 10:28:03 KST 1차 답장 수신. 내용: "선착순 5곳은 0원으로 제작 해주신다고 하셨는데 그 이후로 혹시 추가로 드는 금액은 따로 있을까요? 없다면 진행 해보고싶습니다~^^" (threadId `1a23ea2317a731df`, 수신 messageId `1a23eaa8e3e6f639`)
- 회신 완료: 2026-12-04 10:56:49 KST, 같은 스레드 3번째 메시지로 발송 (messageId `1a23ec4b7a9284d1`, threadId `1a23ea2317a731df`, 박세환 `<03m31daypsf@gmail.com>` → `youngohcrafts@gmail.com`, 제목 `Re: [페이지온] 영오크래프트 원페이지 홈페이지 제안 (선착순 5곳 0원)`)
- 회신 요지: 제작비·월 서버비(호스팅) 모두 무료, 추가 금액 없음(개인 도메인 연결 시에만 도메인 비용) / 0원 조건은 완성 후 페이지온 포트폴리오 사례 등록 1가지 / 진행 시 공방·작품 사진과 페이지 내용(클래스 안내·위치·예약 링크·연락처)을 메일 또는 카카오 오픈채팅으로 요청
- 상태: **답장 온 곳 1곳(영오크래프트), 회신 완료 → 사진·내용 회신 대기 중.** 계약·착수 0곳
- 다음: 영오크래프트가 자료를 보내오면 '아틀리에 결' 구성으로 시안 제작. 2~3일 내 회신 없으면 카카오 오픈채팅으로 후속 연락 검토

## 주의 (기존 발송분)

- 1차분 10번 허니모먼트(`yanghyejin0@gmail.com`)는 2026-12-04 01:35 KST 자로 **Delivery Status Notification (Delay)** 를 받았습니다(원문 헤더 2026-12-03 08:35 -0800). 사유는 `452 4.2.2 The recipient's inbox is out of storage space` — 수신함이 가득 차 일시 지연이며, Gmail이 45시간 뒤(약 12-05 22:35 KST 전후) 자동 재전송을 시도합니다. 최종 실패 시 다시 알림이 옵니다. 스팸 분류가 아니라 수신함 용량 문제이므로, 필요하면 다른 채널(인스타그램)로 안내하는 편이 좋습니다.

---

# 페이지온 3차 영업 — 4차분(76~100번, 주얼리·캔들·향수·뷰티 클래스 / 25곳)

- 발송 계정: 박세환 `<03m31daypsf@gmail.com>`
- 발송 일시: 2026-12-05T10:05:17+09:00 ~ 2026-12-05T10:06:44+09:00 (Asia/Seoul) · 25곳 순차 발송, 건별 2.6초 간격
- 발송 방식: `gog gmail send` (본문 파일 `projects/pageon/outreach-3-bodies/76-*.txt` ~ `100-*.txt`)
- 사전 확인(중복): `in:sent newer_than:7d` 89건의 수신 주소 88개(페이지온 86 + 아이플레이 배터리 문의 2)와 76~100번 25개 주소 대조 → **중복 0건**, 대체 0건
- 사전 확인(조건): 2026-12-05 10:00 KST 기준 답장 1곳(영오크래프트)·계약 0건, 신규 답장 없음 → '선착순 5곳 0원' 문구 유지
- 사전 확인(링크): `https://pageon-kr.netlify.app`, `https://pageon-kr.netlify.app/samples/atelier-gyeol/`, `https://03m31daypsf-eng.github.io/sample-cafe/`, `https://open.kakao.com/o/sER7fwZi` 모두 HTTP 200
- 확인: `in:sent subject:페이지온 newer_than:1d` 오늘 발송 27건(본 25 + 대체 2) 전부 SENT. 76번(에모뜨)·100번(구월)은 메시지를 다시 읽어 수신자·제목·본문 전문 일치 확인
- 반송: 발송 직후 + 약 3분 뒤 두 번 확인 → **신규 반송 0건**. 아래 2건은 발송 직후 하드 반송되어 백업 후보로 대체
- 샘플 배정: 80번 포포에만 '카페, 모퉁이'(선물 포장·제품 판매형), 나머지 24곳은 '아틀리에 결'(클래스·컨설팅·레슨·공방). 본문에 가격·숫자 표기 없음(‘선착순 5곳 0원’ 문구 제외)

| # | 상호 | 받는사람 | messageId | threadId | 발송시각 |
|---|------|----------|-----------|----------|----------|
| 76 | 에모뜨 | lovewmp@naver.com | 1a243bbe23c14b30 | 1a243bbe23c14b30 | 2026-12-05T10:05:17+09:00 |
| 77 | 코모도센트 | comodo_scent@naver.com | 1a243bbf3308a2ac | 1a243bbf3308a2ac | 2026-12-05T10:05:20+09:00 |
| 78 | 화휘수랑 | hwahweesoorang@naver.com | 1a243bc0041e1d75 | 1a243bc0041e1d75 | 2026-12-05T10:05:24+09:00 |
| 79 | 복덩이공방 | hyj9109@hanmail.net | 1a243bc0ee44c4f0 | 1a243bc0ee44c4f0 | 2026-12-05T10:05:28+09:00 |
| 80 | 포포에 | fofoephe@naver.com | 1a243bc1dfb88d3f | 1a243bc1dfb88d3f | 2026-12-05T10:05:31+09:00 |
| 81 | 키키 | kiki-class@naver.com | 1a243bc2b41966e7 | 1a243bc2b41966e7 | 2026-12-05T10:05:35+09:00 |
| 82 | 예사로이 | leesaye78@gmail.com | 1a243bc39bb7a63c | 1a243bc39bb7a63c | 2026-12-05T10:05:39+09:00 |
| 83 | 일상의.소소함 | ysart73@naver.com | 1a243bc484a09d0c | 1a243bc484a09d0c | 2026-12-05T10:05:42+09:00 |
| 84 | 뤼미에르 퍼퓸 연남 | rorimail@naver.com | 1a243bc570f7c2e0 | 1a243bc570f7c2e0 | 2026-12-05T10:05:46+09:00 |
| 85 | 퍼퓸플레이 연남 | ddaeji@gmail.com | 1a243bc6507d5277 | 1a243bc6507d5277 | 2026-12-05T10:05:49+09:00 |
| 86 | 눅 퍼퓨머리 | woni1936@naver.com | 1a243bc73a4d7b28 | 1a243bc73a4d7b28 | 2026-12-05T10:05:53+09:00 |
| 87 | 에덴아트 | 3126lim@hanmail.net | 1a243bc801864b38 | 1a243bc801864b38 | 2026-12-05T10:05:57+09:00 |
| 88 | 빌라드 블랑 | villadeblanc@naver.com | 1a243bc8f2977c96 | 1a243bc8f2977c96 | 2026-12-05T10:06:00+09:00 |
| 89 | 캐씨씨 | odod2002@gmail.com | 1a243bc9c52657e9 | 1a243bc9c52657e9 | 2026-12-05T10:06:04+09:00 |
| 90 | 분칠하는 고양이 | dk-sk@naver.com | 1a243bcab7e685c8 | 1a243bcab7e685c8 | 2026-12-05T10:06:07+09:00 |
| 91 | 무드온메이크업 | mcpie@naver.com | 1a243bcb98e2987c | 1a243bcb98e2987c | 2026-12-05T10:06:11+09:00 |
| 92 | 이미헤어메이크업 | angel5238@naver.com | 1a243bcc730c8910 | 1a243bcc730c8910 | 2026-12-05T10:06:15+09:00 |
| 93 | 블루아워 | blue_h_our@naver.com | 1a243bcd534ffaa2 | 1a243bcd534ffaa2 | 2026-12-05T10:06:18+09:00 |
| 94 | 오프바이브 | pm3x15@naver.com | 1a243bce3611d57a | 1a243bce3611d57a | 2026-12-05T10:06:22+09:00 |
| 95 | 퓨어뷰티 | somi0904@naver.com | 1a243bcf14d385e4 | 1a243bcf14d385e4 | 2026-12-05T10:06:26+09:00 |
| 96 | 플로우바이지아 | yourcolorr@naver.com | 1a243bcfea4ef511 | 1a243bcfea4ef511 | 2026-12-05T10:06:29+09:00 |
| 97 | 모어뷰헤어 | dnwldmwl1010@naver.com | 1a243bd0fad1f82c | 1a243bd0fad1f82c | 2026-12-05T10:06:33+09:00 |
| 98 | 미스케치 | euny0507@naver.com | 1a243bd1c2cb5bb6 | 1a243bd1c2cb5bb6 | 2026-12-05T10:06:36+09:00 |
| 99 | 그아저씨공방 | gogh82@naver.com | 1a243bd2a877715f | 1a243bd2a877715f | 2026-12-05T10:06:40+09:00 |
| 100 | 구월 | seoyoungk27@gmail.com | 1a243bd38fcb2116 | 1a243bd38fcb2116 | 2026-12-05T10:06:44+09:00 |

### 반송 2건 → 백업 후보 대체 발송

| 슬롯 | 원래 상호 | 원래 주소 | 사유 | 대체 상호 | 대체 주소 | messageId | 발송시각 |
|---|---|---|---|---|---|---|---|
| 81 | 키키 | kiki-class@naver.com | 550 주소 없음/수신 불가 (DSN 1a243bc357e5f0d4, 10:05:37) | 몰네븐 | morneven@naver.com | 1a243be92441f728 | 2026-12-05T10:08:13+09:00 |
| 97 | 모어뷰헤어 | dnwldmwl1010@naver.com | 550 주소 없음/수신 불가 (DSN 1a243bd1a801867c, 10:06:36) | 쥬앤유 | mylje219@naver.com | 1a243bea017728db | 2026-12-05T10:08:16+09:00 |

- 대체 근거: `outreach-emails-100.md`의 '백업 후보(반송·거절이 나오면 채우기)' 목록. 두 주소 모두 기발송·기수집 주소와 겹치지 않음 확인. 몰네븐은 공방·클래스(서울 마포구), 쥬앤유는 베이킹 클래스(경기 성남)로 4차분 업종 구성과 맞춰 선택. 두 곳 모두 '아틀리에 결' 샘플로 발송.

- 누적 발송: 1차 타다도자기공방 1곳 + 2차 10곳 + 3차 100곳 = **111곳 도달** (발송 통수 113통 = 위 111곳 + 반송 2건, 중복 0)
- 발송 기록 JSON: `projects/pageon/outreach-3-sent-batch4.json`, 발송 목록 `projects/pageon/outreach-3-manifest-batch4.json`
- 3차 영업 100곳 발송 종료. 다음: 답장·회신 확인(영오크래프트 자료 대기 포함), 2~3일 내 무응답처 카카오 오픈채팅 후속 연락 검토

## 영오크래프트 1차 시안 제작·배포 (2026-12-06)

- 공개 정보(카카오맵·당근 동네업체·네이버 블로그)와 공방 블로그 사진으로 전용 1차 시안 제작: https://pageon-kr.netlify.app/samples/youngoh-crafts/
- 저장소 경로 `samples/youngoh-crafts/`, 커밋 `8acbc89` (main 푸시 완료, 배포 HTTP 200 확인)
- 상태: 사장님께 URL 안내 메일은 **아직 발송하지 않음**(박세환 님 확인 후 결정). 사진·클래스 세부는 사장님 회신 자료로 교체 예정.
- 확인 필요 항목: 운영시간(당근 22:00 / 카카오맵 23:00), 원데이 클래스 소요 시간·정원, 고급 플레이트·달항아리 채색 가격.

### 1차 시안 안내 메일 발송 (2026-12-07 09:07 KST)

- 발송 전 확인: 스레드 `1a23ea2317a731df` 최신 메시지가 2026-12-04 10:56 KST 우리 발송분(`1a23ec4b7a9284d1`)으로, 그 이후 사장님 새 답장 없음 → 승인된 초안 그대로 발송.
- 초안 `r945320916523176782` 생성 → `drafts get`로 받는사람·제목·스레드·본문 원문 일치 확인(개행 외 문자 차이 없음) → `drafts send`.
- 발송 메시지: messageId `1a24dd37e8982e65`, threadId `1a23ea2317a731df`, `SENT` 라벨, 2026-12-07 09:07:15 KST, 받는사람 `youngohcrafts@gmail.com`, 제목 `Re: [페이지온] 영오크래프트 원페이지 홈페이지 제안 (선착순 5곳 0원)`.
- 검증: `in:sent to:youngohcrafts@gmail.com newer_than:2d` 1건 = 위 메시지. 발송 본문에 `https://pageon-kr.netlify.app/samples/youngoh-crafts/` 포함 확인. 시안 페이지 HTTP 200 재확인.
- 상태: 시안 안내 완료 → 사장님의 확인 답변(운영시간·클래스 소요시간/정원·채색 가격·사진) 대기. 15분 감시 `scheduled-actions/✉️-영오크래프트-답장-확인`은 그대로 유지.

## 블루아워 1차 답장 발송 (2026-12-08)

- 상태: 블루아워 정옥새벽 대표원장님 2026-12-08 11:03 답장 수신 → **1차 답장 발송 완료**
- 상호·주소: 블루아워 · `blue_h_our@naver.com` (3차 93번, 최초 발송 messageId `1a243bcd534ffaa2`, 2026-12-05 10:06:18 KST)
- 수신 메일: messageId `1a25363eecfa4e70` (2026-12-08 11:03:05 KST), 문의 내용 = "개인홈페이지 제작 여부 / 결제창 삽입 가능 여부" (서명 이미지 `1.jpeg` 88.9KB 인라인 첨부)
- 발송 전 확인: `thread get 1a243bcd534ffaa2` → 위 수신 메일 이후 새 메시지 없음. 승인된 본문 그대로 발송.
- 초안 `r8182655436556583012` 생성 → `drafts get`로 받는사람 `blue_h_our@naver.com`·제목 `RE: [페이지온] 블루아워 원페이지 홈페이지 제안 (선착순 5곳 0원)`·In-Reply-To `cbf741ee311b1749abc7c6af23a1fb77@cmweb04.nm` 확인, 본문 text/plain 파트를 디코딩해 승인 원문과 문자 단위 대조(차이 0, 인용부 제외) → `drafts send`.
- 발송 메시지: messageId `1a2539201fb6aab7`, threadId `1a243bcd534ffaa2`, `SENT` 라벨, 2026-12-08 11:53:26 KST
- 답변 요지: 단독 원페이지 제작 O, 모바일·PC 대응, 선착순 5곳(포트폴리오 사례 등록 조건) 제작비·월 서버비 0원 / 결제창은 네이버 예약·카카오페이 송금링크·계좌이체·외부 결제링크 버튼 = 추가 비용 없이 가능, 사이트 내 직접 카드결제(PG 가맹 심사) = 기본 범위 외 / 원하는 방식 + 메이크업 사진·메뉴·가격·예약 안내 문구 회신 시 1차 시안 제작
- 수신 메일 읽음 처리: 이미 읽음 상태(UNREAD 라벨 없음) → 별도 `mark-read` 불필요
- 상태: 원장님의 결제 방식 회신 + 제작 자료(사진·메뉴/가격·예약 문구) 대기 → 받는 대로 1차 시안 제작

## 블루아워 중간 시안 안내 메일 발송 (2026-12-08)

- 대상: 블루아워 정옥새벽 대표원장님 · `blue_h_our@naver.com` · threadId `1a243bcd534ffaa2`
- 발송 전 확인: `thread get 1a243bcd534ffaa2` 최신 메시지 = `1a254271504a0413`(2026-12-08 14:35:39 KST, 원장님 무드보드·인스타 계정·가격표 예고 회신). 그 이후 추가 메일 없음 → 승인된 본문 그대로 발송.
- 초안 `r786334439377848710` 생성 → `drafts get`로 받는사람 `blue_h_our@naver.com`, 제목 `RE: [페이지온] 블루아워 원페이지 홈페이지 제안 (선착순 5곳 0원)`, In-Reply-To `eb8eaf68ea9154870893667e9838b93@cmweb05.nm` 확인, text/plain 파트 디코딩 후 승인 원문과 문자 단위 대조(개행 제외 차이 0) → `drafts send`.
- 발송 메시지: messageId `1a25447f2330fbb0`, threadId `1a243bcd534ffaa2`, `SENT` 라벨, 2026-12-08 15:12:10 KST
- 중간 시안 URL: https://pageon-kr.netlify.app/samples/bluehour/ (발송 전 HTTP 200, 페이지 내 화-일 09:00-17:00·와우산로37길 1 가동 2층 표기 확인)
- 수신 메일 `1a254271504a0413` 읽음 상태: UNREAD 라벨 없음(이미 읽음) → 별도 `mark-read` 불필요
- 메일 요지: 무드보드 사진은 색감 참고만 하고 시안에 직접 사용하지 않음(저작권), 사진은 임시 이미지, 요청 자료 3가지(가격표 이미지·실사진·예약/결제 링크 및 운영시간·주소 확인) 요청
- 상태: 원장님의 가격표 이미지·사진·예약 링크 회신 대기 → 자료 받는 대로 시안 교체·완성

## 블루아워 가격표 반영 안내 메일 발송 (2026-12-11 00:06 KST)

- 대상: 블루아워 정옥새벽 대표원장님 · `blue_h_our@naver.com` · threadId `1a260634e22a642a` (원장님이 2026-12-10 23:36:39 KST 새 스레드로 보낸 `블루아워_가격표` 메일에 답장)
- 수신 메일: messageId `1a260634e22a642a`, 본문 "가격표 전달드립니다:)", 가격표 이미지 11장(PNG, IMG_0053~0063) 첨부
- 발송 전 확인: `thread get 1a260634e22a642a` → 원장님 메일 1건 + 작성한 초안 외 새 메시지 없음. 시안 페이지 `https://pageon-kr.netlify.app/samples/bluehour/` HTTP 200 재확인.
- 초안 `r2817666871908306351` 생성(`--no-quote`) → `drafts get`로 받는사람 `blue_h_our@naver.com`·제목 `Re: 블루아워_가격표`·In-Reply-To `<7011a88f113c902fe093066cb3d4d@cmweb02.nm>`·스레드 `1a260634e22a642a` 확인, text/plain 파트 디코딩 후 승인 원문과 문자 단위 대조(개행 CRLF 차이만, 정규화 시 차이 0) → `drafts send`.
- 발송 메시지: messageId `1a2607e41aa181c0`, threadId `1a260634e22a642a`, `SENT` 라벨, 2026-12-11 00:06:56 KST, Message-Id `<CADb+jh_0TQe4L=By_qz4qT6-=U7PTxd_EWZfdMnkTYwpwFXMVg@mail.gmail.com>`
- 발송 후 검증: `in:sent to:blue_h_our@naver.com newer_than:1d` 1건 = 위 메시지. 실제 발송 본문도 재디코딩해 승인 원문과 일치 확인. 반송 메일(`from:mailer-daemon OR from:postmaster newer_than:1d`) 0건.
- 수신 메일 읽음 처리: `mark-read 1a260634e22a642a` → UNREAD 라벨 제거 확인.
- 상태: 가격표 반영 안내 완료 → 원장님의 확인 3가지(기본 영업시간 / 카카오·네이버 예약·결제 링크 / 실제 샵·시술 사진) 회신 대기
