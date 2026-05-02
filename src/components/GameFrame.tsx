import { ArrowLeft, Maximize2, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

interface GameFrameProps {
  src: string;
  title: string;
}

export function GameFrame({ src, title }: GameFrameProps) {
  const navigate = useNavigate();

  const handleRefresh = () => {
    const iframe = document.getElementById('game-iframe') as HTMLIFrameElement;
    if (iframe) {
      iframe.src = iframe.src;
    }
  };

  const handleFullscreen = () => {
    const iframe = document.getElementById('game-iframe');
    if (iframe?.requestFullscreen) {
      iframe.requestFullscreen();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-black">
      {/* Game Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-card/80 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/')}
            className="text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-bold text-white tracking-tight">{title}</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            className="text-zinc-400 hover:text-white hover:bg-zinc-800"
            title="Restart Game"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleFullscreen}
            className="text-zinc-400 hover:text-white hover:bg-zinc-800"
            title="Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Game Container */}
      <div className="flex-1 relative overflow-hidden">
        <iframe
          id="game-iframe"
          src={src}
          className="w-full h-full border-none"
          title={title}
          allow="fullscreen"
        />
      </div>
    </div>
  );
}
