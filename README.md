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
| `script.js` | 모바일 메뉴, 등장 효과, 요금→폼 연결, 문의 요약·메일·복사 |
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

이 사이트는 서버가 없는 정적 페이지입니다. 그래서 **"전송 완료"라고 거짓으로 알리지 않습니다.** 제출하면:

1. 입력값을 검사하고(필수 4개), 비어 있으면 어떤 항목인지 알려 줍니다.
2. 입력 내용을 아래 형식으로 정리해 화면에 보여 줍니다.

```
[페이지온 제작 문의]

매장·브랜드명 : 카페 모퉁이
업종 : 카페 · 베이커리
희망 플랜 : 라이트 (79,000원)
연락처 : 010-0000-0000
요청사항 : 없음
```

3. 두 가지 전달 방법을 제공합니다.
   - **메일 앱으로 보내기** — `mailto:03m31daypsf@gmail.com` 으로 제목·본문이 채워진 메일을 엽니다.
   - **내용 한 번에 복사** — 클립보드에 복사해 카톡·문자에 붙여넣을 수 있습니다(복사가 막힌 브라우저에서는 직접 선택 안내).

### 나중에 Formspree 등을 붙일 때

`script.js` 의 제출 처리부( `form.addEventListener("submit", ...)` )에서 요약문(`summaryText`)을 만든 뒤, 아래처럼 바꾸면 됩니다. 화면 문구("아직 자동 접수 서버가 연결되지 않아…")도 함께 고쳐 주세요.

```js
fetch("https://formspree.io/f/여기에_폼_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify({ shop, category, plan, contact, memo })
}).then(function (res) {
  if (!res.ok) throw new Error("send failed");
  // 성공했을 때만 "접수되었습니다"를 보여 줍니다.
}).catch(function () {
  // 실패하면 메일/복사 안내를 그대로 남깁니다.
});
```

## 아직 채워야 할 것 (배포 전 체크리스트)

| 항목 | 현재 상태 | 바꿀 곳 |
| --- | --- | --- |
| 카카오톡 1:1 오픈채팅 URL | **연결 완료** — https://open.kakao.com/o/sER7fwZi (`#kakao-btn` 이 `<a href>`, 새 탭) | 오픈채팅방을 새로 만들면 `index.html` 의 `#kakao-btn` `href` 만 교체 |
| 문의 이메일 | `03m31daypsf@gmail.com` (임시) | `index.html` 의 `mailto:` 2곳, `script.js` 의 `mailto:` 1곳, 푸터 |
| 자동 접수 | 없음(메일·복사 방식) | 위 Formspree 항목 참고 |
| 요금·특가 조건 | 0원 / 79,000원 / 149,000원, 선착순 5곳 | `index.html` 요금 섹션 — 가격이 바뀌면 `script.js` 의 `PLAN_VALUES` 와 라디오 `value` 도 같이 수정 |
| 라이브 샘플 링크 | https://03m31daypsf-eng.github.io/sample-cafe/ | 히어로 버튼, 포트폴리오 카드(3곳) |
| 사업자 정보 | 없음 | 실제 판매를 시작하면 푸터에 상호·연락처·(해당 시)사업자등록번호 표기 |
| 2호 샘플 | "다음 사례" 자리 카드 | 포트폴리오 섹션에 카드 하나 추가하고 자리 카드는 삭제 |

## 배포

GitHub Pages 기준(샘플 `sample-cafe`와 같은 방식):

```bash
cd projects/pageon
git init && git add . && git commit -m "페이지온 메인 페이지"
git remote add origin https://github.com/03m31daypsf-eng/pageon.git
git push -u origin main
```

저장소 Settings → Pages 에서 `main` / root 를 선택하면 `https://03m31daypsf-eng.github.io/pageon/` 로 열립니다.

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
- 폼: 빈 제출 시 4개 항목 안내 → 정상 입력 시 요약 생성, mailto 링크 생성, 클립보드 복사 일치 확인
- 카톡 버튼: `<a>` · href `https://open.kakao.com/o/sER7fwZi` · `target="_blank"` · `rel="noopener"`, "준비 중" 안내·`연결 예정` 태그 제거 확인
- 키보드 포커스 링, 스킵 링크, `prefers-reduced-motion` 대응 포함
