
import React from 'react';
import { Play, Clock, Eye, Download } from 'lucide-react';
import { VideoMetadata } from '../../types';

interface VideoCardProps {
  video: VideoMetadata;
  onSelect: (video: VideoMetadata) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onSelect }) => {
  return (
    <div 
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
      onClick={() => onSelect(video)}
    >
      <div className="relative aspect-video">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1 font-medium">
          <Clock className="w-3 h-3" /> {video.duration}
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-indigo-600 p-3 rounded-full text-white shadow-xl">
            <Play className="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 line-clamp-2 mb-1 group-hover:text-indigo-600 transition-colors">
          {video.title}
        </h3>
        <p className="text-sm text-gray-500 mb-3">{video.author}</p>
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Eye className="w-3 h-3" /> {video.viewCount} views
          </div>
          <button className="bg-gray-100 group-hover:bg-indigo-600 group-hover:text-white text-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1">
            <Download className="w-3 h-3" /> Download
          </button>
        </div>
      </div>
    </div>
  );
};
