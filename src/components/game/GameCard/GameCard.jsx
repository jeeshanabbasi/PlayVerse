import { memo, useEffect, useState } from 'react';
import { Play, Info, Heart, Trophy } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { cn, getStoredItem, playUiTick, playUiClick } from '@utils/index';
import { useQuickPlay } from '@context/index';
import { useFavorites } from '@hooks/index';
import { CopyButton } from './CopyButton';

function getPersonalBest(gameId) {
  const score = Number(getStoredItem(`playverse.game.${gameId}.highScore`) || 0);
  return Number.isFinite(score) ? Math.max(0, score) : 0;
}

function getPlayCount(gameId) {
  const count = Number(getStoredItem(`playverse.game.${gameId}.playCount`) || 0);
  return Number.isFinite(count) ? Math.max(0, count) : 0;
}

function GameCardComponent({
  id,
  title,
  image,
  genres = [],
  className,
}) {
  const navigate = useNavigate();
  const slug = id;
  const [personalBest, setPersonalBest] = useState(() => getPersonalBest(id));
  const [playCount, setPlayCount] = useState(() => getPlayCount(id));
  const { openGame } = useQuickPlay();
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const refreshStats = () => {
      setPersonalBest(getPersonalBest(slug));
      setPlayCount(getPlayCount(slug));
    };
    window.addEventListener('playverse_stats_updated', refreshStats);
    window.addEventListener('storage', refreshStats);
    return () => {
      window.removeEventListener('playverse_stats_updated', refreshStats);
      window.removeEventListener('storage', refreshStats);
    };
  }, [slug]);

  const handleInfoClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    playUiClick();
    navigate(`/game/${slug}`);
  };

  const handlePlayClick = (e) => {
    e.preventDefault();
    playUiClick();
    openGame(slug);
  };

  return (
    <div className={cn('relative select-none', className)}>
      <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-200 hover:border-border-hover">

        {/* Thumbnail Container */}
        <Link
          to={`/play/${slug}`}
          onClick={handlePlayClick}
          onMouseEnter={playUiTick}
          className="relative block aspect-[16/10] overflow-hidden bg-surface-elevated"
        >
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-surface-elevated to-background" />
          )}
          
          {/* Favorite Heart Button (Absolute Position Top-Left) */}
          <button
            type="button"
            onClick={(e) => toggleFavorite(slug, e)}
            onMouseEnter={playUiTick}
            className={cn(
              'absolute top-3 left-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 cursor-pointer',
              isFavorite(slug)
                ? 'bg-primary/20 border-primary/40 text-primary opacity-100 shadow-[var(--shadow-glow)]'
                : 'bg-background/90 text-text-secondary border-border/60 hover:bg-background hover:text-text'
            )}
            title={isFavorite(slug) ? 'Remove from favorites' : 'Add to favorites'}
            aria-label={isFavorite(slug) ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
          >
            <Heart className={cn('h-4 w-4 transition-colors', isFavorite(slug) && 'fill-current text-primary')} />
          </button>

          {/* Info Icon Button (Absolute Position Top-Right) */}
          <button
            onClick={handleInfoClick}
            onMouseEnter={playUiTick}
            className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-text-secondary border border-border/60 transition-colors duration-200 hover:bg-background hover:text-text cursor-pointer"
            title="Game Info & Achievements"
            aria-label={`View achievements and controls for ${title}`}
          >
            <Info className="h-4.5 w-4.5" />
          </button>
        </Link>

        {/* Card Details */}
        <div className="flex flex-col flex-1 p-4 gap-3">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap gap-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Browser Ready
              </div>
              {playCount > 0 && (
                <div className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-success">
                  <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  Played {playCount}×
                </div>
              )}
            </div>
            <h3 className="text-heading-md text-text truncate">
              {title}
            </h3>
            <p className="text-body-sm text-text-muted mt-1">
              {genres.join(' · ')}
            </p>
            {personalBest > 0 && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-warning">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                Personal best: {personalBest.toLocaleString()}
              </p>
            )}
          </div>

          <div className="flex gap-2 mt-auto w-full">
            <Link
              to={`/play/${slug}`}
              onClick={handlePlayClick}
              onMouseEnter={playUiTick}
              className="btn-primary flex-1 justify-center text-body-sm py-2.5 shadow-[var(--shadow-soft)]"
            >
              <Play className="h-4 w-4 fill-current mr-1.5" />
              <span>Play in Browser</span>
            </Link>
            <CopyButton url={window.location.origin + `/play/${slug}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

export const GameCard = memo(GameCardComponent);
export default GameCard;
