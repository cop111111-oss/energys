
import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ExternalLink } from 'lucide-react';

const Portfolio: React.FC = () => {
  const { projects } = useApp();
  const [filter, setFilter] = useState('전체');

  const categories = ['전체', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = filter === '전체' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-20">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-neon-purple font-bold tracking-widest uppercase mb-4">Our Works</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-8">혁신의 증거, 프로젝트 현장</h3>
          </div>

          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === cat 
                    ? 'bg-neon-purple text-white shadow-[0_0_15px_rgba(138,43,226,0.5)]' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group relative glass-morphism rounded-2xl overflow-hidden hover:border-neon-purple transition-all">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="p-4 bg-neon-purple rounded-full shadow-lg">
                      <ExternalLink size={24} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-neon-purple uppercase tracking-widest">{project.category}</span>
                    <span className="text-xs text-gray-500">{project.date}</span>
                  </div>
                  <h4 className="text-xl font-bold mb-3">{project.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
