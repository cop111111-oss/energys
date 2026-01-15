
import React from 'react';
import { useApp } from '../AppContext';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const { config } = useApp();

  return (
    <div className="pt-20">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-neon-purple font-bold tracking-widest uppercase mb-4">Contact Us</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold mb-8">전문 상담 신청</h3>
              <p className="text-gray-400 text-lg mb-12">
                귀하의 건축물이 최적의 에너지 효율을 낼 수 있도록 전문가가 상세히 가이드해 드립니다. 
                궁금한 점이 있으시면 언제든 문의해주세요.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-white/5 rounded-2xl text-neon-purple">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Call Us</h5>
                    <p className="text-xl font-bold">{config.contactPhone}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-white/5 rounded-2xl text-neon-purple">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Email Us</h5>
                    <p className="text-xl font-bold">{config.contactEmail}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-white/5 rounded-2xl text-neon-purple">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Visit Office</h5>
                    <p className="text-xl font-bold">{config.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-morphism p-10 rounded-3xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">이름</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-purple" placeholder="성함 입력" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">연락처</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-purple" placeholder="010-0000-0000" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">이메일</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-purple" placeholder="example@email.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">상담 분류</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-purple">
                    <option className="bg-black">그린리모델링</option>
                    <option className="bg-black">에너지 진단</option>
                    <option className="bg-black">ZEB 컨설팅</option>
                    <option className="bg-black">기타 문의</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">문의 내용</label>
                  <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-purple" placeholder="상세한 문의 내용을 입력해 주세요."></textarea>
                </div>
                <button type="submit" className="w-full bg-neon-purple py-4 rounded-xl font-bold text-lg flex items-center justify-center hover:opacity-90 transition-opacity">
                  문의하기 <Send size={20} className="ml-2" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
