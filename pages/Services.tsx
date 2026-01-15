
import React from 'react';
import { Building2, Wind, Sun, Battery, Thermometer, Shield } from 'lucide-react';

const Services: React.FC = () => {
  const serviceList = [
    {
      title: '공공 및 민간 그린리모델링',
      icon: <Building2 className="w-12 h-12" />,
      description: '정부 지원 사업(이자 지원 등)을 활용하여 창호 교체, 고성능 단열, 설비 교체 등 건물의 에너지 성능을 획기적으로 개선합니다.',
      features: ['이자 지원 사업 신청 대행', '고성능 시스템 창호 시공', '기밀 및 단열 공사'],
    },
    {
      title: '건물 에너지 진단 및 분석',
      icon: <Wind className="w-12 h-12" />,
      description: '열화상 카메라와 기밀성 테스트를 통해 건물의 에너지 누출 지점을 정밀 분석하고 데이터 기반의 최적화 솔루션을 제공합니다.',
      features: ['열교 부위 정밀 탐지', '에너지 사용량 모니터링', '절감 효과 시뮬레이션'],
    },
    {
      title: '제로에너지 빌딩(ZEB) 컨설팅',
      icon: <Sun className="w-12 h-12" />,
      description: '패시브 기술과 액티브 기술의 조화를 통해 에너지 자립률 20% 이상의 ZEB 인증 취득을 지원합니다.',
      features: ['ZEB 인증 등급 가이드', '신재생 에너지 시스템 설계', '경제성 분석 컨설팅'],
    },
    {
      title: 'BEMS / HEMS 구축',
      icon: <Battery className="w-12 h-12" />,
      description: '건물 에너지 관리 시스템을 도입하여 실시간으로 에너지를 모니터링하고 자동 제어하여 관리 효율을 높입니다.',
      features: ['스마트 계측기 설치', '원격 제어 시스템', 'AI 에너지 패턴 분석'],
    },
    {
      title: '단열 및 창호 컨설팅',
      icon: <Thermometer className="w-12 h-12" />,
      description: '최신 건축법규에 최적화된 고성능 자재를 선별하고, 결로와 곰팡이 없는 쾌적한 실내 환경을 구축합니다.',
      features: ['진공 단열재 적용', '로이(Low-E) 복층 유리', '열교 차단재 시공'],
    },
    {
      title: '정부 인증 및 사후 관리',
      icon: <Shield className="w-12 h-12" />,
      description: '건축물 에너지효율등급 인증 및 G-SEED(친환경건축물인증) 취득과 정기적인 점검 서비스를 제공합니다.',
      features: ['인증 서류 작성 지원', '유지관리 매뉴얼 제공', '정기 에너지 성적 진단'],
    },
  ];

  return (
    <div className="pt-20">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-neon-purple font-bold tracking-widest uppercase mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-8">혁신적인 그린 솔루션</h3>
            <p className="text-gray-400 text-lg">
              친환경이지그린은 기획부터 진단, 시공, 인증까지 그린리모델링의 모든 과정을 원스톱으로 제공합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceList.map((service, i) => (
              <div key={i} className="p-10 rounded-3xl border border-white/10 hover:border-neon-purple/50 bg-gradient-to-br from-white/5 to-transparent transition-all group">
                <div className="text-neon-purple mb-8 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h4 className="text-2xl font-bold mb-6">{service.title}</h4>
                <p className="text-gray-400 mb-8 leading-relaxed text-sm">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((f, j) => (
                    <li key={j} className="flex items-center text-xs text-gray-300">
                      <div className="w-1.5 h-1.5 bg-neon-purple rounded-full mr-2"></div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
