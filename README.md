# 송경진 | QA Engineer

**제품의 전 과정에 함께하며 품질을 설계하는 QA 엔지니어 송경진의 포트폴리오입니다.**

디지털 헬스케어·데이터 플랫폼·핀테크 등 다양한 제품에서 수행한 검증 경험과 QA 팀 운영, 자동화 및 AI 활용 경험을 정리했습니다.

### [웹 포트폴리오 보러 가기 ↗](https://song1652.github.io/)

[제품 경험](https://song1652.github.io/portfolio/#work) · [QA 역량](https://song1652.github.io/portfolio/#competencies) · [AI·자동화](https://song1652.github.io/portfolio/#lab) · [팀 기여](https://song1652.github.io/portfolio/#impact) · [QA 원칙](https://song1652.github.io/portfolio/#principles)

## 이 저장소는

포트폴리오 웹사이트의 소스와 GitHub Pages 배포 파일을 관리합니다. HTML·CSS·JavaScript로 구성된 정적 사이트이며, 별도 빌드나 서버 애플리케이션 없이 실행할 수 있습니다.

개인 QA 자동화 도구의 구현 코드는 아래 저장소에서 확인할 수 있습니다.

| 프로젝트 | 주요 구성 | 저장소 |
| --- | --- | --- |
| 웹 QA 도구 | Playwright·pytest 기반 테스트 실행 | [qa-native-fixed](https://github.com/song1652/qa-native-fixed) |
| 앱 QA 도구 | Appium·pytest 기반 테스트 실행 | [qa-native-app](https://github.com/song1652/qa-native-app) |

## 포트폴리오 구성

| 페이지 | 담은 내용 |
| --- | --- |
| [소개](https://song1652.github.io/) | QA 엔지니어로서의 소개와 주요 페이지 안내 |
| [제가 일하는 방식](https://song1652.github.io/approach/) | 기획·디자인·개발·AI 엔지니어와 협업하는 방식, 제품 생애주기에서의 QA 역할 |
| [경력과 제품 경험](https://song1652.github.io/portfolio/) | 경력, 제품별 주요 기여와 결과, QA 역량, AI·자동화, 팀 운영 경험 |
| [UI 식별자 개선 사례](https://song1652.github.io/notes/ui-testability/) | Selenium WebDriver의 XPath 변경 문제를 개발팀과 고유 ID 적용으로 개선한 경험 |
| [AI 기반 TC 작성 원칙](https://song1652.github.io/notes/ai-test-context/) | Figma만으로 TC를 작성했던 경험에서, 요구사항과 정책의 맥락을 함께 제공해야 한다고 정리한 원칙 |

제품 경험은 **Flexum → MORA RTM / REHAB → MORA Cure → DATUMO → 캐시미션** 순서로 구성했습니다. 각 제품의 품질 과제, 주요 기여와 결과를 구분해 볼 수 있습니다.

## 웹사이트 구현

- **HTML / CSS / JavaScript** — 프레임워크와 빌드 도구 없이 구현
- **인터랙션** — 제품별 사례 선택, 자동화 단계별 설명, 스크롤에 따른 메뉴 강조
- **모션** — 화면 진입 효과, QA 역량 카드의 순차 등장, 협업 다이어그램
- **접근성** — 키보드 포커스 표시와 `prefers-reduced-motion` 설정 대응
- **폰트** — 로컬 Noto Sans KR 웹폰트 사용
- **배포** — GitHub Pages, HTTPS

현재 화면은 데스크톱 열람을 중심으로 구성했습니다. 자동화 실행과 Jira 연동에 관한 설명은 개인 프로젝트의 기능을 소개하는 내용이며, 포트폴리오 사이트 자체에서 테스트를 실행하거나 Jira 이슈를 생성하지는 않습니다.

## 로컬에서 실행하기

Python 3와 Git이 설치된 환경에서 다음 명령을 실행합니다.

```sh
git clone https://github.com/song1652/song1652.github.io.git
cd song1652.github.io
python -m http.server 8000 --bind 127.0.0.1
```

Windows에서 `python` 명령을 사용할 수 없다면 `py -m http.server 8000 --bind 127.0.0.1`을 사용합니다.

브라우저에서 **http://127.0.0.1:8000/** 을 엽니다. 수정 후 새로고침하면 변경 사항을 확인할 수 있으며, 서버 종료는 `Ctrl+C`입니다. npm 패키지 설치나 별도 빌드는 필요하지 않습니다.

## 주요 파일

```text
.
├── index.html                  # 첫 소개 화면
├── entry.css                   # 소개 화면 스타일
├── approach/index.html         # 제가 일하는 방식
├── approach.css / approach.js  # 협업 다이어그램과 모션
├── portfolio/index.html        # 경력·제품 경험·QA 역량·팀 기여
├── notes/
│   ├── ui-testability/         # UI 식별자 개선 사례
│   └── ai-test-context/        # AI 기반 TC 작성 원칙
├── style.css / refresh.css     # 공통 스타일과 화면 구성
├── typography.css             # 공통 폰트
├── cases.css / cases.js        # 제품별 사례 선택
├── quality.css / quality.js    # QA 역량 카드와 순차 등장 효과
├── lab.css / lab.js            # AI·자동화 단계별 설명
├── leadership.css             # QA 리더십 영역
├── principles.css              # QA 원칙 요약 카드
├── article.css                 # 상세 사례 글
├── project-links.css           # 개인 프로젝트 저장소 버튼
├── portfolio.js                # 메뉴 강조와 페이지 이동 처리
├── motion.css / motion.js      # 공통 인터랙션과 진입 효과
├── assets/                     # 이미지와 웹폰트, 폰트 라이선스
└── .nojekyll                   # Jekyll 처리 없이 정적 파일 배포
```

페이지 문구는 해당 `index.html`에서 수정합니다. 전체 글꼴은 `typography.css`, 각 영역의 배치와 스타일은 위에 기재한 CSS 파일에서 관리합니다.

## 배포 방법

이 저장소는 `main` 브랜치의 루트 디렉터리를 GitHub Pages 게시 소스로 사용합니다.

1. 파일을 수정하고 로컬에서 화면과 링크를 확인합니다.
2. 변경 사항을 커밋해 `main` 브랜치로 푸시합니다.
3. GitHub의 **Actions**에서 Pages 배포 완료 여부를 확인합니다.
4. [공개 사이트](https://song1652.github.io/)에서 변경 사항을 확인합니다.

```sh
git add <수정한 파일>
git commit -m "Update portfolio"
git push origin main
```

Pages 설정은 **Settings → Pages → Deploy from a branch → main / (root)** 입니다. 이력서·포트폴리오 PDF와 로컬 작업 기록은 공개 배포 파일에 포함하지 않습니다.

## 문의 및 폰트 라이선스

- 이메일: [skj942@nate.com](mailto:skj942@nate.com)
- GitHub: [song1652](https://github.com/song1652)
- 웹폰트 라이선스: [Noto Sans KR OFL](assets/NotoSansKR-OFL.txt), [Noto CJK 라이선스](assets/Noto-CJK-LICENSE.txt)
