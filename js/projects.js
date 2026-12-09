window.portfolioProjects = [
  {
    id: 'streamwith',
    title: 'StreamWith',
    category: '서비스 기획 · PM · 프론트엔드 개발',
    label: 'SERVICE PLANNING',
    icon: 'collaboration',
    summary: '크리에이터와 영상 편집자가 협업 상대를 찾고 작업 조건을 조율하는 구인구직 플랫폼을 기획했습니다.',
    facts: '2025년 3월 시작 · PM, 서비스 기획, 프론트엔드 개발',
    problem: '크리에이터는 원하는 편집 스타일과 작업 조건을 설명해야 하고, 편집자는 제안만으로 일의 범위를 파악하기 어렵습니다. 두 사람이 서로에게 맞는 상대를 찾고 계약에 이르기까지 필요한 정보를 한곳에서 확인할 수 있도록 기획했습니다.',
    process: [
      '탐색과 연결 과정에는 크리에이터 특화 UI/UX, AI 기반 매칭, 인앱 크레딧 시스템을 기획했습니다.',
      '협업 조건을 정하는 과정에는 1:1 실시간 대화와 표준 계약서 템플릿을, 대금 지급 과정에는 안심 결제 및 에스크로 시스템을 기획했습니다.'
    ],
    processTitle: '서비스 기능 기획',
    role: [
      'PM으로서 협업 과정의 문제를 정의하고 서비스 기능을 기획했습니다. 프론트엔드 개발에도 참여했습니다.'
    ],
    work: [
      '크리에이터와 편집자에게 서비스의 목적과 매칭 방식을 소개하는 랜딩 페이지를 제작했습니다.',
      '교내 상경·공대 창업공모전 우수상(3위)을 수상하고, 연세대학교 창업지원단 지정 A등급 창업팀에 선정됐습니다.'
    ],
    resultTitle: '팀 결과물 및 성과',
    learning: '서비스 기획과 랜딩 페이지 개발을 함께 경험하며, 사용자에게 먼저 설명해야 할 문제와 협업 단계별 기능을 구분하는 법을 배웠습니다.',
    link: { label: '랜딩 페이지 저장소', url: 'https://github.com/hiroshi145009/streamwith-Landing' },
    assets: [{
      type: 'image',
      label: '창업경진대회 폼보드 발췌 · 문제 정의, 앱 이용 흐름, 비즈니스 모델',
      alt: 'StreamWith 창업경진대회 폼보드의 문제 정의, 솔루션, 앱 이용 흐름과 비즈니스 모델',
      url: 'assets/public/streamwith-board.webp'
    }, {
      type: 'image',
      label: '랜딩 페이지에 소개한 AI 매칭 시작 화면',
      alt: 'StreamWith 랜딩 페이지의 AI 매칭 시작 안내 화면',
      url: 'assets/public/streamwith-matching.webp'
    }]
  },
  {
    id: 'blockthon',
    title: 'BLOCKTHON 2026',
    category: '해커톤 기획 및 운영 · 파트너십',
    label: 'EVENT OPERATIONS',
    icon: 'event',
    summary: 'AI × Blockchain 해커톤을 기획하고, 스폰서와 외부 전문가를 연결해 행사를 운영했습니다.',
    problem: 'AI 개발자가 블록체인을 처음 접해도 아이디어를 직접 구현하고 발표할 기회가 필요했습니다. 기술 학습과 팀 개발, 심사를 하나의 행사로 연결했습니다.',
    process: [
      'Sui와 Walrus를 익히는 기술 세션, 온라인 예선, 오프라인 해커톤과 데모데이로 프로그램을 구성했습니다.'
    ],
    role: ['스폰서십 유치와 외부 파트너십 구축, 심사위원 섭외를 맡았습니다. 프로그램을 기획하고 행사 운영에 참여했습니다.'],
    work: ['운영팀은 Sui, Walrus, DSRV, Four Pillars 등과 협업해 총상금 180만 원 규모의 해커톤을 개최했습니다.'],
    learning: '파트너의 기술 세션과 심사위원의 역할을 프로그램에 배치하면서 외부 협업과 행사 운영을 함께 조율하는 경험을 쌓았습니다.',
    link: { label: '공식 웹사이트 방문', url: 'https://blockthon.com/' },
    assets: [{
      type: 'image',
      label: 'BLOCKTHON 2026 참가 안내 포스터',
      alt: '블록블록이 주최한 AI·블록체인 해커톤의 주제와 일정을 담은 포스터',
      url: 'assets/public/blockthon-poster.webp'
    }]
  },
  {
    id: 'locked-in',
    title: 'Locked In',
    category: '서비스 기획 · 프론트엔드 개발',
    label: 'PRODUCT DEVELOPMENT',
    icon: 'layers',
    summary: '블록체인 기반 챌린지 서비스에서 참가 현황, 진행 상태, 보상과 환급 정보를 보여주는 화면을 개발했습니다.',
    problem: '보상이 걸린 챌린지에서는 참가자가 현재 상태와 목표 달성 후 받을 금액을 이해해야 합니다. 목표 달성과 경제적 보상을 연결하는 과정을 화면에 담았습니다.',
    process: ['참가자 현황, 챌린지 진행 상태, 보상 및 환급 정보를 기준으로 프론트엔드 화면을 구성했습니다.'],
    role: ['Visual Studio Code와 Codex를 활용해 React·TypeScript로 챌린지 화면을 개발했습니다.'],
    work: ['팀은 목표 달성과 보상을 결합한 블록체인 기반 챌린지 서비스를 개발하고 프로젝트 발표 자료를 제작했습니다.'],
    learning: '사용자가 읽을 수 있는 상태 정보로 보상 구조를 표현하는 방법을 익혔습니다. 개발 과정에서 AI 에이전트와 Walrus의 분산형 데이터 저장 방식도 학습했습니다.',
    link: { label: '프로젝트 발표 자료', url: 'https://github.com/hiroshi145009/locked-in-deck' },
    assets: []
  },
  {
    id: 'tradenyang',
    title: 'TradeNyang (매매냥이)',
    category: 'AI 에이전트 · MCP 서버 · 대시보드 개발',
    label: 'AI AGENT DEVELOPMENT',
    icon: 'steps',
    summary: 'HSKSwap에서 AI 에이전트의 예측 성과에 따라 거래 한도를 조정하는 프로젝트입니다. MCP 서버와 한국어 대시보드 개발을 맡았습니다.',
    facts: 'HSK Chain Horizon Hackathon · AI Agent Trading 트랙',
    problem: '같은 토큰을 같은 수량만큼 바꿔도 유동성 풀마다 수수료와 예상 수령량이 다릅니다. 사용자가 지갑을 연결하기 전에 견적을 비교하고, 에이전트가 거래를 보류한 이유도 확인할 수 있도록 했습니다.',
    process: [
      'HashKey 메인넷의 같은 블록에서 여러 풀의 교환 견적을 조회해 예상 수령량과 가격 충격을 비교했습니다.',
      'MCP 서버를 통해 Claude와 Codex에서 조회 기능을 호출하도록 연결했습니다. 지갑별 인증을 거친 거래 초안에는 잔액, 허용 수량, 견적 유효 시간을 확인하는 절차를 뒀습니다.'
    ],
    role: ['매매냥이 서버와 한국어 대시보드 개발을 맡았습니다. 대시보드에는 풀 검색과 견적 조회, 금고 상태와 과거 예측 기록을 살펴보는 화면을 구현했습니다.'],
    work: [
      '팀은 분석 도구와 공정(Gongjeong) 금고를 연결했습니다. 팀원이 개발한 금고는 에이전트의 가격 예측을 기준선과 비교해 거래 한도를 조정합니다.',
      '서버에서 만드는 거래 초안은 지갑 서명 전에 종료됩니다. 해커톤 제출 시점에 금고는 로컬 체인과 메인넷 포크에서 검증했고, 실제 메인넷 배포는 후속 단계로 남겼습니다.'
    ],
    resultTitle: '팀 결과물과 검증 범위',
    learning: '실제 풀을 조회해 유동성과 거래 규모에 따라 견적이 달라지는 것을 확인했습니다. 예상 수령량과 함께 조회 블록을 표시해 사용자가 견적의 기준 시점을 알 수 있게 했습니다.',
    link: { label: 'GitHub 저장소', url: 'https://github.com/hiroshi145009/tradenyang' },
    assets: []
  },
  {
    id: 'onboarding',
    title: 'Blockchain Onboarding Program',
    category: '사용자 경험 · 교육 콘텐츠 기획',
    label: 'USER ONBOARDING',
    icon: 'steps',
    summary: '블록체인을 처음 접하는 신입 부원을 위해 지갑 생성부터 서비스 이용까지 단계별 교육을 설계했습니다.',
    problem: '지갑이 없는 신입 부원에게는 거래소나 예치 서비스부터 설명하면 첫 실습부터 막힐 수 있습니다. 각 실습에서 익힌 내용을 다음 실습에 쓸 수 있게 순서를 정했습니다.',
    process: ['지갑 생성 → 자산 이동 → 탈중앙화 거래소 이용 → 예치 및 대출 서비스 체험 순으로 실습을 구성했습니다.'],
    role: ['BlockBlock 8·9기 회장으로서 신입 부원의 배경지식을 고려해 이론과 실습을 분리하고 교육 커리큘럼을 기획했습니다.'],
    work: ['신입 부원이 블록체인의 개념과 서비스 사용 절차를 함께 익힐 수 있도록 BlockBlock의 온보딩 프로그램을 구성했습니다.'],
    resultTitle: '프로그램 결과물',
    learning: '교육을 설계할 때 먼저 알아야 할 개념과 사용자가 실제로 수행할 행동을 짝지어 보는 방법을 익혔습니다.',
    assets: []
  },
  {
    id: 'cart-robot',
    title: 'Shopping Cart Retrieval Robot',
    category: '기계공학 창의설계 · 자율주행 시제품',
    label: 'ENGINEERING PROTOTYPE',
    icon: 'robot',
    summary: '주차장에 흩어진 쇼핑카트를 찾아 반납하는 로봇 카트리버(CARTRIEVER)를 팀으로 제작했습니다. 시연에서 카트 두 대를 차례로 운반해 보관대에 겹쳐 넣었습니다.',
    facts: '연세대학교 기계공학과 창의설계 팀 프로젝트',
    problem: '대형마트 주차장을 관찰해 보니 카트 보관대가 여러 곳 있어도 차량 사이에 카트가 남았습니다. 직원이 주차장을 돌며 한 대씩 모으는 작업을 줄이기 위해, 카트를 찾는 순간부터 보관대에 겹쳐 넣을 때까지를 하나의 회수 과정으로 설계했습니다.',
    processTitle: '탐색부터 반납까지의 설계',
    process: [
      '상단 카메라로 카트의 마커를 찾습니다. 마커가 보이지 않으면 라이다로 네 바퀴의 사다리꼴 배치를 찾고, 카메라로 손잡이 방향을 확인해 카트 뒤로 접근합니다.',
      '카트 뒷다리를 실측해 경사진 가이드를 3D 프린터로 제작했습니다. 로봇이 중심에서 조금 벗어나 접근해도 가이드가 각 뒷다리를 전자석으로 유도합니다.',
      '카트를 붙인 뒤에는 길어진 차체를 기준으로 경로를 계산합니다. 보관대에 카트를 한 대 넣을 때마다 다음 카트의 삽입 위치를 약 16cm씩 뒤로 옮깁니다.'
    ],
    role: ['창의설계 팀원으로 참여해 실제 주차장에서 사용할 때의 조건과 상용화를 위한 개선 방향을 검토했습니다.'],
    resultTitle: '팀 시연 및 결과물',
    work: [
      '실물 시제품이 서로 떨어져 있던 카트 두 대를 각각 찾아 결합하고 스테이션까지 운반한 뒤 차례로 겹쳐 넣는 동작을 확인했습니다.',
      '운영자는 휴대폰 브라우저에서 로봇의 위치와 작동 상태, 스테이션에 반납한 카트 수를 확인할 수 있습니다.'
    ],
    learning: '카트를 붙이고 나면 빈 로봇이 지나갈 수 있던 코너도 돌기 어려워집니다. 주차장 적용을 검토하며 카트를 결합한 상태의 회전 반경까지 고려해야 한다는 점을 배웠습니다. 제자리 회전이 가능한 구동 방식은 팀의 후속 설계 과제로 남겼습니다.',
    assets: [
      { type: 'image', label: '카트리버 실물 시제품', alt: '외장 패널과 전방에 돌출된 두 가이드가 보이는 카트리버 시제품', url: 'assets/public/cart-robot-prototype.webp' },
      { type: 'image', label: '카트 뒷다리를 유도하는 고정형 전자석 결합부', alt: '카트 뒷다리가 로봇의 3D 프린팅 가이드에 맞물린 모습', url: 'assets/public/cart-robot-coupling.webp' },
      { type: 'image', label: '차체와 전방 결합부의 조립 구조도', alt: '카트리버의 2층 프레임, 바퀴, 센서와 전방 결합부의 배치를 나타낸 도면', url: 'assets/public/cart-robot-drawing.webp' }
    ]
  },
  {
    id: 'research',
    title: 'Service & Market Research',
    category: '경쟁 서비스 · 비즈니스 모델 분석',
    label: 'SERVICE RESEARCH',
    icon: 'research',
    summary: '국내외 디지털 자산 서비스를 직접 비교하며 기술 구조와 이용 절차, 수수료가 사용자 경험에 미치는 영향을 살펴봤습니다.',
    problem: '자산을 교환한다는 목적이 같아도 서비스마다 사용자가 밟는 절차와 부담하는 비용이 다릅니다. 이 차이가 기술과 비즈니스 모델에서 어떻게 생기는지 조사했습니다.',
    process: ['중앙화 거래소와 탈중앙화 거래소를 기능, 이용 절차, 수수료 구조, 사용자 경험이라는 공통 기준으로 비교했습니다.'],
    role: ['국내외 서비스를 비교하고 해외 공식 기술 문서와 리서치 자료를 찾아 기술과 시장을 조사했습니다. AI 에이전트, 스테이블코인, 디지털 자산 서비스의 동향도 살펴봤습니다.'],
    work: ['거래소의 기능과 이용 절차를 수수료 구조와 함께 검토해 기술적 특징과 비즈니스 모델의 차이를 정리했습니다.'],
    resultTitle: '분석 결과',
    learning: '기능 차이를 설명할 때 이용자의 실제 절차와 비용을 함께 비교하는 방법을 익혔습니다.',
    assets: []
  }
];
