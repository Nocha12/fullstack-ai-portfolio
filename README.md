# 양준석 풀스택 AI 포트폴리오

[웹 포트폴리오](https://nocha12.github.io/fullstack-ai-portfolio/) · [A4 PDF](https://nocha12.github.io/fullstack-ai-portfolio/portfolio.pdf)

첫 화면의 점 4,000개는 SONA.AI 시뮬레이션 한 번에 참여한 AI 페르소나의 수를 나타냅니다. 초상 옆의 버튼을 누르면 100개씩 40묶음으로 펼쳐집니다. 프로젝트 제목을 선택하면 담당한 일과 결과, 도표와 예시가 열립니다.

## 로컬에서 확인하기

빌드 없이 `index.html`을 직접 열거나 `npm run serve`로 [로컬 서버](http://localhost:4173/)를 실행합니다. 웹 글꼴과 그림은 모두 `assets/`에 있습니다. 스크립트를 끈 브라우저에서도 프로필 사진과 프로젝트를 볼 수 있습니다.

`#ikms`, `#ezon`, `#secuops`, `#calpas`, `#geni`, `#essay`, `#news`, `#sona`로 개별 프로젝트를 공유할 수 있습니다. 논문은 [연구 섹션](https://nocha12.github.io/fullstack-ai-portfolio/#research)에 있습니다.

## PDF 갱신

상단의 PDF 버튼은 미리 만든 5쪽 문서를 내려받습니다. 하단의 전체 인쇄는 열려 있는 항목을 기억하고 인쇄할 동안만 모든 프로젝트를 펼칩니다.

배포용 파일을 다시 만들려면 Google Chrome과 uv를 설치한 환경에서 다음을 실행합니다.

```sh
uv run tools/export_pdf.py
npm test
```

생성 도구는 한글과 라틴 글꼴을 문서에 포함하고, 목차와 외부 링크를 검사한 뒤 `portfolio.pdf`와 `verification/portfolio.pdf`를 함께 갱신합니다. 본문을 수정할 때 글꼴에 필요한 한글이 들어 있는지, 5쪽의 페이지 구분과 그림이 유지되는지 확인합니다.

## GitHub Pages 배포

GitHub Pages는 `main` 브랜치의 루트를 제공합니다. 원본 HTML, CSS, JavaScript, 이미지, 글꼴과 PDF가 한 번에 반영되도록 검수한 변경을 함께 병합합니다. 배포 후 공개 주소에서 PDF 다운로드와 프로젝트 바로가기를 확인합니다. `verification/`에는 데스크톱과 모바일 화면 예시를 보관합니다.

한글 글꼴은 Pretendard의 이름을 변경한 부분 집합입니다. 라틴 글꼴은 Schibsted Grotesk입니다. 두 글꼴의 라이선스는 `assets/fonts/`에서 확인할 수 있습니다.
