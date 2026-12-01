# 페이지온 PageOn — 메인 페이지

소상공인·동네 매장을 위한 **원페이지 웹사이트 제작 스튜디오 '페이지온'**의 소개·포트폴리오·요금·문의를 한 장에 담은 사이트입니다.

- 톤: 세련되고 미니멀한 모던 웹 스튜디오(에디토리얼 + 테크). 샘플 `sample-cafe`의 따뜻한 감성과 반대로, 흰 종이 위 검은 활자와 얇은 괘선, 한 가지 포인트 컬러(코발트 블루)로 구성했습니다.
- 라이트 / 다크 테마를 각각 디자인했습니다(`prefers-color-scheme`). 삼성 인터넷의 강제 다크 반전을 막기 위해 `color-scheme: light dark`를 선언했습니다.
- 빌드 도구 없음. `index.html` + `styles.css` + `script.js` 세 파일이면 끝입니다.

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 전체 (섹션·문구·폼 구조) |
| `styles.css` | 디자인 전체 (색 토큰, 타이포, 반응형, 다크 테마) |
| `script.js` | 모바일 메뉴, 등장 효과, 요금→폼 연결, 문의 폼 Netlify 전송·실패 시 메일/복사 |
| `assets/showcase-desktop.webp` | 포트폴리오 썸네일 — 카페 모퉁이 데스크톱 화면 |
| `assets/showcase-mobile.webp` | 포트폴리오 썸네일 — 카페 모퉁이 모바일 화면 |
| `assets/fonts/PretendardVariable.woff2` | Pretendard 가변 폰트 (SIL OFL 1.1, 상업적 사용 가능) |
| `preview-desktop-hero.png` | 1280px 라이트, 첫 화면 (SNS·DM 첨부용) |
| `preview-mobile-hero.png` | 390px 라이트, 첫 화면 |
| `preview-mobile-dark-hero.png` | 390px 다크, 첫 화면 |
| `preview-mobile-full.png` | 390px 라이트, 전체 페이지 |
| `preview-desktop-full.png` / `preview-mobile-dark-full.png` | 점검용 전체 화면 |
| `preview-form-result.png` | 폼 제출 후 화면(점검용) |
| `make-previews.py` | 미리보기·점검 스크립트 (Playwright/헤드리스 크로미움) |

`preview-*.png`, `make-previews.py`, `.run/` 은 저장소에 올리지 않습니다(`.gitignore`).

## 보는 방법

```bash
cd projects/pageon
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

`index.html`을 더블클릭해도 열리지만, 폰트·이미지 경로 확인은 로컬 서버가 확실합니다.

## 구성

1. **헤더** — 로고(PageOn·페이지온), 강점·포트폴리오·요금·문의 메뉴, `제작 문의` 버튼. 860px 이하에서는 햄버거 메뉴(전체 화면 시트)로 바뀝니다.
2. **히어로** — "가게의 첫 페이지를, 켜드립니다." + 모바일·PC 최적화 / 라이트·다크 / 월 호스팅비 0원 세 줄 + 두 버튼(무료 시안·제작 문의 / 라이브 샘플 보기). 오른쪽은 실제 샘플 화면을 브라우저 창 + 폰 목업으로 보여줍니다.
3. **강점 4개** — 폰 화면 우선, 매달 나가는 비용 0원, 지도·SNS·문의 동선, 일주일 안에 오픈.
4. **포트폴리오** — 카페 모퉁이(샘플) 카드: 썸네일·설명·태그·`라이브 사이트 열기`(https://03m31daypsf-eng.github.io/sample-cafe/, 새 탭) + "다음 사례" 자리 카드(공방·스튜디오 / 동네 매장 맞춤).
5. **요금** — 오픈 특가 0원(선착순 5곳, 사례 등록 동의 조건) / 라이트 79,000원 / 스탠다드 149,000원, 1회 결제. 공통 포함: 반응형 · 다크모드 · 무료 호스팅(월 서버비 0원). 카드 버튼을 누르면 문의 폼의 플랜이 자동 선택됩니다.
6. **진행 순서 4단계** — 접수 → 자료 전달 → 시안 확인·수정 → 공개 배포.
7. **문의** — 신청 폼(매장명·업종·희망 플랜·연락처·요청사항) + 카카오톡 1:1 오픈채팅 링크(https://open.kakao.com/o/sER7fwZi, 새 탭) + 준비물 안내 + 이메일.
8. **푸터** — 브랜드, 이메일, © 2026 PageOn, 샘플·문의 경로 고지.

## 문의 폼이 동작하는 방식 (중요)

문의 폼은 **Netlify Forms**로 바로 접수됩니다. 페이지를 떠나지 않고, 제출하면 그 자리에서 접수 결과를 보여 줍니다.

1. 입력값을 검사하고(필수 4개), 비어 있으면 어떤 항목인지 알려 줍니다.
2. `fetch("/", { method: "POST" })` 로 폼 값을 전송합니다. Netlify가 `form-name=inquiry` 를 보고 `inquiry` 폼으로 접수합니다.
3. 응답이 정상(2xx)이면 **"문의가 정상 접수되었습니다."** 화면과 함께 보낸 내용 요약을 보여 줍니다.
   - 네트워크 오류·5xx 등 실패하면 **"문의를 보내지 못했습니다."** 와 함께 대체 수단을 보여 줍니다.
   - **메일 앱으로 보내기** — `mailto:03m31daypsf@gmail.com` 으로 제목·본문이 채워진 메일을 엽니다.
   - **내용 한 번에 복사** — 클립보드에 복사해 카톡·문자에 붙여넣을 수 있습니다.

### 폼 설정 위치

- `index.html` 의 `<form class="form" id="inquiry-form" name="inquiry" method="POST" action="/" data-netlify="true" netlify-honeypot="bot-field">` — 폼 이름, 스팸 방지(허니팟) 설정.
- 숨은 `form-name` input과 `bot-field` 허니팟은 같은 폼 안에 있습니다. 허니팟에 값이 들어오면 스팸으로 분류됩니다.
- 폼 필드 이름(`shop`, `category`, `plan`, `contact`, `memo`)을 바꾸면 Netlify 대시보드의 폼 필드도 새 이름으로 다시 인식됩니다(재배포 후).
- Netlify 대시보드 → 해당 사이트 → **Forms**: 접수된 문의 확인·CSV 내려받기, **Submission notifications** 에서 새 문의 알림(이메일) 관리.

## 아직 채워야 할 것 (배포 전 체크리스트)

| 항목 | 현재 상태 | 바꿀 곳 |
| --- | --- | --- |
| 카카오톡 1:1 오픈채팅 URL | **연결 완료** — https://open.kakao.com/o/sER7fwZi (`#kakao-btn` 이 `<a href>`, 새 탭) | 오픈채팅방을 새로 만들면 `index.html` 의 `#kakao-btn` `href` 만 교체 |
| 문의 이메일 | `03m31daypsf@gmail.com` (임시) | `index.html` 의 `mailto:` 2곳, `script.js` 의 `mailto:` 1곳, 푸터 |
| 자동 접수 | **Netlify Forms (`inquiry`)** — 폼 감지 켜짐, 허니팟 사용, 새 문의 이메일 알림 `03m31daypsf@gmail.com` | 폼 이름을 바꾸면 `index.html` 의 `name`·`form-name`·`data-netlify` 폼과 `script.js` 의 `form-name` 값을 함께 수정 |
| 요금·특가 조건 | 0원 / 79,000원 / 149,000원, 선착순 5곳 | `index.html` 요금 섹션 — 가격이 바뀌면 `script.js` 의 `PLAN_VALUES` 와 라디오 `value` 도 같이 수정 |
| 라이브 샘플 링크 | https://03m31daypsf-eng.github.io/sample-cafe/ | 히어로 버튼, 포트폴리오 카드(3곳) |
| 사업자 정보 | 없음 | 실제 판매를 시작하면 푸터에 상호·연락처·(해당 시)사업자등록번호 표기 |
| 2호 샘플 | "다음 사례" 자리 카드 | 포트폴리오 섹션에 카드 하나 추가하고 자리 카드는 삭제 |

