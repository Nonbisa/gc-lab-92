interface Guide {
  slug: string;
  title: string;
  category: string;
  kind: '가이드' | '공식 서식';
  description: string;
  tags: string[];
  checks: string[];
  sources: { label: string; url: string }[];
  tool?: { label: string; path: string };
}

const law = (name: string) => ({ label: name, url: 'https://www.law.go.kr/법령/' + name.replaceAll(' ', '') });
const rule = (name: string) => ({ label: name, url: 'https://www.law.go.kr/행정규칙/' + name.replaceAll(' ', '') });
const disclosureRule = law('공공기관의 정보공개에 관한 법률 시행규칙');

export const guides: Guide[] = [
  {
    slug: 'travel-expenses',
    title: '출장여비 정산 전 점검',
    category: '계약·회계',
    kind: '가이드',
    description: '출장명령과 실제 출장 내역을 대조하고 여비 증빙을 확인합니다.',
    tags: ['출장비', '관내출장', '관외출장', '월액여비', '정산'],
    checks: [
      '출장명령과 실제 일정에서 출장자, 목적지, 시작·종료 시각이 일치하는지 확인합니다.',
      '공용차량 이용, 교통비·숙박비 증빙, 별도 비용 지원 여부를 구분해 적어둡니다.',
      '같은 날 출장 내역이 여러 건이면 시간대와 신청 내역을 대조합니다. 도구에서 표시한 항목은 원자료와 다시 비교합니다.',
    ],
    sources: [
      { label: '서울특별시 금천구 지방공무원 여비 조례', url: 'https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=2033121' },
      law('공무원 여비 규정'),
    ],
    tool: { label: '출장여비 검증', path: 'tools/travel/' },
  },
  {
    slug: 'annual-leave-pay',
    title: '연가보상비 계산 전 확인',
    category: '인사·복무',
    kind: '가이드',
    description: '근무 유형과 보상 대상 일수 또는 시간을 확인한 뒤 예상액을 계산합니다.',
    tags: ['연가', '휴가', '수당', '봉급', '호봉'],
    checks: [
      '계산 대상자의 근무 유형과 급여 기준일을 확인합니다.',
      '같은 기준일의 연가 사용, 취소, 변경 내역을 대조하고 기관에서 확정한 보상 대상 일수나 시간을 확인합니다.',
      '계산기 결과를 예상액으로 활용하고 실제 지급 전에는 급여 담당 자료와 대조합니다.',
    ],
    sources: [law('지방공무원 수당 등에 관한 규정'), law('지방공무원 복무규정')],
    tool: { label: '연가보상비 계산기', path: 'tools/leave/' },
  },
  {
    slug: 'attendance-review',
    title: '월별 복무 내역 점검',
    category: '인사·복무',
    kind: '가이드',
    description: '연가·휴가 집계와 육아시간 등 시간대가 겹치는 내역을 확인합니다.',
    tags: ['복무', '근태', '육아시간', '유연근무', '연가', '병가'],
    checks: [
      '점검 기간과 대상자를 먼저 정하고 해당 기간의 승인·변경·취소 내역을 모읍니다.',
      '일수와 시간 단위를 구분해 집계한 뒤, 같은 날 여러 유형의 기록이 있으면 승인 내역을 대조합니다.',
      '중복이나 누락으로 표시된 건은 곧바로 확정하지 않고 원기록과 담당자 확인을 거칩니다.',
    ],
    sources: [
      law('지방공무원 복무규정'),
      { label: '서울특별시 금천구 지방공무원 복무 조례', url: 'https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=1957849' },
    ],
    tool: { label: '복무점검', path: 'tools/bokmoo/' },
  },
  {
    slug: 'expense-evidence',
    title: '지출결의 전 증빙 확인',
    category: '계약·회계',
    kind: '가이드',
    description: '결재 내용, 거래 증빙, 검수 자료가 서로 맞는지 확인합니다.',
    tags: ['품의', '지출', '회계', '검수', '계산서', '카드'],
    checks: [
      '사업 목적, 예산 항목, 결재 내용을 실제 거래와 비교합니다.',
      '거래 상대방, 금액, 거래일을 대조하고 지출 건에 필요한 증빙이 첨부됐는지 확인합니다.',
      '계약이나 납품이 수반된 경우 해당 건에 적용되는 검수 기준과 기관 결재 절차를 확인합니다.',
    ],
    sources: [rule('지방자치단체 회계관리에 관한 훈령')],
  },
  {
    slug: 'contract-preparation',
    title: '계약 요청 전 준비',
    category: '계약·회계',
    kind: '가이드',
    description: '발주 범위, 산출내역, 납품 조건을 정리해 계약 담당자와 협의합니다.',
    tags: ['수의계약', '입찰', '견적', '계약', '발주', '과업지시서'],
    checks: [
      '구매·공사·용역의 범위와 필요한 수량, 납품 시점, 검수 방법을 문서로 정리합니다.',
      '예산과 견적 산출의 근거를 모으고 가격에 포함된 항목과 제외된 항목을 비교합니다.',
      '계약 방식과 제출 서류는 사업 성격, 금액, 시행 시점에 따라 계약 담당자와 확인합니다.',
    ],
    sources: [rule('지방자치단체 입찰 및 계약집행기준')],
  },
  {
    slug: 'information-disclosure',
    title: '정보공개 청구 접수 후 확인',
    category: '문서·정보공개',
    kind: '가이드',
    description: '청구 범위를 좁히고 공개·부분공개·비공개 판단에 필요한 자료를 정리합니다.',
    tags: ['정보공개', '민원', '부분공개', '비공개', '마스킹'],
    checks: [
      '청구 대상 문서와 기간을 확인하고 보유 부서 및 관련 기록을 찾습니다.',
      '공개 여부를 검토할 때 비공개 근거와 공개 가능한 부분을 나눠 살펴봅니다.',
      '부분공개용 사본을 만들었다면 가린 내용이 검색, 복사, 레이어 해제로 드러나지 않는지 확인합니다.',
    ],
    sources: [law('공공기관의 정보공개에 관한 법률'), law('개인정보 보호법')],
  },
  {
    slug: 'disclosure-forms',
    title: '정보공개 법정 서식 찾기',
    category: '문서·정보공개',
    kind: '공식 서식',
    description: '청구서, 공개 여부 결정 통지서, 이의신청서의 공식 서식을 찾습니다.',
    tags: ['별표', '별지', '양식', '청구서', '통지서', '이의신청서'],
    checks: [
      '아래 시행규칙 원문에서 ‘별표/서식’ 탭을 엽니다.',
      '청구·결정 통지·이의신청 중 필요한 단계에 해당하는 서식을 선택합니다.',
      '서식을 내려받기 전에 원문에서 시행일을 확인합니다.',
    ],
    sources: [disclosureRule],
  },
  {
    slug: 'records-handover',
    title: '공문·기록물 인계 준비',
    category: '문서·정보공개',
    kind: '가이드',
    description: '결재 문서, 첨부파일, 처리 상태를 짝지어 다음 담당자가 찾을 수 있게 정리합니다.',
    tags: ['공문', '문서등록', '편철', '보존', '기록물', '인수인계'],
    checks: [
      '진행 중인 건의 문서번호, 마감일, 다음 처리 단계와 관련 결재 문서를 함께 정리합니다.',
      '본문에서 언급한 첨부와 실제 등록된 파일이 맞는지 확인하고 중복 파일은 구분합니다.',
      '보존기간과 인계 대상은 기관 기록관리 기준과 담당자 안내를 확인합니다.',
    ],
    sources: [law('공공기록물 관리에 관한 법률')],
  },
];
