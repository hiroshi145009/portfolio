(() => {
  const groups = [
    {
      title: 'AI & AX',
      tools: [
        ['ChatGPT', '서비스 기획 · 리서치', 'openai.svg'],
        ['OpenAI Codex', 'Locked In 코드 작성 · 디버깅', 'codex.svg'],
        ['Genspark', '포트폴리오 웹사이트 제작', 'genspark.svg'],
        ['Midjourney', 'AI 이미지 생성 학습', 'midjourney.svg']
      ]
    },
    {
      title: 'Development',
      wide: true,
      tools: [
        ['Visual Studio Code', '프론트엔드 개발 환경', 'vscode.svg'],
        ['Git', '소스 코드 변경 이력 관리', 'git.svg'],
        ['GitHub', '프로젝트 저장소 · 자료 공유', 'github.svg'],
        ['React', 'Locked In 사용자 화면 개발', 'react.svg'],
        ['TypeScript', '타입을 활용한 화면 로직 구현', 'typescript.svg'],
        ['JavaScript', '웹 인터랙션 구현', 'javascript.svg'],
        ['HTML5', '웹 페이지 콘텐츠 구조화', 'html5.svg'],
        ['CSS3', '반응형 화면 구성', 'css3.svg'],
        ['Node.js', '자바스크립트 개발 환경 구성', 'nodejs.svg'],
        ['Vite', '프론트엔드 미리보기 · 빌드', 'vitejs.svg']
      ]
    },
    {
      title: 'Product & Design',
      tools: [
        ['Figma', 'UI/UX 기획 · 프로토타이핑', 'figma.svg'],
        ['Notion', '서비스 기획 · 온보딩 문서 정리', 'notion.svg']
      ]
    },
    {
      title: 'Data & Research',
      tools: [
        ['Microsoft Excel', '시장 조사 · 경쟁 서비스와 수익 모델 비교', 'microsoftexcel.svg'],
        ['Dune Analytics', '블록체인 온체인 데이터 분석', 'dune.png']
      ]
    },
    {
      title: 'Documentation & Content',
      tools: [
        ['Microsoft PowerPoint', '발표 자료 · 교육 콘텐츠 제작', 'microsoftpowerpoint.svg'],
        ['CapCut', '영상 편집', 'capcut.png']
      ]
    },
    {
      title: 'Blockchain & Engineering',
      tools: [
        ['Sui', '블록체인 서비스 구조 학습', 'sui.svg'],
        ['Walrus', '분산형 데이터 저장 기술 학습', 'walrus.png'],
        ['Arduino', '로봇 시스템 설계 · 제작', 'arduino.svg']
      ]
    },
    {
      title: 'Leadership & Communication',
      wide: true,
      tools: [
        ['프로젝트 관리', 'StreamWith PM · 서비스 기획'],
        ['외부 파트너십 구축', '기업 · 블록체인 커뮤니티 협업'],
        ['스폰서십 유치', 'BLOCKTHON 해커톤 후원 유치'],
        ['조직 운영', 'BlockBlock 회장 · 팀 운영'],
        ['영어 커뮤니케이션', '한미 장병 간 의사소통 · 통역'],
        ['다문화 환경에서의 협업', 'KATUSA 선임병 · 조직 내 의견 조율']
      ]
    }
  ];

  const grid = document.querySelector('#skills .skill-grid');
  if (!grid) return;

  for (const group of groups) {
    const card = document.createElement('article');
    if (group.wide) card.classList.add('skill-wide');
    const heading = document.createElement('h3');
    heading.textContent = group.title;
    const list = document.createElement('ul');
    list.className = 'tool-list';

    for (const [name, purpose, icon] of group.tools) {
      const item = document.createElement('li');
      if (icon) {
        const image = document.createElement('img');
        image.src = 'assets/icons/' + icon;
        image.alt = '';
        image.width = image.height = 24;
        image.loading = 'lazy';
        item.append(image);
      }
      const copy = document.createElement('div');
      const label = document.createElement('strong');
      label.textContent = name;
      const detail = document.createElement('span');
      detail.textContent = purpose;
      copy.append(label, detail);
      item.append(copy);
      list.append(item);
    }
    card.append(heading, list);
    grid.append(card);
  }
})();
