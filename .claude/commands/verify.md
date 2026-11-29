---
description: 타입·린트·포맷·단위 테스트와 E2E를 차례로 돌리고 실패 원인을 고친다
---

1. `yarn verify`를 실행한다.
2. 실패하면 출력에서 원인을 찾아 고치고 다시 실행한다. 규칙을 끄거나 테스트를 건너뛰지 않는다.
3. `src/features/**/components`, `src/shared/ui`, `src/app` 아래 파일이 바뀌었으면 `yarn e2e`도 실행한다.
4. 마지막에 통과한 검사와 고친 내용을 한 문단으로 보고한다.
