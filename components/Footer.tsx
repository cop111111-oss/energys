
import React from 'react';
import { useApp } from '../AppContext';
import { Instagram, MessageCircle, Globe, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const { config } = useApp();

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-neon-purple rounded flex items-center justify-center font-bold">E</div>
              <span className="text-xl font-bold tracking-tighter">{config.brandName}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              미래 세대를 위한 지속 가능한 건축 솔루션, 친환경이지그린이 에너지 혁신을 선도합니다.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-purple transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-purple transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-purple transition-colors">
                <Globe size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">메뉴</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#/about" className="hover:text-neon-purple">회사소개</a></li>
              <li><a href="#/services" className="hover:text-neon-purple">서비스</a></li>
              <li><a href="#/portfolio" className="hover:text-neon-purple">포트폴리오</a></li>
              <li><a href="#/blog" className="hover:text-neon-purple">블로그</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">고객지원</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#/contact" className="hover:text-neon-purple">상담신청</a></li>
              <li><a href="#" className="hover:text-neon-purple">개인정보처리방침</a></li>
              <li><a href="#" className="hover:text-neon-purple">이용약관</a></li>
              <li><a href="#/admin" className="hover:text-neon-purple">파트너십 문의</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-neon-purple" />
                <span>{config.contactPhone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-neon-purple" />
                <span>{config.contactEmail}</span>
              </li>
              <li className="flex items-center space-x-3 leading-relaxed">
                <MapPin size={16} className="text-neon-purple flex-shrink-0" />
                <span>{config.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-xs">
          <p>© 2024 {config.brandName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
