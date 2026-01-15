
import React from 'react';
import { useApp } from '../AppContext';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const { posts } = useApp();

  return (
    <div className="pt-20">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-neon-purple font-bold tracking-widest uppercase mb-4">Eco Insight</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-8">그린리모델링의 새로운 기준</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {posts.map((post) => (
              <article key={post.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-3xl mb-8 aspect-video">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                </div>
                <div className="px-2">
                  <div className="flex items-center space-x-6 text-xs text-gray-500 mb-4 uppercase tracking-widest">
                    <span className="flex items-center"><Calendar size={14} className="mr-2 text-neon-purple" /> {post.date}</span>
                    <span className="flex items-center"><User size={14} className="mr-2 text-neon-purple" /> {post.author}</span>
                  </div>
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-neon-purple transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-gray-400 text-base leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <button className="flex items-center text-sm font-bold group-hover:translate-x-2 transition-transform">
                    계속 읽기 <ArrowRight size={16} className="ml-2" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
