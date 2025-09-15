export interface SuggestedWebinar {
  id: number;
  title: string;
  by: string;
  credits: string;
  highlight: string;
  thumbnailUrl: string;
  duration: string;
  likes: number;
  comments: number;
  views: number;
  action: string;
  expiring?: string;
}