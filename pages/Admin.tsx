
import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { LayoutDashboard, FileText, Image, Settings, LogOut, BarChart3, Plus, Trash2, Save, ExternalLink } from 'lucide-react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { VISITOR_STATS } from '../constants';

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const { config, setConfig, projects, setProjects, posts, setPosts } = useApp();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-[#050505]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col">
        <div className="p-8">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-neon-purple rounded flex items-center justify-center font-bold">E</div>
            <span className="text-lg font-bold">Admin Panel</span>
          </Link>
        </div>
        
        <nav className="flex-grow px-4 space-y-2">
          <Link to="/admin" className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 text-neon-purple">
            <LayoutDashboard size={20} />
            <span className="font-medium">대시보드</span>
          </Link>
          <Link to="/admin/projects" className="flex items-center space-x-3 p-3 rounded-lg text-gray-400 hover:bg-white/5">
            <Image size={20} />
            <span className="font-medium">프로젝트 관리</span>
          </Link>
          <Link to="/admin/posts" className="flex items-center space-x-3 p-3 rounded-lg text-gray-400 hover:bg-white/5">
            <FileText size={20} />
            <span className="font-medium">게시글 관리</span>
          </Link>
          <Link to="/admin/settings" className="flex items-center space-x-3 p-3 rounded-lg text-gray-400 hover:bg-white/5">
            <Settings size={20} />
            <span className="font-medium">사이트 설정</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="flex items-center space-x-3 p-3 text-red-400 hover:bg-red-400/10 w-full rounded-lg">
            <LogOut size={20} />
            <span className="font-medium">로그아웃</span>
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-grow overflow-y-auto p-8">
        <Routes>
          <Route path="/" element={<DashboardView />} />
          <Route path="/projects" element={<ProjectsManageView />} />
          <Route path="/posts" element={<PostsManageView />} />
          <Route path="/settings" element={<SettingsView />} />
        </Routes>
      </main>
    </div>
  );
};

const DashboardView = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: '누적 방문자', value: '12,480', change: '+12%', icon: <UsersIcon /> },
          { label: '상담 문의 건수', value: '142', change: '+5%', icon: <MessageIcon /> },
          { label: '활성 프로젝트', value: '24', change: '+2', icon: <ProjectIcon /> },
        ].map((stat, i) => (
          <div key={i} className="glass-morphism p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-neon-purple/20 rounded-xl text-neon-purple">{stat.icon}</div>
              <span className="text-xs font-bold text-green-400">{stat.change}</span>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-gray-500 uppercase tracking-tighter">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="glass-morphism p-8 rounded-3xl">
        <h3 className="text-xl font-bold mb-6 flex items-center">
          <BarChart3 className="mr-2 text-neon-purple" /> 주간 방문자 통계
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={VISITOR_STATS}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
              <XAxis dataKey="date" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px' }}
                itemStyle={{ color: '#8A2BE2' }}
              />
              <Bar dataKey="visitors" fill="#8A2BE2" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const ProjectsManageView = () => {
  const { projects, setProjects } = useApp();
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Project Management</h2>
        <button className="px-4 py-2 bg-neon-purple rounded-lg flex items-center text-sm font-bold">
          <Plus size={18} className="mr-2" /> 새 프로젝트 추가
        </button>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {projects.map(p => (
          <div key={p.id} className="glass-morphism p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src={p.imageUrl} className="w-16 h-16 object-cover rounded-lg" alt="" />
              <div>
                <h4 className="font-bold">{p.title}</h4>
                <p className="text-xs text-gray-500">{p.category} | {p.date}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 text-gray-400 hover:text-white"><Settings size={18} /></button>
              <button className="p-2 text-red-500 hover:text-red-400"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PostsManageView = () => {
  const { posts } = useApp();
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Post Management</h2>
        <button className="px-4 py-2 bg-neon-purple rounded-lg flex items-center text-sm font-bold">
          <Plus size={18} className="mr-2" /> 새 게시글 작성
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {posts.map(p => (
          <div key={p.id} className="glass-morphism p-4 rounded-xl flex items-center justify-between">
            <div>
              <h4 className="font-bold">{p.title}</h4>
              <p className="text-xs text-gray-500">{p.author} | {p.date}</p>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 text-gray-400 hover:text-white"><FileText size={18} /></button>
              <button className="p-2 text-red-500 hover:text-red-400"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SettingsView = () => {
  const { config, setConfig } = useApp();
  const [formData, setFormData] = useState(config);

  const handleSave = () => {
    setConfig(formData);
    alert('설정이 저장되었습니다.');
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold mb-8">Site Settings</h2>
      <div className="space-y-6 glass-morphism p-8 rounded-3xl">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">브랜드명</label>
          <input 
            type="text" 
            value={formData.brandName} 
            onChange={e => setFormData({...formData, brandName: e.target.value})}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-neon-purple focus:outline-none" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">히어로 타이틀</label>
          <input 
            type="text" 
            value={formData.heroTitle} 
            onChange={e => setFormData({...formData, heroTitle: e.target.value})}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-neon-purple focus:outline-none" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">고객센터 연락처</label>
          <input 
            type="text" 
            value={formData.contactPhone} 
            onChange={e => setFormData({...formData, contactPhone: e.target.value})}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-neon-purple focus:outline-none" 
          />
        </div>
        <button 
          onClick={handleSave}
          className="w-full bg-neon-purple py-4 rounded-xl font-bold flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <Save size={20} className="mr-2" /> 변경 사항 저장
        </button>
      </div>
    </div>
  );
};

// Simple icons for the admin panel
const UsersIcon = () => <BarChart3 size={24} />;
const MessageIcon = () => <FileText size={24} />;
const ProjectIcon = () => <Image size={24} />;

export default Admin;
