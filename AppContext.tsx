
import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteConfig, Project, BlogPost } from './types';
import { DEFAULT_SITE_CONFIG, INITIAL_PROJECTS, INITIAL_BLOG_POSTS } from './constants';

interface AppContextType {
  config: SiteConfig;
  setConfig: (config: SiteConfig) => void;
  projects: Project[];
  setProjects: (projects: Project[]) => void;
  posts: BlogPost[];
  setPosts: (posts: BlogPost[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('site_config');
    return saved ? JSON.parse(saved) : DEFAULT_SITE_CONFIG;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('site_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('site_posts');
    return saved ? JSON.parse(saved) : INITIAL_BLOG_POSTS;
  });

  useEffect(() => {
    localStorage.setItem('site_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('site_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('site_posts', JSON.stringify(posts));
  }, [posts]);

  return (
    <AppContext.Provider value={{ config, setConfig, projects, setProjects, posts, setPosts }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
