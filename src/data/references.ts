type ReferenceKind = '법령' | '조례' | '편람·기준' | '공식 서식';

interface Reference {
  title: string;
  category: string;
  kind: ReferenceKind;
  publisher: '국가법령정보센터' | '행정안전부';
  document: string;
  description: string;
  tags: string;
  url: string;
}

const law = (name: string, article: string) => `https://www.law.go.kr/법령/${name.replaceAll(' ', '')}/${article}`;
const rule = (name: string) => `https://www.law.go.kr/행정규칙/${name.replaceAll(' ', '')}`;
const form = (id: number) => `https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110202&flSeq=${id}`;
const lawCenter = '국가법령정보센터';
const travelRule = '공무원 여비 규정';
const leaveRule = '지방공무원 복무규정';
const disclosure = '공공기관의 정보공개에 관한 법률';
const disclosureForms = disclosure + ' 시행규칙';

export const references: Reference[] = [
  {
    title: '근무지 내 국내 출장 시의 여비',
    category: '계약·회계', kind: '법령', publisher: lawCenter,
    document: travelRule + ' 제18조',
    description: '근무지 내 출장의 범위와 출장 시간·공무용 차량 이용에 따른 여비 기준을 확인합니다. 지방공무원은 소속 지자체 조례의 준용 범위도 확인하세요.',
    tags: '출장비 관내 출장 근무지내 공용차 공용 차량 공무용차 4시간 일비 여비정산',
    url: 'https://www.law.go.kr/LSW/lsSideInfoP.do?docCls=jo&joBrNo=00&joNo=0018&lsiSeq=287535&urlMode=lsScJoRltInfoR',
  },
  {
    title: '여비의 결제와 정산',
    category: '계약·회계', kind: '법령', publisher: lawCenter,
    document: travelRule + ' 제8조의2',
    description: '운임·숙박비 결제와 증빙 제출, 정산에 관한 조문입니다.',
    tags: '출장비 관외 출장 교통비 숙박비 카드 영수증 여비정산',
    url: law(travelRule, '제8조의2'),
  },
  {
    title: '금천구 지방공무원 여비 조례',
    category: '계약·회계', kind: '조례', publisher: lawCenter,
    document: '서울특별시 금천구 자치법규',
    description: '금천구 공무원의 출장 여비에 관한 조례입니다. 제2조에서 상시출장과 월액여비를, 조례 본문에서 여비 규정의 준용 범위를 확인할 수 있습니다.',
    tags: '출장비 금천 관내 관외 상시출장 월액여비 출장여비',
    url: 'https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=2033121',
  },
  {
    title: '연가일수와 연가보상비',
    category: '인사·복무', kind: '법령', publisher: lawCenter,
    document: leaveRule + ' 제7조',
    description: '재직기간별 연가일수와 연가보상비에 관한 복무 기준을 확인합니다.',
    tags: '휴가 연차 연가 잔여일수 재직기간 복무',
    url: law(leaveRule, '제7조'),
  },
  {
    title: '연가보상비 지급 기준',
    category: '인사·복무', kind: '법령', publisher: lawCenter,
    document: '지방공무원 수당 등에 관한 규정 제18조의5',
    description: '지급 대상, 월봉급액 기준일, 상반기 지급액과 연말 지급액의 관계를 확인합니다.',
    tags: '연가 휴가 보상 수당 호봉 급여 지급일 봉급액',
    url: law('지방공무원 수당 등에 관한 규정', '제18조의5'),
  },
  {
    title: '지방자치단체 회계관리 기준',
    category: '계약·회계', kind: '편람·기준', publisher: lawCenter,
    document: '지방자치단체 회계관리에 관한 훈령',
    description: '품의 단계에는 본문의 예산집행품의 조문을, 세출예산 집행기준은 별표를 확인하세요.',
    tags: '지출결의 지출 결의 품의 세출예산 집행 증빙 업무추진비 카드 검수',
    url: rule('지방자치단체 회계관리에 관한 훈령'),
  },
  {
    title: '수의계약을 할 수 있는 경우',
    category: '계약·회계', kind: '법령', publisher: lawCenter,
    document: '지방자치단체를 당사자로 하는 계약에 관한 법률 시행령 제25조',
    description: '수의계약이 가능한 사유를 확인하는 조문입니다. 견적 제출과 계약 집행 절차는 관련 예규도 함께 확인하세요.',
    tags: '소액 계약 견적 발주 용역 공사 물품 지방계약법',
    url: law('지방자치단체를 당사자로 하는 계약에 관한 법률 시행령', '제25조'),
  },
  {
    title: '수의계약·입찰 집행 절차',
    category: '계약·회계', kind: '편람·기준', publisher: lawCenter,
    document: '지방자치단체 입찰 및 계약집행기준',
    description: '원문의 첨부파일에서 수의계약 운영요령, 입찰·계약의 집행기준을 찾아봅니다.',
    tags: '수의계약 견적 입찰 발주 계약 요청 예규',
    url: rule('지방자치단체 입찰 및 계약집행기준'),
  },
  {
    title: '비공개 대상 정보',
    category: '문서·정보공개', kind: '법령', publisher: lawCenter,
    document: disclosure + ' 제9조',
    description: '정보공개 결정 전에 적용 가능한 비공개 사유를 확인합니다.',
    tags: '정보공개청구 정보공개 비공개 판단 개인정보 민원',
    url: law(disclosure, '제9조'),
  },
  {
    title: '부분 공개',
    category: '문서·정보공개', kind: '법령', publisher: lawCenter,
    document: disclosure + ' 제14조',
    description: '공개 가능한 부분과 비공개 부분이 한 문서에 있을 때 적용하는 조문입니다.',
    tags: '정보공개청구 정보공개 부분공개 마스킹 가림 분리',
    url: law(disclosure, '제14조'),
  },
  {
    title: '정보공개 여부 결정 통지',
    category: '문서·정보공개', kind: '법령', publisher: lawCenter,
    document: disclosure + ' 제13조',
    description: '공개·비공개 결정 후 청구인에게 통지할 때 확인할 조문입니다.',
    tags: '정보공개청구 정보공개 통지서 결과 통보 공개 비공개',
    url: law(disclosure, '제13조'),
  },
  {
    title: '정보공개 청구서',
    category: '문서·정보공개', kind: '공식 서식', publisher: lawCenter,
    document: disclosureForms + ' 별지 제1호의2서식',
    description: '청구 내용과 공개 방법을 적는 법정 서식 PDF입니다.',
    tags: '정보공개청구 정보공개 신청서 양식 별지 서식 PDF 다운로드',
    url: form(156406329),
  },
  {
    title: '정보공개 결정 통지서',
    category: '문서·정보공개', kind: '공식 서식', publisher: lawCenter,
    document: disclosureForms + ' 별지 제7호서식',
    description: '공개·부분공개·비공개 결정을 통지하는 법정 서식 PDF입니다.',
    tags: '정보공개청구 정보공개 결정통지서 부분공개 비공개 양식 서식 PDF 다운로드',
    url: 'https://www.law.go.kr/LSW/flDownload.do?flSeq=162172213',
  },
  {
    title: '정보공개 이의신청서',
    category: '문서·정보공개', kind: '공식 서식', publisher: lawCenter,
    document: disclosureForms + ' 별지 제9호서식',
    description: '정보공개 결정 등에 이의를 제기할 때 사용하는 법정 서식 PDF입니다.',
    tags: '정보공개청구 정보공개 이의 신청 불복 양식 서식 PDF 다운로드',
    url: form(156406445),
  },
  {
    title: '기록물의 등록·분류·편철',
    category: '문서·정보공개', kind: '법령', publisher: lawCenter,
    document: '공공기록물 관리에 관한 법률 제18조',
    description: '업무 중 생산하거나 접수한 기록물을 등록·분류·편철할 때 확인할 조문입니다.',
    tags: '공문 전자문서 기록관리 기록물철 접수 보존 정리',
    url: law('공공기록물 관리에 관한 법률', '제18조'),
  },
  {
    title: '2025 행정업무운영 편람',
    category: '문서·정보공개', kind: '편람·기준', publisher: '행정안전부',
    document: '행정안전부 간행물 · 2026년 1월 게시',
    description: '공문서 작성·처리 실무를 찾아볼 수 있는 편람입니다. 공식 게시물에서 PDF 또는 HWPX 첨부를 열 수 있습니다.',
    tags: '공문 기안 결재 시행 문서작성 전자문서 행정업무운영 매뉴얼 공문서 편람',
    url: 'https://www.mois.go.kr/frt/bbs/type001/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000012&nttId=122878',
  },
];
