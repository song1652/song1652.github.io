# 송경진 | QA Engineer

**기획 단계부터 출시까지, 제품의 전 과정에서 품질을 설계합니다.**

디지털 헬스케어·데이터 플랫폼·핀테크 제품을 검증해 왔습니다. 기획·개발팀과 검증 기준을 맞추고, 회귀 테스트를 자동화하며, 팀이 함께 쓸 수 있는 QA 절차를 정리했습니다.

**[웹 포트폴리오 보기 ↗](https://song1652.github.io/)** · [제가 일하는 방식](https://song1652.github.io/approach/) · [경력과 제품 경험](https://song1652.github.io/portfolio/)

## 제품별 주요 기여와 성과

| 제품 | 담당 업무 | 주요 성과 |
| --- | --- | --- |
| [Flexum](https://song1652.github.io/portfolio/#case-flexum) | 5명 규모 제품팀에서 PM·QA를 맡아 검진 앱 기능과 앱 서버를 통한 Windows PC 결과 전송을 검증했습니다. | 사용자 조사 결과를 업데이트 우선순위에 반영하면서 검진부터 결과 전송까지 검증 범위를 유지했습니다. |
| [MORA RTM/REHAB](https://song1652.github.io/portfolio/#case-mora) | 기획 단계부터 운영·처방용 관리자 웹과 사용자 앱을 검증하고 공통 회귀 테스트를 자동화했습니다. | 추가 QA 인력 없이 자사 제품과 화이트라벨 제품의 출시 검증을 병행했습니다. |
| [MORA Cure](https://song1652.github.io/portfolio/#case-cure) | 기획 단계부터 관리자 웹과 사용자 앱을 테스트하고 주차별 환자 데이터를 검증했습니다. | QA 산출물 보완과 재제출을 통해 프로젝트의 임상 승인에 기여했습니다. |
| [DATUMO](https://song1652.github.io/portfolio/#case-datumo) | 웹 기능을 검증하고 백엔드 개발자와 수십만 건의 데이터를 업로드했습니다. | 최대 처리 규모와 운영에 적정한 규모를 판단할 근거를 마련했습니다. |
| [캐시미션](https://song1652.github.io/portfolio/#case-cash) | 웹·Android·iOS·관리자 웹의 기능·통합·회귀 테스트를 수행했습니다. | 공통 테스트 환경과 재사용할 문서를 마련해 팀원이 같은 기준으로 검증할 수 있게 했습니다. |

## 팀의 QA 운영

- **에버엑스**에서 QA 2명이 제품 3개를 검증하는 동안 스쿼드별 검증 범위와 일정을 조율했습니다. 팀이 4명으로 확대되면서 제품별 역할, 테스트 케이스 관리 기준과 온보딩 문서를 정리했습니다.
- **셀렉트스타**에서 개발 리더들과 스프린트에 맞춘 배포 주기를 정하고, 단계별 검증 절차와 산출물을 정의했습니다.

## AI와 테스트 자동화

Flexum에서는 Figma MCP로 테스트 케이스 초안을 만들고, 제품 로직과 결과지 생성 과정은 직접 확인해 검증 항목을 보완했습니다. 개인 프로젝트에서는 테스트 케이스 검토, 실행, 실패 기록 확인, Jira 등록을 연결하는 도구를 개발하고 있습니다.

- [웹 QA 도구 · Playwright와 pytest](https://github.com/song1652/qa-native-fixed)
- [앱 QA 도구 · Appium과 pytest](https://github.com/song1652/qa-native-app)

## 경험에서 정리한 QA 원칙


- [업데이트에도 유지되는 UI 식별자의 중요성](https://song1652.github.io/notes/ui-testability/) — XPath가 변경되는 문제를 개발팀과 고유 ID 적용으로 개선하고, 업데이트 후에도 자동화가 정상 동작하는지 확인했습니다.
- [AI 테스트 설계는 충분한 맥락에서 시작됩니다](https://song1652.github.io/notes/ai-test-context/) — Figma만으로 작성한 초안의 한계를 경험한 뒤, PRD·정책·관련 문서까지 제공해 테스트 케이스의 판단 근거를 전달한다는 원칙을 세웠습니다.
