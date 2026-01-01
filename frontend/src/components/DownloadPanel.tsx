
import React, { useState, useEffect } from 'react';
import { VideoMetadata, VideoFormat } from '../../types';
import { Download, FileVideo, Music, Loader2, CheckCircle2, X, PlayCircle, ExternalLink, Settings } from 'lucide-react';

interface DownloadPanelProps {
  video: VideoMetadata;
  onClose: () => void;
}

interface FormatRowProps {
  format: VideoFormat;
  videoTitle: string;
}

const FormatRow: React.FC<FormatRowProps> = ({ format, videoTitle }) => {
  const [status, setStatus] = useState<'idle' | 'converting' | 'ready'>('idle');
  const [progress, setProgress] = useState(0);

  const handleAction = () => {
    if (status === 'idle') {
      setStatus('converting');
      setProgress(0);
    } else if (status === 'ready') {
      window.alert(`Downloading ${videoTitle} in ${format.resolution} (${format.ext})`);
    }
  };

  useEffect(() => {
    let interval: any;
    if (status === 'converting') {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStatus('ready');
            return 100;
          }
          return prev + Math.random() * 20;
        });
      }, 400);
    }
    return () => clearInterval(interval);
  }, [status]);

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
      <td className="py-4 px-4">
        <div className="flex flex-col">
          <span className="font-bold text-gray-800 uppercase text-sm">{format.resolution}</span>
          {format.bitrate && <span className="text-[10px] text-gray-400 font-medium tracking-wider">{format.bitrate}</span>}
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="text-sm font-medium text-gray-600">{format.size_mb}</span>
      </td>
      <td className="py-4 px-4 text-right">
        {status === 'idle' && (
          <button
            onClick={handleAction}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded font-bold text-sm transition-all flex items-center justify-center gap-2 ml-auto min-w-[120px]"
          >
            <Settings className="w-4 h-4" /> Convert
          </button>
        )}
        {status === 'converting' && (
          <div className="flex flex-col items-end gap-1 ml-auto min-w-[120px]">
            <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-600 h-full transition-all duration-300" 
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] font-bold text-indigo-600">{Math.round(progress)}% processing...</span>
          </div>
        )}
        {status === 'ready' && (
          <button
            onClick={handleAction}
            className="bg-[#28a745] hover:bg-[#218838] text-white px-5 py-2 rounded font-bold text-sm transition-all flex items-center justify-center gap-2 ml-auto min-w-[120px] animate-in zoom-in-95 duration-200"
          >
            <Download className="w-4 h-4" /> Download
          </button>
        )}
      </td>
    </tr>
  );
};

export const DownloadPanel: React.FC<DownloadPanelProps> = ({ video, onClose }) => {
  const [activeTab, setActiveTab] = useState<'mp4' | 'mp3' | 'm4a'>('mp4');

  const tabs = [
    { id: 'mp4' as const, label: 'Video', icon: <FileVideo className="w-4 h-4" /> },
    { id: 'mp3' as const, label: 'mp3', icon: <Music className="w-4 h-4" /> },
    { id: 'm4a' as const, label: 'Audio', icon: <PlayCircle className="w-4 h-4" /> },
  ];

  const filteredFormats = video.formats.filter(f => f.type === activeTab);

  return (
    <div className="fixed inset-0 z-[100] bg-white overflow-y-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="sticky top-0 bg-white border-b z-10 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1 rounded">
            <Download className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-lg">Download Control Center</span>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Side Info */}
          <div className="lg:w-1/3">
            <div className="sticky top-24">
              <div className="relative rounded-2xl overflow-hidden shadow-xl mb-6 group">
                <img src={video.thumbnail} className="w-full object-cover aspect-video" alt="" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-16 h-16 text-white" />
                </div>
                <div className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-0.5 rounded text-xs font-bold">
                  {video.duration}
                </div>
              </div>
              <h1 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{video.title}</h1>
              <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                <span className="font-medium text-indigo-600">{video.author}</span>
                <span>•</span>
                <span>{video.viewCount} views</span>
              </div>
              
              <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-xl flex gap-3">
                <Settings className="w-5 h-5 text-yellow-600 shrink-0" />
                <p className="text-xs text-yellow-800 leading-relaxed">
                  <strong>Tip:</strong> If the download button doesn't respond, try right-clicking and selecting "Save link as...".
                </p>
              </div>
            </div>
          </div>

          {/* Format Selection */}
          <div className="lg:w-2/3">
            <div className="flex border-b border-gray-200 mb-6">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-8 py-4 font-bold text-sm transition-all relative ${
                    activeTab === tab.id 
                      ? 'text-indigo-600' 
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full" />
                  )}
                </button>
              ))}
            </div>

            <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Resolution</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">File Size</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFormats.length > 0 ? (
                    filteredFormats.map((format, idx) => (
                      <FormatRow key={`${activeTab}-${idx}`} format={format} videoTitle={video.title} />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="py-12 text-center text-gray-400 text-sm italic">
                        No {activeTab.toUpperCase()} formats available for this video.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 border rounded-xl hover:border-indigo-100 transition-colors">
                <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-indigo-600" /> Convert to other formats
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  You can also convert this video to AAC, OGG, or WMA formats by visiting our advanced converter.
                </p>
              </div>
              <div className="p-5 border rounded-xl hover:border-blue-100 transition-colors">
                <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                  <Download className="w-4 h-4 text-blue-600" /> Browser Extension
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Download videos faster directly from YouTube with our free browser extension.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
