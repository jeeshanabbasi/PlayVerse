import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Dices, Heart, History, Sparkles, WandSparkles, X } from 'lucide-react';
import { useQuickPlay } from '@context/index';
import { gamesCatalog } from '@data/games';
import { getStoredJson, playUiClick, playUiTick } from '@utils/index';

function readJson(key, fallback) {
  try {
    const value = getStoredJson(key, fallback);
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function MagicMiniDock() {
  const [open, setOpen] = useState(false);
  const { openGame } = useQuickPlay();

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const launchRandom = (favoriteOnly = false) => {
    playUiClick();
    const favoriteIds = readJson('playverse_favorites', []);
    const pool = favoriteOnly
      ? gamesCatalog.filter((game) => favoriteIds.includes(game.id))
      : gamesCatalog;
    const choices = pool.length ? pool : gamesCatalog;
    const game = choices[Math.floor(Math.random() * choices.length)];
    setOpen(false);
    openGame(game.id);
  };

  const launchRecent = () => {
    const history = readJson('playverse_history', []);
    const recentGame = gamesCatalog.find((game) => history.includes(game.id));
    if (!recentGame) {
      launchRandom(false);
      return;
    }
    playUiClick();
    setOpen(false);
    openGame(recentGame.id);
  };

  const openRoulette = () => {
    playUiClick();
    setOpen(false);
    window.dispatchEvent(new Event('playverse_open_surprise_me'));
  };

  return (
    <aside
      aria-label="Magic mini actions"
      className="fixed bottom-20 left-4 z-40 sm:bottom-8 sm:left-8"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-16 left-0 w-64 rounded-2xl border border-primary/25 bg-surface/95 p-2 shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between px-2 py-1.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-text">Magic Mini</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-text-muted transition hover:bg-surface-hover hover:text-text"
                aria-label="Close magic mini"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-1 grid gap-1">
              <button
                type="button"
                onClick={openRoulette}
                onMouseEnter={playUiTick}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-primary/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Dices className="h-4.5 w-4.5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-text">Arcade roulette</span>
                  <span className="block text-[11px] text-text-muted">Spin for a surprise game</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => launchRandom(true)}
                onMouseEnter={playUiTick}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-accent/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Heart className="h-4.5 w-4.5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-text">Lucky favorite</span>
                  <span className="block text-[11px] text-text-muted">Choose from saved games</span>
                </span>
              </button>

              <button
                type="button"
                onClick={launchRecent}
                onMouseEnter={playUiTick}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-success/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
                  <History className="h-4.5 w-4.5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-text">Replay last</span>
                  <span className="block text-[11px] text-text-muted">Jump back into your latest game</span>
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => {
          playUiClick();
          setOpen((value) => !value);
        }}
        onMouseEnter={playUiTick}
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.94 }}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/35 bg-surface/90 text-primary shadow-[0_8px_30px_rgba(124,58,237,0.28)] backdrop-blur-xl transition hover:border-primary/60 hover:text-accent"
        aria-label={open ? 'Close magic mini actions' : 'Open magic mini actions'}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <WandSparkles className="h-5 w-5" />}
      </motion.button>
    </aside>
  );
}

export default MagicMiniDock;
