
import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, Loader2, Instagram, Facebook, Twitter, Music, Play } from 'lucide-react';
import { Platform } from '../../types';

interface SearchHeroProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
  platform: Platform;
}

export const SearchHero: React.FC<SearchHeroProps> = ({ onSearch, isLoading, platform }) => {
  const [query, setQuery] = useState('');

  // Clear query when switching platforms
  useEffect(() => {
    setQuery('');
  }, [platform]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const getPlatformConfig = () => {
    switch(platform) {
      case 'instagram':
        return {
          title: 'Instagram Video Downloader',
          desc: 'Download Instagram Reels, Photos, and IGTV in high quality.',
          placeholder: 'Paste Instagram link here...',
          color: 'border-pink-600',
          btn: 'bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500',
          icon: <Instagram className="w-10 h-10 md:w-14 md:h-14 text-pink-600" />
        };
      case 'facebook':
        return {
          title: 'Facebook Video Downloader',
          desc: 'Download Facebook videos and stories for free in HD quality.',
          placeholder: 'Paste Facebook video link here...',
          color: 'border-blue-600',
          btn: 'bg-blue-600 hover:bg-blue-700',
          icon: <Facebook className="w-10 h-10 md:w-14 md:h-14 text-blue-600" />
        };
      case 'tiktok':
        return {
          title: 'TikTok Downloader',
          desc: 'Download TikTok videos without watermark in MP4 format.',
          placeholder: 'Paste TikTok link here...',
          color: 'border-black',
          btn: 'bg-black hover:bg-gray-900',
          icon: <Play className="w-10 h-10 md:w-14 md:h-14 text-black" />
        };
      case 'twitter':
        return {
          title: 'Twitter / X Downloader',
          desc: 'Download videos and GIFs from Twitter (X) easily.',
          placeholder: 'Paste Twitter/X link here...',
          color: 'border-sky-500',
          btn: 'bg-sky-500 hover:bg-sky-600',
          icon: <Twitter className="w-10 h-10 md:w-14 md:h-14 text-sky-500" />
        };
      case 'mp3':
        return {
          title: 'YouTube to MP3 Converter',
          desc: 'Convert YouTube videos to high-quality MP3 (320kbps).',
          placeholder: 'Search or paste YouTube link here...',
          color: 'border-indigo-600',
          btn: 'bg-indigo-600 hover:bg-indigo-700',
          icon: <Music className="w-10 h-10 md:w-14 md:h-14 text-indigo-600" />
        };
      default:
        return {
          title: 'YouTube Video Downloader',
          desc: 'Download and convert YouTube videos to MP3 and MP4 for free.',
          placeholder: 'Search or paste YouTube link here...',
          color: 'border-indigo-600',
          btn: 'bg-indigo-600 hover:bg-indigo-700',
          icon: <Search className="w-10 h-10 md:w-14 md:h-14 text-indigo-600" />
        };
    }
  };

  const config = getPlatformConfig();

  return (
    <div className="py-16 md:py-24 bg-white border-b border-gray-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{backgroundImage: `radial-gradient(#4f46e5 1px, transparent 1px)`, backgroundSize: '40px 40px'}}></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight flex flex-col md:flex-row items-center justify-center gap-4">
          {config.icon}
          {config.title}
        </h1>
        <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto font-medium">
          {config.desc}
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-3xl mx-auto">
          <div className={`flex flex-col md:flex-row gap-0 rounded-2xl overflow-hidden border-4 ${config.color} shadow-2xl`}>
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-12 pr-4 py-4 md:py-5 focus:bg-white bg-gray-50 transition-colors outline-none text-lg font-medium text-gray-800"
                placeholder={config.placeholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className={`${config.btn} text-white px-10 py-4 md:py-5 font-black text-xl flex items-center justify-center gap-2 transition-all uppercase tracking-wide disabled:opacity-50 min-w-[180px]`}
            >
              {isLoading ? (
                <Loader2 className="w-7 h-7 animate-spin" />
              ) : (
                <>
                  Start <ArrowRight className="w-6 h-6 stroke-[3]" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-[10px] md:text-xs font-black text-gray-400 uppercase tracking-widest">
          {['Unlimited Downloads', 'No Registration', 'High Quality', 'Always Free'].map(item => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
