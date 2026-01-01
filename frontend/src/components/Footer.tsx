
import React from 'react';
import { Youtube, Github, Twitter, Facebook, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-600 p-1 rounded">
                <Youtube className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tighter">Y2MATE</span>
            </div>
            <p className="text-gray-400 font-medium text-sm leading-relaxed mb-6">
              The world's fastest video downloader and converter. Download high-quality videos and MP3s for free.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-300 hover:text-indigo-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-300 hover:text-indigo-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-300 hover:text-indigo-600 transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-black text-gray-900 uppercase tracking-widest text-sm mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 font-bold text-sm transition-colors">YouTube Downloader</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 font-bold text-sm transition-colors">YouTube to MP3</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 font-bold text-sm transition-colors">Instagram Downloader</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 font-bold text-sm transition-colors">Video Converter</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-gray-900 uppercase tracking-widest text-sm mb-6">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 font-bold text-sm transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 font-bold text-sm transition-colors">How to use</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 font-bold text-sm transition-colors">Contact us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 font-bold text-sm transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-gray-900 uppercase tracking-widest text-sm mb-6">Language</h4>
            <div className="relative group">
              <button className="flex items-center gap-3 bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl w-full text-sm font-bold text-gray-700 hover:border-indigo-200 transition-all">
                <Globe className="w-4 h-4 text-indigo-600" />
                English
                <span className="ml-auto">▾</span>
              </button>
              <div className="absolute bottom-full left-0 w-full mb-2 bg-white border border-gray-100 rounded-xl shadow-xl p-2 hidden group-hover:block animate-in fade-in slide-in-from-bottom-2 duration-200">
                {['English', 'Español', 'Français', 'Deutsch', 'Tiếng Việt', 'Bahasa Indonesia'].map(lang => (
                  <button key={lang} className="w-full text-left px-4 py-2 text-sm font-bold text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold text-gray-300 uppercase tracking-widest">
            © 2024 Y2MATE. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[10px] text-gray-300 font-medium max-w-sm text-center md:text-right leading-relaxed">
            NOT AFFILIATED WITH GOOGLE OR YOUTUBE. USE OF THIS SERVICE IS SUBJECT TO LOCAL LAWS AND TERMS OF SERVICE.
          </p>
        </div>
      </div>
    </footer>
  );
};
