
export type Platform = 'youtube' | 'instagram' | 'facebook' | 'tiktok' | 'twitter' | 'mp3';

export interface VideoFormat {
  quality: string;
  fileSize: string;
  type: 'mp4' | 'mp3' | 'm4a';
  bitrate?: string;
}

export interface VideoMetadata {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  author: string;
  viewCount: string;
  formats: VideoFormat[];
}

export interface ConversionState {
  isConverting: boolean;
  progress: number;
  status: 'idle' | 'processing' | 'completed' | 'error';
  targetFormat?: VideoFormat;
}
