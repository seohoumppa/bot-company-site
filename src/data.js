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

// 루피의 이미지가 오면 경로만 채우면 된다. 비어 있으면 SVG 일러스트가 보인다.
export const HERO_IMAGE = null; // 예: './assets/hero.png'
export const HERO_IMAGE_ALT = '';
export const AVATARS = {}; // 예: {에디: './assets/avatars/eddy.png'}
