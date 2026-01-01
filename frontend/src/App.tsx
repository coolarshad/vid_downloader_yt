
import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { SearchHero } from './components/SearchHero';
import { VideoCard } from './components/VideoCard';
import { DownloadPanel } from './components/DownloadPanel';
import { Footer } from './components/Footer';
import { searchVideoMetadata } from './services/geminiService';
import { VideoMetadata, Platform } from '../types';
import {
  History,
  TrendingUp,
  Info,
  AlertCircle,
  ShieldCheck,
  Zap,
  Globe,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Monitor,
  Smartphone,
  Check,
  Instagram,
  Facebook,
  Twitter,
  Music,
  Play,
  Cpu
} from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 py-5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full text-left font-bold text-gray-800 hover:text-indigo-600 transition-colors gap-4"
      >
        <span className="text-lg">{question}</span>
        {isOpen ? <ChevronUp className="w-5 h-5 shrink-0" /> : <ChevronDown className="w-5 h-5 shrink-0" />}
      </button>
      {isOpen && (
        <div className="mt-4 text-gray-600 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
          {answer}
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<Platform>('youtube');
  const [results, setResults] = useState<VideoMetadata[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoMetadata | null>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const history = localStorage.getItem(`y2mate_history_${currentView}`);
    if (history) {
      setSearchHistory(JSON.parse(history));
    } else {
      setSearchHistory([]);
    }
  }, [currentView]);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      // const data = await searchVideoMetadata(query, currentView);
      // setResults(data);
      const res = await fetch("http://127.0.0.1:8000/video/formats", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: query }),
      });

      if (!res.ok) throw new Error("Failed to fetch formats");

      const data = await res.json();
      console.log(data)
      setResults(data);

      const newHistory = [query, ...searchHistory.filter(h => h !== query)].slice(0, 5);
      setSearchHistory(newHistory);
      localStorage.setItem(`y2mate_history_${currentView}`, JSON.stringify(newHistory));
    } catch (err) {
      console.error("Search failed", err);
    } finally {
      setIsLoading(false);
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }

  };

  const handleNavigate = (view: Platform) => {
    setCurrentView(view);
    setHasSearched(false);
    setResults([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const seoContent = useMemo(() => {
    const configs: Record<Platform, any> = {
      youtube: {
        h1: "The Best YouTube Video Downloader",
        p: "Y2Mate is the fastest YouTube Downloader tool that allows you to easily convert and download videos and audio from YouTube for free and in the best quality. It's the ultimate tool to download unlimited YouTube videos without registration. Support all formats like MP4, MP3, 3GP, WEBM, etc.",
        formats: ['MP4', 'MP3', 'WEBM', 'M4V'],
        accent: 'text-indigo-600',
        bg: 'bg-indigo-50'
      },
      mp3: {
        h1: "YouTube to MP3 Converter - Fast & High Quality",
        p: "Our YouTube to MP3 converter is optimized to provide the highest bitrate audio (320kbps). Convert your favorite YouTube music, podcasts, and speeches into MP3 files instantly. No software installation required, works directly in your browser.",
        formats: ['320kbps', '256kbps', '128kbps', '64kbps'],
        accent: 'text-indigo-600',
        bg: 'bg-indigo-50'
      },
      instagram: {
        h1: "Instagram Video & Reels Downloader",
        p: "Download Instagram Reels, Videos, and Photos in one click. Our Instagram downloader works with public posts and IGTV. Save your favorite social media moments in high resolution MP4 or JPG formats.",
        formats: ['MP4', 'JPG', 'PNG', 'WEBM'],
        accent: 'text-pink-600',
        bg: 'bg-pink-50'
      },
      facebook: {
        h1: "Facebook Video Downloader HD",
        p: "Download Facebook videos, stories, and live broadcasts. Whether it's a private group video (if accessible) or a public post, our tool ensures you get the highest possible quality from SD to 4K.",
        formats: ['MP4 HD', 'MP4 SD', 'M4A', '3GP'],
        accent: 'text-blue-600',
        bg: 'bg-blue-50'
      },
      tiktok: {
        h1: "TikTok Video Downloader No Watermark",
        p: "Save TikTok videos without the annoying watermark. Get clean MP4 files for sharing on other platforms. Fast conversion, no login required, and absolutely free forever.",
        formats: ['MP4', 'MP3', 'Original', 'HD'],
        accent: 'text-gray-900',
        bg: 'bg-gray-100'
      },
      twitter: {
        h1: "Twitter (X) Video & GIF Downloader",
        p: "The simplest tool to download videos and GIFs from Twitter (now X). Just paste the tweet link and choose your resolution. Perfect for saving viral clips and informative threads.",
        formats: ['MP4 720p', 'MP4 480p', 'GIF', 'MP3'],
        accent: 'text-sky-500',
        bg: 'bg-sky-50'
      }
    };
    return configs[currentView];
  }, [currentView]);

  return (
    <div className="min-h-screen bg-[#ffffff] selection:bg-indigo-600 selection:text-white">
      <Header currentView={currentView} onNavigate={handleNavigate} />

      <main>
        <SearchHero
          onSearch={handleSearch}
          isLoading={isLoading}
          platform={currentView}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Results Section */}
          {hasSearched && (
            <div id="results" className="mb-32">
              <div className="flex items-center justify-between mb-10 pb-4 border-b">
                <div className="flex items-center gap-3">
                  <div className={`${seoContent.bg} p-1.5 rounded-lg shadow-lg shadow-indigo-100`}>
                    <TrendingUp className={`w-5 h-5 ${seoContent.accent}`} />
                  </div>
                  <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
                    {isLoading ? 'Processing...' : `${currentView.toUpperCase()} Results`}
                  </h2>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="animate-pulse flex flex-col gap-4">
                      <div className="bg-gray-100 rounded-2xl aspect-video w-full" />
                      <div className="h-6 bg-gray-100 rounded-lg w-3/4" />
                      <div className="h-4 bg-gray-50 rounded-lg w-1/2" />
                    </div>
                  ))}
                </div>
              ) : results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-in fade-in duration-700">
                  {results.map((video) => (
                    <VideoCard
                      key={video.id}
                      video={video}
                      onSelect={(v) => setSelectedVideo(v)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
                  <AlertCircle className="w-16 h-16 text-gray-200 mx-auto mb-6" />
                  <p className="text-2xl text-gray-400 font-black uppercase tracking-tight">No Content Found</p>
                  <p className="text-gray-400 mt-2">Check the URL or try searching for keywords.</p>
                </div>
              )}
            </div>
          )}

          {/* Intro SEO Content */}
          <section className="max-w-4xl mx-auto text-center mb-32">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 uppercase tracking-tighter leading-tight">
              {seoContent.h1}
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-10 font-medium">
              {seoContent.p}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {seoContent.formats.map(format => (
                <div key={format} className="bg-white py-3 px-8 rounded-2xl font-black text-gray-400 border border-gray-100 uppercase tracking-widest text-xs hover:border-indigo-200 hover:text-indigo-600 transition-all cursor-default">
                  {format}
                </div>
              ))}
            </div>
          </section>

          {/* Features Grid */}
          <section className="grid md:grid-cols-3 gap-8 mb-32">
            {[
              { title: 'Lightning Fast', desc: 'Our high-performance servers ensure the fastest conversion speed on the web.', icon: <Zap className="w-10 h-10" />, color: 'bg-indigo-50 text-indigo-600' },
              { title: 'Safe & Clean', desc: 'No malware, no viruses, and no hidden scripts. Your device is 100% safe with us.', icon: <ShieldCheck className="w-10 h-10" />, color: 'bg-blue-50 text-blue-600' },
              { title: 'Smart Detection', desc: 'Our AI-powered engine automatically detects the best quality for your link.', icon: <Cpu className="w-10 h-10" />, color: 'bg-green-50 text-green-600' },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-12 rounded-[3rem] shadow-sm border border-gray-50 hover:shadow-2xl transition-all group">
                <div className={`${feature.color} w-24 h-24 rounded-[2rem] flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform shadow-sm`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed font-semibold text-lg">{feature.desc}</p>
              </div>
            ))}
          </section>

          {/* How to Download Section */}
          <section className="bg-indigo-950 rounded-[4rem] p-12 md:p-24 mb-32 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>

            <div className="max-w-4xl mx-auto relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-center mb-20 uppercase tracking-tighter">
                Simple 3-Step Process
              </h2>
              <div className="grid gap-16">
                {[
                  { step: '1', title: 'Paste Link', desc: `Paste the ${currentView} URL into the input field above.` },
                  { step: '2', title: 'Pick Quality', desc: 'Click Start and choose the format or quality you need.' },
                  { step: '3', title: 'Save File', desc: 'Wait for the conversion and click Download to save it.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-10 items-start">
                    <div className="bg-white text-gray-900 w-16 h-16 rounded-3xl flex items-center justify-center shrink-0 font-black text-3xl shadow-xl">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-2xl font-black mb-4 uppercase tracking-tight">{item.title}</h4>
                      <p className="text-gray-300 font-medium text-xl leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Device Support */}
          <section className="text-center mb-32 py-20 border-y border-gray-100">
            <h2 className="text-3xl md:text-4xl font-black mb-16 uppercase tracking-tighter text-gray-900">Works on all platforms</h2>
            <div className="flex flex-wrap justify-center gap-12 md:gap-32">
              {[
                { icon: <Monitor className="w-16 h-16" />, label: 'Windows / Mac' },
                { icon: <Smartphone className="w-16 h-16" />, label: 'Android / iOS' },
                { icon: <Globe className="w-16 h-16" />, label: 'Chrome / Safari' }
              ].map((device, i) => (
                <div key={i} className="flex flex-col items-center gap-6 group">
                  <div className="bg-gray-50 p-10 rounded-[2.5rem] group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all text-gray-400">
                    {device.icon}
                  </div>
                  <span className="font-black text-sm uppercase tracking-widest text-gray-400 group-hover:text-gray-900 transition-colors">{device.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ Section */}
          <section className="max-w-4xl mx-auto mb-32">
            <div className="flex items-center gap-4 mb-16 justify-center">
              <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-200">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Help Center</h2>
            </div>
            <div className="space-y-4">
              <FAQItem
                question={`Can I use Y2Mate ${currentView} downloader on mobile?`}
                answer={`Yes! Our website is fully responsive and works perfectly on all mobile devices and tablets using any modern browser like Chrome or Safari.`}
              />
              <FAQItem
                question="Is there a limit on file size?"
                answer="We support downloading videos of almost any length. However, extremely long videos (over 5 hours) may take a few minutes to process."
              />
              <FAQItem
                question="Where are the downloaded files saved?"
                answer="By default, all files are saved in your device's 'Downloads' folder. You can usually access this from your browser's download manager."
              />
              <FAQItem
                question="Does Y2Mate store my data?"
                answer="No, we do not store your search history or personal data. Your privacy and security are our top priorities."
              />
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {selectedVideo && (
        <DownloadPanel
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </div>
  );
};

export default App;
