# 정승준 · Jung seung jun

서비스 기획, 개발, 리서치와 리더십 경험을 소개하는 개인 포트폴리오입니다. 기존 Genspark 정적 사이트의 HTML, CSS, JavaScript를 바탕으로 구성했습니다.

## 구성

- `index.html`에 프로필, 주요 프로젝트, 동아리 및 KATUSA 활동, 수상·교육·어학 이력을 담았습니다.
- `js/projects.js`에서 프로젝트 내용과 공개 링크를 관리합니다. StreamWith는 랜딩 페이지 저장소, Locked In은 발표 자료, BLOCKTHON은 공식 행사 사이트로 연결됩니다.
- `js/main.js`가 프로젝트 상세 보기와 이미지 확대, 모바일 메뉴를 제어합니다.
- `js/skills.js`와 `css/skills.css`가 도구별 활용 및 학습 경험을 표시합니다.
- `assets/public/`에는 포트폴리오 공개용 이미지가 있습니다. TOEIC 증빙은 성적과 시험일 영역만 담은 PNG입니다.
- `assets/icons/`와 `assets/fonts/`에 사이트에서 사용하는 아이콘, 글꼴 및 관련 라이선스를 보관합니다.

## 실행 및 배포

프로젝트 루트에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행하고 브라우저에서 `http://127.0.0.1:8000/`을 엽니다.

GitHub Pages는 `hiroshi145009/portfolio` 저장소의 `main` 브랜치, `/(root)`에서 정적 파일을 제공합니다. 별도의 빌드 단계는 필요하지 않습니다.
