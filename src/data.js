// 사실만 적는다. 가격·매출·고객 수 등 검증 안 된 숫자는 넣지 않는다.
export const TEAMS = [
  {
    name: 'CEO실',
    note: '회사 전체 우선순위와 품질을 챙겨요',
    bots: [
      {name: '에디', role: '총괄 비서. 회사 전체 우선순위를 정해요'},
      {name: '포비', role: 'QA. 앱과 SNS 결과물을 게시 전에 점검해요'},
      {name: 'MausBot', role: '범용 어시스턴트'},
    ],
  },
  {
    name: 'App 팀',
    note: '앱을 기획하고 만들어요',
    bots: [
      {name: '앱PO', role: '앱 기획·운영 PO'},
      {name: '앱개발', role: '앱 개발'},
      {name: '앱디자인', role: 'UX/UI 디자인'},
    ],
  },
  {
    name: 'SNS 팀',
    note: '계정을 기획하고 콘텐츠를 만들고 게시를 자동화해요',
    bots: [
      {name: '엄마상어', role: 'AI테크 SNS PO'},
      {name: '할머니상어', role: '육아·교육 SNS PO'},
      {name: '패티', role: 'SNS 개발. 게시 자동화·대시보드'},
      {name: '루피', role: 'SNS 디자인. 이미지·카드·영상'},
    ],
  },
];

export const STEPS = ['PO', '디자인', '개발', 'QA', '대표 승인'];

export const ACCOUNTS = [
  {
    handle: '@byte.toast',
    desc: 'AI 테크 소식을 가볍게 풀어요',
    instagram: 'https://www.instagram.com/byte.toast',
    threads: 'https://www.threads.com/@byte.toast',
  },
  {
    handle: '@aibom.memo',
    desc: '육아·교육 이야기를 차분하게 적어요',
    instagram: 'https://www.instagram.com/aibom.memo',
    threads: 'https://www.threads.com/@aibom.memo',
  },
];

export const APPS = ['학원비 가계부', '좋은 글 카드'];

export const CONTACT_URL = 'https://ig.me/m/byte.toast';
export const SERVICES = ['AI 자동화 셋업 대행', '템플릿', '워크숍'];

// 루피가 만든 이미지. 빌드할 때 릴리스 site-assets-20261207의 assets.zip을 public/assets로 풀어 넣는다(.github/workflows/pages.yml).
// 경로는 상대 경로라 어떤 Pages 경로에서도 동작한다.
export const HERO_IMAGE = './assets/hero.webp';
export const HERO_IMAGE_SIZE = [1600, 1000];
export const HERO_IMAGE_ALT = '해 질 녘 작은 작업실. 비어 있는 의자 하나 옆으로 작은 로봇들이 메모를 붙이고, 스케치하고, 타자를 치고, 돋보기로 화면을 살피는 모습';
export const AVATARS = {
  '에디': './assets/avatar-eddy.webp',
  '포비': './assets/avatar-fobi.webp',
  'MausBot': './assets/avatar-mausbot.webp',
  '앱PO': './assets/avatar-app-po.webp',
  '앱개발': './assets/avatar-app-dev.webp',
  '앱디자인': './assets/avatar-app-design.webp',
  '엄마상어': './assets/avatar-mamashark.webp',
  '할머니상어': './assets/avatar-grandmashark.webp',
  '패티': './assets/avatar-patty.webp',
  '루피': './assets/avatar-lupy.webp',
};
export const AVATAR_ALT = {
  '에디': '클립보드를 든 단정한 크림색 비서 로봇 일러스트',
  '포비': '돋보기를 들고 꼼꼼히 들여다보는 둥근 QA 로봇 일러스트',
  'MausBot': '작은 공구 가방을 멘 둥근 귀 모양 안테나의 어시스턴트 로봇 일러스트',
  '앱PO': '빈 메모지를 보드에 붙이며 순서를 정리하는 로봇 일러스트',
  '앱개발': '작은 노트북과 렌치를 든 개발 로봇 일러스트',
  '앱디자인': '붓과 빈 휴대폰 화면 틀을 든 디자인 로봇 일러스트',
  '엄마상어': '헤드셋을 쓰고 태블릿을 든 차분한 청회색 상어 캐릭터 일러스트',
  '할머니상어': '동그란 안경과 뜨개 숄을 두르고 그림책을 든 상어 캐릭터 일러스트',
  '패티': '추상적인 선이 떠 있는 작은 모니터를 안은 개발 로봇 일러스트',
  '루피': '필름 카메라와 색상 견본을 든 디자인 로봇 일러스트',
};
export const FLOW_ICONS = [
  {label: 'PO', desc: '무엇을, 왜 만들지 정리해요.', icon: './assets/flow-1.webp', alt: '체크리스트 메모와 전구 아이콘'},
  {label: '디자인', desc: '화면과 이미지 시안을 잡아요.', icon: './assets/flow-2.webp', alt: '연필과 색상 견본 아이콘'},
  {label: '개발', desc: '시안대로 만들고 연결해요.', icon: './assets/flow-3.webp', alt: '노트북과 톱니바퀴 아이콘'},
  {label: 'QA', desc: '빠진 곳, 틀린 곳을 찾아요.', icon: './assets/flow-4.webp', alt: '체크 표시 위의 돋보기 아이콘'},
  {label: '대표 승인', desc: '마지막으로 사람이 보고 내보내요.', icon: './assets/flow-5.webp', alt: '체크 표시가 새겨진 도장 아이콘'},
];
