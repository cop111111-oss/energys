
import { SiteConfig, Project, BlogPost, VisitorStat } from './types';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: '친환경이지그린',
  primaryColor: '#8A2BE2',
  heroTitle: '에너지 효율을 높이는 혁신적인 그린리모델링 솔루션',
  heroSubtitle: '지속 가능한 미래를 위한 제로에너지 빌딩의 시작, 친환경이지그린이 함께합니다.',
  contactEmail: 'info@ezgreen.co.kr',
  contactPhone: '02-1234-5678',
  address: '서울특별시 강남구 테헤란로 123 그린타워 15층',
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: '성수동 노후 오피스 그린리모델링',
    category: '오피스',
    description: '30년 된 노후 건물을 에너지 효율 1등급 제로에너지 빌딩으로 전환.',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    date: '2023-10-15',
  },
  {
    id: '2',
    title: '강남 고급 주거단지 에너지 진단',
    category: '주거',
    description: 'BEMS 도입을 통한 연간 에너지 비용 35% 절감 솔루션 제공.',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    date: '2024-01-20',
  },
  {
    id: '3',
    title: '판교 테크노벨리 ZEB 컨설팅',
    category: '상업용',
    description: '신축 고층 빌딩 대상 태양광 및 지열 에너지 시스템 최적 설계.',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    date: '2024-03-05',
  },
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '2024년 그린리모델링 정부 지원금 가이드',
    excerpt: '노후 건축물 에너지 성능 개선을 위한 국토교통부 지원 사업 총정리.',
    content: '그린리모델링 지원 사업은 노후된 건축물의 에너지 성능을 개선하기 위해 공사비의 일부를 지원하거나 이자를 지원하는 사업입니다...',
    author: '에너지전략팀',
    date: '2024-04-10',
    imageUrl: 'https://picsum.photos/800/400?random=4',
  },
  {
    id: '2',
    title: '제로에너지 빌딩(ZEB) 인증 등급 이해하기',
    excerpt: '1등급부터 5등급까지, ZEB 인증 취득을 위한 핵심 전략.',
    content: '제로에너지 빌딩 인증제도는 건축물의 에너지 자립률에 따라 등급을 부여합니다. 고성능 단열재와 창호, 고효율 설비의 조화가 필수적입니다...',
    author: '기술컨설팅팀',
    date: '2024-04-12',
    imageUrl: 'https://picsum.photos/800/400?random=5',
  },
];

export const VISITOR_STATS: VisitorStat[] = [
  { date: '월', visitors: 120 },
  { date: '화', visitors: 200 },
  { date: '수', visitors: 150 },
  { date: '목', visitors: 320 },
  { date: '금', visitors: 280 },
  { date: '토', visitors: 110 },
  { date: '일', visitors: 90 },
];
