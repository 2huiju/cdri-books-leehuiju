# CERTICOS BOOKS

카카오 책 검색 API로 도서를 검색하고 찜하는 Next.js(App Router) 앱. 요구사항과 설계 배경은 `README.md` 참고.

@AGENTS.md

## 명령

| 명령                     | 용도                                                                                     |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| `yarn dev`               | 개발 서버 (http://localhost:3000)                                                        |
| `yarn verify`            | 타입 검사 → ESLint → Prettier 검사 → Vitest. **작업을 끝냈다고 말하기 전에 반드시 통과** |
| `yarn e2e`               | Playwright(데스크톱·모바일). 빌드 후 3100 포트로 서버를 띄움                             |
| `yarn test path/to/file` | 테스트 파일 하나만 실행                                                                  |

화면을 건드렸으면 `yarn e2e`까지 돌린다. 실패한 검사는 규칙을 끄지 말고 원인을 고친다(`eslint-disable`, `@ts-ignore`, `test.skip` 금지).

## 구조

```
src/app        라우트·레이아웃·Provider·Route Handler. 화면 조립만 하고 로직은 두지 않음
src/features   도메인 단위(books · search · wishlist)
src/shared     어떤 feature도 모르는 공통 계층(ui · layout · hooks · lib · types)
src/test       테스트 설정, 대역(mocks), 픽스처
e2e            Playwright 시나리오
```

의존 방향은 `app → features → shared` 한쪽으로만 흐른다. ESLint `no-restricted-imports`가 강제한다.

- feature 밖에서는 `@/features/<name>`(index.ts)만 import한다. 서버 전용 코드는 `@/features/<name>/server`.
- feature끼리는 `search → books`, `wishlist → books`만 허용한다. 반대 방향이 필요해지면 해당 코드를 `books`나 `shared`로 내린다.
- `shared`에서 `features`·`app`을 import하지 않는다.

feature 안의 폴더는 `api · components · hooks · store · types · utils · constants`로 통일한다.

## 규칙

- **타입**: `interface`·`type`은 컴포넌트 파일에 인라인으로 두지 않고 `types/` 아래 파일에 선언한다. Props도 같다.
- **이름**: 폴더는 camelCase, 컴포넌트 파일은 PascalCase, 그 외 파일은 camelCase.
- **서버 상태**는 TanStack Query(`features/books/api/bookQueries.ts`의 queryOptions), **브라우저에 남길 상태**는 Zustand persist, **검색 조건**은 URL 쿼리. 같은 값을 두 곳에 두지 않는다.
- **카카오 API 키**는 서버에서만 읽는다. `NEXT_PUBLIC_` 접두사를 붙이지 않고, 브라우저는 `/api/books`만 호출한다.
- **스타일**: Tailwind 유틸리티만 쓴다. 색·글자 크기는 `src/app/globals.css`의 `@theme` 토큰(Figma Style 프레임과 1:1)을 쓰고 임의의 hex·px 글자 크기를 새로 만들지 않는다. 클래스 병합은 `cn()`.
- **공통 컴포넌트**: 버튼·아이콘·셀렉트·빈 상태·스켈레톤은 `shared/ui`의 것을 쓴다. 두 feature 이상에서 쓰게 되면 `shared/ui`로 올린다.
- **접근성**: 아이콘만 있는 버튼에는 `aria-label`, 펼침 토글에는 `aria-expanded`, 직접 만든 목록형 위젯에는 role과 키보드 조작을 함께 넣는다.
- **주석**: 코드가 말하지 못하는 이유만 적는다. 한국어, 명사형으로 끝낸다.
- **테스트**: 구현 세부가 아니라 사용자가 보는 결과를 role·이름으로 검증한다. 네트워크는 MSW로 막고, 픽스처는 `src/test/fixtures`의 것을 쓴다. 기능을 바꾸면 같은 커밋에 테스트를 넣는다.

## 커밋

- Conventional Commits, 제목과 본문은 한국어. 제목은 명사형으로 끝낸다(예: `feat: 검색 기록 삭제 기능 추가`).
- 한 커밋에는 한 가지 변경만 담는다. 리팩터링과 동작 변경을 섞지 않는다.
- husky가 커밋 전 lint-staged, 커밋 메시지에 commitlint를 돌린다. `--no-verify`로 건너뛰지 않는다.

## 화면을 고칠 때

시안은 README의 Figma 링크. 치수는 눈대중이 아니라 시안 값을 그대로 옮긴다(본문 폭 960, 목록 행 100, 펼친 행 344, 버튼 115×48 등). 반응형 분기는 `md`(목록 행 가로 배치)와 `lg`(펼친 행 가로 배치) 두 곳이다. 고친 뒤에는 데스크톱(1920)·태블릿(820)·모바일(390) 폭에서 직접 확인한다.
