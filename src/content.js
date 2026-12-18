export const content = {
  brand: '쏙박스',
  navigationLabel: '주요 섹션',
  nav: [
    { label: '불편 공감', href: '#pain-point' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '이런 분께', href: '#for-who' },
    { label: '오픈 알림', href: '#open-notice' },
  ],
  hero: {
    eyebrow: '택배 상자 수거 서비스',
    title: '택배 상자, 사진 한 장으로',
    titleHighlight: '수거 신청',
    description:
      '문 앞 상자 사진을 올리면 쏙박스가 지역 수거 파트너와 연결해 드려요.',
    button: '대기자 등록하기',
  },
  painPoint: {
    title: '택배 상자, 버리는 일도 번거로우니까',
    description:
      '테이프를 떼고, 상자를 접고, 분리배출하는 일까지. 쌓이는 택배 상자 정리를 덜어드릴게요.',
    items: ['테이프 떼기', '상자 접기', '분리배출하기'],
  },
  howItWorks: {
    title: '쏙박스 이용 방법은 간단해요',
    steps: [
      {
        title: '상자 사진 올리기',
        description: '문 앞 택배 상자 사진을 등록해요.',
      },
      {
        title: '수거 파트너 연결하기',
        description: '쏙박스가 지역 수거 파트너와 연결해요.',
      },
      {
        title: '수거와 정리 맡기기',
        description: '연결된 파트너가 상자를 수거하고 정리해요.',
      },
    ],
  },
  faq: {
    title: '자주 묻는 질문',
    items: [
      {
        question: '어떤 상자를 수거할 수 있나요?',
        answer:
          '택배 상자와 같은 재활용 가능한 종이 상자라면 수거 신청할 수 있어요.',
      },
      {
        question: '수거 신청은 어떻게 하나요?',
        answer:
          '문 앞 택배 상자 사진을 올리면 쏙박스가 지역 수거 파트너와 연결해 드려요.',
      },
      {
        question: '수거 비용은 얼마인가요?',
        answer:
          '오픈 후 수거 지역과 상자 상태에 따라 비용을 안내해 드릴 예정이에요.',
      },
    ],
  },
  forWho: {
    title: '택배 상자가 자주 생긴다면',
    cards: [
      {
        title: '1인 가구',
        description: '혼자 처리하기 번거로운 택배 상자',
      },
      {
        title: '직장인',
        description: '바쁜 일상 속 미뤄지는 상자 정리',
      },
      {
        title: '온라인 쇼핑몰 운영자',
        description: '꾸준히 생기는 택배 상자',
      },
    ],
  },
  openNotice: {
    title: '쏙박스 오픈 소식을 받아보세요',
    description: '이메일을 남기고 쏙박스의 오픈 알림을 신청하세요.',
  },
  waitlist: {
    title: '쏙박스 대기자 등록',
    description: '오픈 소식을 가장 먼저 받아보세요.',
    label: '이메일 주소',
    placeholder: 'example@email.com',
    button: '등록하기',
    error: '올바른 이메일 형식을 입력해 주세요.',
    done: '대기자 등록이 완료되었습니다.',
    storageError: '이 브라우저에 등록 정보를 저장하지 못했어요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: '쏙박스',
}
