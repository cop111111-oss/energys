
import React from 'react';
import { useApp } from '../AppContext';
import { ArrowRight, Leaf, Zap, ShieldCheck, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { config, projects } = useApp();

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center hero-gradient pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?nature,city" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
            alt="Hero Background"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-1.5 mb-6 border border-neon-purple rounded-full bg-neon-purple/10 text-neon-purple text-xs font-bold tracking-widest uppercase animate-pulse">
              Green Remodeling Expert
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-[1.1] tracking-tight">
              {config.heroTitle}
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl">
              {config.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-neon-purple rounded-lg font-bold text-lg flex items-center justify-center hover:bg-[#9D4EDD] transition-all group"
              >
                무료 상담 시작하기 <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/portfolio" 
                className="px-8 py-4 glass-morphism rounded-lg font-bold text-lg flex items-center justify-center hover:bg-white/10 transition-all"
              >
                포트폴리오 보기
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-2 uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-neon-purple to-transparent"></div>
        </div>
      </section>

      {/* Stats / Value Section */}
      <section className="py-24 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: '누적 리모델링 면적', value: '150,000m²' },
              { label: '평균 에너지 절감률', value: '42%' },
              { label: '정부 지원 사업 선정', value: '250건+' },
              { label: '고객 만족도', value: '98%' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-tighter">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-neon-purple font-bold tracking-widest uppercase mb-4">Core Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold">에너지 가치를 높이는 기술</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Building2 className="w-10 h-10" />,
                title: '그린리모델링',
                desc: '노후 건축물의 성능을 개선하여 에너지 효율은 높이고 쾌적한 주거 환경을 제공합니다.',
              },
              {
                icon: <Zap className="w-10 h-10" />,
                title: '에너지 진단',
                desc: '정밀 측정 장비를 활용하여 건물의 에너지 낭비 요소를 분석하고 최적화 방안을 제안합니다.',
              },
              {
                icon: <Leaf className="w-10 h-10" />,
                title: 'ZEB 컨설팅',
                desc: '제로에너지 빌딩 인증을 위한 설계 검토부터 인증 취득까지 전 과정을 지원합니다.',
              },
            ].map((service, i) => (
              <div key={i} className="glass-morphism p-10 rounded-3xl hover:border-neon-purple transition-all group">
                <div className="text-neon-purple mb-8 group-hover:scale-110 transition-transform inline-block">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                <p className="text-gray-400 leading-relaxed mb-8">{service.desc}</p>
                <Link to="/services" className="text-neon-purple font-semibold flex items-center">
                  자세히 보기 <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-neon-purple font-bold tracking-widest uppercase mb-4">Portfolio</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold">최근 성공 프로젝트</h3>
            </div>
            <Link to="/portfolio" className="hidden sm:flex items-center text-sm font-bold text-gray-400 hover:text-neon-purple transition-colors">
              전체 포트폴리오 <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project) => (
              <div key={project.id} className="group overflow-hidden rounded-2xl relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                  <span className="text-neon-purple text-xs font-bold uppercase tracking-widest mb-2">{project.category}</span>
                  <h4 className="text-2xl font-bold mb-2">{project.title}</h4>
                  <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
