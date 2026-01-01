
import React, { useState } from 'react';
import { Youtube, Instagram, Menu, Search, ChevronDown, Facebook, Twitter, Music, Play } from 'lucide-react';
import { Platform } from '../../types';

interface HeaderProps {
  currentView: Platform;
  onNavigate: (view: Platform) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  const tools: { id: Platform; label: string; icon: React.ReactNode }[] = [
    { id: 'facebook', label: 'Facebook Downloader', icon: <Facebook className="w-4 h-4 text-blue-600" /> },
    { id: 'tiktok', label: 'TikTok Downloader', icon: <Play className="w-4 h-4 text-black" /> },
    { id: 'twitter', label: 'Twitter Downloader', icon: <Twitter className="w-4 h-4 text-sky-500" /> },
  ];

  const handleNav = (id: Platform) => {
    onNavigate(id);
    setIsMenuOpen(false);
    setIsToolsOpen(false);
  };

  return (
    <header className="bg-white border-b sticky top-0 z-[100] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer group shrink-0"
            onClick={() => handleNav('youtube')}
          >
            <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:bg-indigo-700 transition-colors">
              <Youtube className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-black tracking-tighter text-gray-900">
              Y2<span className="text-indigo-600">MATE</span>
            </span>
          </div>
          
          <nav className="hidden lg:flex items-center space-x-1 h-full">
            <button 
              onClick={() => handleNav('youtube')}
              className={`px-4 text-sm font-bold h-full border-b-2 transition-all ${currentView === 'youtube' ? 'text-indigo-600 border-indigo-600' : 'text-gray-500 hover:text-gray-900 border-transparent'}`}
            >
              YouTube Downloader
            </button>
            <button 
              onClick={() => handleNav('mp3')}
              className={`px-4 text-sm font-bold h-full border-b-2 transition-all flex items-center gap-2 ${currentView === 'mp3' ? 'text-indigo-600 border-indigo-600' : 'text-gray-500 hover:text-gray-900 border-transparent'}`}
            >
              <Music className="w-4 h-4" />
              YouTube to MP3
            </button>
            <button 
              onClick={() => handleNav('instagram')}
              className={`px-4 text-sm font-bold h-full border-b-2 transition-all flex items-center gap-2 ${currentView === 'instagram' ? 'text-pink-600 border-pink-600' : 'text-gray-500 hover:text-gray-900 border-transparent'}`}
            >
              <Instagram className="w-4 h-4" />
              Instagram Downloader
            </button>
            
            <div className="relative h-full flex items-center px-4">
              <button 
                onMouseEnter={() => setIsToolsOpen(true)}
                className={`text-sm font-bold flex items-center gap-1 transition-all ${['facebook', 'tiktok', 'twitter'].includes(currentView) ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
              >
                Other Tools <ChevronDown className={`w-4 h-4 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isToolsOpen && (
                <div 
                  onMouseLeave={() => setIsToolsOpen(false)}
                  className="absolute top-full left-0 w-64 bg-white border border-gray-100 shadow-xl rounded-b-xl py-2 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  {tools.map(tool => (
                    <button
                      key={tool.id}
                      onClick={() => handleNav(tool.id)}
                      className="w-full text-left px-6 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors"
                    >
                      {tool.icon}
                      <span className={`text-sm font-bold ${currentView === tool.id ? 'text-indigo-600' : 'text-gray-700'}`}>
                        {tool.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Server Online</span>
            </div>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-500 hover:text-gray-900 lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-2 animate-in slide-in-from-top duration-300">
          <button onClick={() => handleNav('youtube')} className="w-full text-left px-4 py-3 font-bold text-gray-700 rounded-xl hover:bg-gray-50">YouTube Downloader</button>
          <button onClick={() => handleNav('mp3')} className="w-full text-left px-4 py-3 font-bold text-gray-700 rounded-xl hover:bg-gray-50">YouTube to MP3</button>
          <button onClick={() => handleNav('instagram')} className="w-full text-left px-4 py-3 font-bold text-gray-700 rounded-xl hover:bg-gray-50">Instagram Downloader</button>
          <div className="pt-2 pb-1 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">More Tools</div>
          {tools.map(tool => (
            <button key={tool.id} onClick={() => handleNav(tool.id)} className="w-full text-left px-4 py-3 font-bold text-gray-700 rounded-xl hover:bg-gray-50 flex items-center gap-3">
              {tool.icon} {tool.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
