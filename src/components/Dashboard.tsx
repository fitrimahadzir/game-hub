import { ArrowLeft, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CATEGORIES, GAMES } from '../constants';
import { GameCard } from './GameCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { supabase } from '../lib/supabase';
import { Game } from '../types';
import { Navbar } from './Navbar';

export function Dashboard() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [games, setGames] = useState<Game[]>(GAMES);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [supabaseConnected, setSupabaseConnected] = useState<boolean>(false);

  useEffect(() => {
    async function fetchGames() {
      if (!supabase) {
        setGames(GAMES);
        setIsLoading(false);
        return;
      }
      
      const { data, error } = await supabase.from('gamelist').select('*');
      if (error) {
        console.error('Supabase error:', error);
        setGames(GAMES); // Fallback to standard
        setSupabaseConnected(false);
      } else if (data) {
        setSupabaseConnected(true);
        if (data.length > 0) {
          const mapData = data.map((g, index) => ({
            id: g.id?.toString() || `db-${index}`,
            title: g.title,
            description: g.description,
            thumbnail: g.thumbnail,
            category: g.category,
            path: g.path,
            iframeUrl: g.iframe_url || g.iframeUrl,
            isComingSoon: g.is_coming_soon
          }));
          setGames(mapData as Game[]);
        } else {
          setGames([]);
        }
      }
      setIsLoading(false);
    }
    fetchGames();
  }, []);

  const filteredGames = games.filter((game) => {
    const matchesSearch = (game.title || '').toLowerCase().includes(search.toLowerCase()) ||
                         (game.description || '').toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (a.isComingSoon === b.isComingSoon) return 0;
    return a.isComingSoon ? 1 : -1;
  });

  return (
    <div className="min-h-screen text-white relative flex flex-col">
      <Navbar />
      
      <div className="p-6 md:p-12">
        {/* Home Link - Desktop Only */}
        <div className="hidden md:block absolute top-12 right-12 z-50">
          <a href="https://fitrimahadzir.my/" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="bg-white/5 border-white/10 text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-md">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to main site
            </Button>
          </a>
        </div>

        {/* Header */}
        <header className="max-w-7xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <div>
              <h1 className="hidden md:block text-5xl md:text-7xl mb-4" style={{ fontFamily: "'Carena', sans-serif" }}>
                GAME<span className="text-brand-accent">HUB</span>
              </h1>
              <p className="text-white/60 text-lg max-w-md">
                A collection of my web-based game projects.
              </p>
            </div>

          <div className="flex flex-col gap-4 w-full md:w-96">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                placeholder="Search games..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-white/5 border-white/10 focus:bg-white/10 focus:ring-brand-accent text-white placeholder:text-white/30 backdrop-blur-md"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Badge
                  key={`cat-${cat}`}
                  variant={selectedCategory === cat ? 'default' : 'outline'}
                  className={`cursor-pointer transition-all ${
                    selectedCategory === cat 
                      ? 'bg-brand-accent text-background hover:opacity-90' 
                      : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:bg-white/10 backdrop-blur-sm'
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Badge>
              ))}
            </div>
          </div>
        </motion.div>
      </header>

      {/* Grid */}
      <main className="max-w-7xl mx-auto">
        {isLoading ? (
          <div className="flex justify-center items-center py-24">
            <div className="w-8 h-8 rounded-full border-2 border-brand-accent border-t-transparent animate-spin"></div>
          </div>
        ) : filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map((game, index) => (
              <motion.div
                key={game.id || `game-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="h-full"
              >
                <GameCard game={game} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-zinc-500 text-xl">No games found matching your criteria.</p>
            <button 
              onClick={() => { setSearch(''); setSelectedCategory('All'); }}
              className="text-brand-accent hover:underline mt-2"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 text-white/40 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 GameHub. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white/70">Privacy</a>
          <a href="#" className="hover:text-white/70">Terms</a>
          <a href="#" className="hover:text-white/70">Support</a>
        </div>
      </footer>
    </div>
  </div>
);
}
