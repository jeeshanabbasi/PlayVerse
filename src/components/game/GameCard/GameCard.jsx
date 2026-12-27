import { memo, useEffect, useState } from 'react';
import { Play, Info, Heart, Trophy, Star, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { cn, getStoredItem, playUiTick, playUiClick } from '@utils/index';
import { useQuickPlay } from '@context/index';
import { useFavorites } from '@hooks/index';
import { CopyButton } from './CopyButton';
import { gamesCatalog } from '@data/games';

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
  const catalogGame = gamesCatalog.find((game) => game.id === slug);
  const rating = catalogGame?.rating;
  const plays = catalogGame?.plays;
  const isNew = catalogGame?.isNew;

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
    <article className={cn('relative h-full select-none', className)}>
      <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-[0_10px_35px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_45px_rgba(0,0,0,0.24)]">
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-elevated">
          <Link
            to={`/play/${slug}`}
            onClick={handlePlayClick}
            onMouseEnter={playUiTick}
            className="absolute inset-0"
            aria-label={`Play ${title}`}
          >
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-surface-elevated to-background" />
          )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
          </Link>

          <div className="absolute left-3 top-3 z-20 flex items-center gap-2">
            {isNew && (
              <span className="rounded-full border border-accent/30 bg-accent/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-accent backdrop-blur-md">
                New
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Browser ready
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => toggleFavorite(slug, e)}
            onMouseEnter={playUiTick}
            className={cn(
              'absolute bottom-3 right-14 z-20 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 cursor-pointer',
              isFavorite(slug)
                ? 'bg-primary/20 border-primary/40 text-primary opacity-100 shadow-[var(--shadow-glow)]'
                : 'bg-background/90 text-text-secondary border-border/60 hover:bg-background hover:text-text'
            )}
            title={isFavorite(slug) ? 'Remove from favorites' : 'Add to favorites'}
            aria-label={isFavorite(slug) ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
          >
            <Heart className={cn('h-4 w-4 transition-colors', isFavorite(slug) && 'fill-current text-primary')} />
          </button>

          <button
            onClick={handleInfoClick}
            onMouseEnter={playUiTick}
            className="absolute bottom-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-text-secondary border border-border/60 transition-colors duration-200 hover:bg-background hover:text-text cursor-pointer"
            title="Game Info & Achievements"
            aria-label={`View achievements and controls for ${title}`}
          >
            <Info className="h-4.5 w-4.5" />
          </button>

          {playCount > 0 && (
            <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-success backdrop-blur-md">
              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              Played {playCount}×
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
          <div className="min-w-0 space-y-2">
            <div className="flex items-start justify-between gap-3">
              <h3 className="min-w-0 truncate text-lg font-bold tracking-tight text-text">
              {title}
              </h3>
              {rating && (
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-warning">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  {rating}
                </span>
              )}
            </div>
            <p className="truncate text-xs text-text-muted">
              {genres.join(' · ')}
            </p>
            {plays > 0 && (
              <p className="inline-flex items-center gap-1.5 text-[11px] text-text-secondary">
                <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {plays.toLocaleString()} plays
              </p>
            )}
            {personalBest > 0 && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-warning">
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
              className="btn-primary flex-1 justify-center rounded-xl py-2.5 text-sm shadow-[var(--shadow-soft)]"
            >
              <Play className="h-4 w-4 fill-current mr-1.5" />
              <span>Play now</span>
            </Link>
            <CopyButton url={window.location.origin + `/play/${slug}`} />
          </div>
        </div>
      </div>
    </article>
  );
}

export const GameCard = memo(GameCardComponent);
export default GameCard;