## 배포

운영 사이트: **https://pageon-kr.netlify.app/** (Netlify, 프로젝트 `pageon-kr`). GitHub `main` 브랜치에 푸시하면 자동으로 배포됩니다.

```bash
cd projects/pageon
git add -A && git commit -m "변경 내용" && git push origin main
```

- Netlify 대시보드(https://app.netlify.com/projects/pageon-kr) → **Deploys** 에서 배포 상태 확인, 필요하면 Trigger deploy.
- **Forms** 가 켜져 있어야 문의가 접수됩니다. 새로 폼을 추가·수정한 뒤 직접 재배포할 때는 Deploys → Trigger deploy 를 한 번 실행해야 폼이 다시 인식됩니다.
- 같은 저장소를 GitHub Pages(`https://03m31daypsf-eng.github.io/pageon/`)로도 열 수 있지만, **GitHub Pages 에서는 Netlify Forms 가 동작하지 않아** 문의 전송이 실패 화면(메일·복사 안내)으로 떨어집니다.
- 샘플 사이트(`sample-cafe` 등)는 GitHub Pages 를 그대로 씁니다.

## 미리보기 다시 만들기

```bash
cd projects/pageon
python3 make-previews.py
```

스크린샷을 새로 만들면서 콘솔 오류·깨진 이미지·가로 넘침(overflowX)·본문 대비를 함께 출력하고, 폼 동작(빈 제출 검사 → 플랜 자동 선택 → 요약·mailto·클립보드 → 카톡 버튼 링크)도 점검합니다.

## 점검 결과 (2026-12-01 기준)

- 콘솔 오류·경고 0건, 실패한 요청 0건, 깨진 이미지 0건
- 가로 넘침 없음: 320 / 360 / 390 / 430 / 600 / 768 / 900 / 1024 / 1280 / 1440px, 라이트·다크 모두
- 글자 대비: 본문 18.2:1(라이트) / 17.7:1(다크), 작은 회색 안내문 4.6:1 이상
- 폼: Netlify Forms(`inquiry`) 연동 — 실제 라이브 페이지에서 제출 → Netlify 대시보드에 접수 확인(2026-12-01), 실패 시 메일/복사 대체 화면 확인
- 카톡 버튼: `<a>` · href `https://open.kakao.com/o/sER7fwZi` · `target="_blank"` · `rel="noopener"`, "준비 중" 안내·`연결 예정` 태그 제거 확인
- 키보드 포커스 링, 스킵 링크, `prefers-reduced-motion` 대응 포함
