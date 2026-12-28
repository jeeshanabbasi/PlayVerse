import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Dices, History, Target, ArrowUpRight } from 'lucide-react';
import { useQuickPlay } from '@context/index';
import { gamesCatalog } from '@data/games';
import { getStoredJson, playUiClick } from '@utils/index';

function getRecentGame() {
  try {
    const history = getStoredJson('playverse_history', []);
    const slug = Array.isArray(history) ? history[0] : null;
    return gamesCatalog.find((game) => game.id === slug) ?? null;
  } catch {
    return null;
  }
}

export const HomeMiniFeaturesSection = memo(function HomeMiniFeaturesSection() {
  const { openGame } = useQuickPlay();
  const recentGame = useMemo(() => getRecentGame(), []);

  const openRandomGame = () => {
    playUiClick();
    const game = gamesCatalog[Math.floor(Math.random() * gamesCatalog.length)];
    if (game) openGame(game.id);
  };

  const openRecentGame = () => {
    playUiClick();
    if (recentGame) openGame(recentGame.id);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      className="grid gap-3 md:grid-cols-3"
      aria-label="Quick PlayVerse features"
    >
      <button
        type="button"
        onClick={openRandomGame}
        className="group flex min-h-32 items-center gap-4 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/12 via-surface to-surface p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-primary/40"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/15 text-primary transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
          <Dices className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Lucky pick</span>
          <span className="mt-1 block text-lg font-bold text-text">Surprise me</span>
          <span className="mt-1 block text-xs text-text-secondary">Open a random arcade game</span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => {
          playUiClick();
          document.getElementById('daily-challenge-title')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }}
        className="group flex min-h-32 items-center gap-4 rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 via-surface to-surface p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-accent/40"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
          <Target className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-accent">Mini mission</span>
          <span className="mt-1 block text-lg font-bold text-text">Beat today</span>
          <span className="mt-1 block text-xs text-text-secondary">Take on the daily challenge</span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={openRecentGame}
        disabled={!recentGame}
        className="group flex min-h-32 items-center gap-4 rounded-2xl border border-border bg-surface p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-border-hover disabled:cursor-default disabled:opacity-70 disabled:hover:translate-y-0"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-background/50 text-text-secondary transition-transform duration-300 group-hover:scale-105 group-hover:text-text">
          <History className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">Quick return</span>
          <span className="mt-1 block truncate text-lg font-bold text-text">
            {recentGame?.title ?? 'No recent game'}
          </span>
          <span className="mt-1 block truncate text-xs text-text-secondary">
            {recentGame ? 'Continue your latest session' : 'Play a game to start history'}
          </span>
        </span>
        {recentGame && <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text" aria-hidden="true" />}
      </button>
    </motion.section>
  );
});

export default HomeMiniFeaturesSection;
