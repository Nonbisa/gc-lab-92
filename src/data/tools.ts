export interface ToolItem {
  title: string;
  description: string;
  icon: string;
  category: 'work' | 'utility';
  href?: string;
  status?: string;
}

export const tools: ToolItem[] = [
  {
    title: '출장여비 검증',
    description: '중복 지급, 시간 오류, 여비 산정을 점검합니다.',
    icon: 'travel.svg',
    category: 'work',
    href: 'tools/travel/',
  },
  {
    title: '연가보상비 계산기',
    description: '직급과 호봉으로 예상 지급액을 계산합니다.',
    icon: 'leave.svg',
    category: 'work',
    href: 'tools/leave/',
  },
  {
    title: '복무점검',
    description: '연가·휴가를 집계하고 육아시간 중복을 확인합니다.',
    icon: 'bokmoo.svg',
    category: 'work',
    href: 'tools/bokmoo/',
  },
  {
    title: '중간지문 점검',
    description: '주말 출퇴근 시간과 지문인식 내역을 비교합니다.',
    icon: 'fingerprint.svg',
    category: 'work',
    href: 'tools/fingerprint/',
    status: '실험 중',
  },
  {
    title: 'QR코드 생성기',
    description: 'URL을 QR 이미지로 만들고 복사하거나 저장합니다.',
    icon: 'qr.svg',
    category: 'utility',
    href: 'tools/qr/',
  },
  {
    title: '초과근무 검증',
    description: '지급자료를 비교하고 오류를 확인하는 도구입니다.',
    icon: 'clock.svg',
    category: 'work',
    status: '준비 중',
  },
];
