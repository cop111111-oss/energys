
import React from 'react';
import { useApp } from '../AppContext';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  const { config } = useApp();

  return (
    <div className="pt-20">
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-neon-purple font-bold tracking-widest uppercase mb-4">Who We Are</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
                에너지의 미래를 설계하는<br />친환경 혁신 파트너
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                친환경이지그린은 건물의 가치를 보존하면서도 에너지 효율을 극대화하는 지속 가능한 건축 솔루션을 연구합니다. 
                우리는 단순한 시공을 넘어, 데이터 기반의 정밀 분석을 통해 건축물의 탄소 중립을 실현하고자 합니다.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                정부의 그린뉴딜 정책에 발맞추어, 노후 건축물의 새로운 생명력을 불어넣는 그린리모델링 사업의 리더로서 
                수많은 성공 사례를 보유하고 있습니다.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-neon-purple/20 blur-2xl rounded-full"></div>
              <img 
                src="https://picsum.photos/800/800?office" 
                className="relative z-10 rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                alt="About us"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Target className="w-8 h-8" />, title: 'Mission', desc: '건축물 에너지 자립을 통한 탄소 배출 제로화 실현' },
              { icon: <Users className="w-8 h-8" />, title: 'Expertise', desc: '에너지 진단 전문가와 건축사가 협업하는 전문 조직' },
              { icon: <Award className="w-8 h-8" />, title: 'Quality', desc: '최고 등급의 단열재와 최신 공법을 통한 완벽한 시공' },
              { icon: <TrendingUp className="w-8 h-8" />, title: 'Value', desc: '에너지 비용 절감을 통한 실질적인 경제적 가치 창출' },
            ].map((item, i) => (
              <div key={i} className="p-8 border border-white/5 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="text-neon-purple mb-6">{item.icon}</div>
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
