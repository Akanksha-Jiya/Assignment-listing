export interface Webinar {
  id?: number;
  title: string;
  by: string;
  duration?: string;
  credits?: string;
  highlight?: string;
  action?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  category?: string;
  type?: 'live' | 'upcoming' | 'continue' | 'cardiology' | 'suggested';
  goesLiveOn?: string;
}
