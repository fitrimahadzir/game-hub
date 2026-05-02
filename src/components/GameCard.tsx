import { Play, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Game } from '../types';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const isComingSoon = game.isComingSoon;

  return (
    <motion.div
      whileHover={isComingSoon ? {} : { y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="h-full"
    >
      <Card className={`overflow-hidden bg-card/40 backdrop-blur-xl border-white/10 group h-full flex flex-col transition-colors ${isComingSoon ? 'cursor-default border-dashed' : 'cursor-pointer hover:bg-card/60'}`}>
        {!isComingSoon && (
          <CardHeader className="p-0 relative aspect-video overflow-hidden">
            <img
              src={game.thumbnail}
              alt={game.title}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110`}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Link to={game.path}>
                <Button size="icon" className="rounded-full w-12 h-12 bg-brand-accent text-background hover:opacity-90">
                  <Play className="w-6 h-6 fill-current" />
                </Button>
              </Link>
            </div>
            <Badge className="absolute top-2 right-2 bg-zinc-950/80 backdrop-blur-md border border-brand-accent/30 text-brand-accent font-medium px-2 py-0.5">
              {game.category}
            </Badge>
          </CardHeader>
        )}
        <CardContent className={`p-4 flex-1 ${isComingSoon ? 'flex flex-col justify-center items-center text-center py-12' : ''}`}>
          <h3 className={`text-xl font-bold mb-2 transition-opacity ${isComingSoon ? 'text-white/50' : 'text-brand-accent group-hover:opacity-80'}`}>
            {game.title}
          </h3>
          <p className={`text-sm ${isComingSoon ? 'text-white/30' : 'text-white/70 line-clamp-2'}`}>
            {game.description}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          {isComingSoon ? (
            <Button disabled className="w-full bg-white/5 text-white/40 border-white/10 cursor-not-allowed">
              Coming Soon
            </Button>
          ) : (
            <div className="flex gap-2 w-full">
              <Link to={game.path} className="flex-1">
                <Button className="w-full bg-brand-accent hover:opacity-90 text-background border-none">
                  Play Now
                </Button>
              </Link>
              {game.iframeUrl && (
                <a 
                  href={game.iframeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button 
                    variant="outline" 
                    size="icon" 
                    title="Open Game Site"
                    className="border-brand-accent/30 text-brand-accent hover:bg-brand-accent/10 hover:text-brand-accent"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
              )}
            </div>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
