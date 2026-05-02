import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { GameFrame } from './GameFrame';
import { GAMES } from '../constants';
import { supabase } from '../lib/supabase';
import { Game } from '../types';
import { Navbar } from './Navbar';

export function DynamicGamePlayer() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function resolveGame() {
      setLoading(true);
      const currentPath = `/${slug}`;

      // 1. Check static constants first
      const staticGame = GAMES.find(g => g.path === currentPath);
      if (staticGame) {
        setGame(staticGame);
        setLoading(false);
        return;
      }

      // 2. Check Supabase
      if (supabase) {
        try {
          const { data, error } = await supabase
            .from('gamelist')
            .select('*')
            .eq('path', currentPath)
            .single();

          if (data && !error) {
            setGame({
              id: data.id?.toString(),
              title: data.title,
              description: data.description,
              thumbnail: data.thumbnail,
              category: data.category,
              path: data.path,
              iframeUrl: data.iframe_url || data.iframeUrl,
              isComingSoon: data.is_coming_soon
            });
          }
        } catch (err) {
          console.error('Error resolving game from Supabase:', err);
        }
      }

      setLoading(false);
    }

    resolveGame();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-brand-accent border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!game || !game.iframeUrl) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <h2 className="text-2xl text-white mb-4">Game not found</h2>
          <p className="text-white/60 mb-8">We couldn't find the game you're looking for.</p>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-brand-accent text-background rounded-full hover:opacity-90 transition-opacity"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 relative">
        <GameFrame src={game.iframeUrl} title={game.title} />
      </div>
    </div>
  );
}
