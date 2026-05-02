export interface Game {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: 'Puzzle' | 'Action' | 'Casual' | 'Arcade';
  path: string;
  iframeUrl?: string;
  isComingSoon?: boolean;
}
