import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Gamepad2, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gamesCatalog } from '@data/games';
import { getStoredItem, getStoredJson } from '@utils/index';

function readJson(key, fallback = []) {
  try {
    const value = getStoredJson(key, fallback);
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function getPulseStats() {
  const history = readJson('playverse_history');
  const favorites = readJson('playverse_favorites');
  const dailyHistory = readJson('playverse_daily_history');
  let totalPlays = 0;

  gamesCatalog.forEach((game) => {
    const value = Number(getStoredItem(`playverse.game.${game.id}.playCount`) || 0);
    totalPlays += Number.isFinite(value) ? Math.max(0, value) : 0;
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let streak = 0;
  const cursor = new Date(today);

  while (dailyHistory.includes(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    totalPlays,
    favoriteCount: favorites.length,
    streak,
    recentCount: new Set(history).size,
  };
}

export const HomePulseSection = memo(function HomePulseSection() {
  const stats = useMemo(() => getPulseStats(), []);

  const cards = [
    {
      label: 'Games played',
      value: stats.totalPlays,
      detail: `${stats.recentCount} in your recent lineup`,
      icon: Gamepad2,
      tone: 'text-primary',
      surface: 'bg-primary/10 border-primary/20',
    },
    {
      label: 'Daily streak',
      value: `${stats.streak} day${stats.streak === 1 ? '' : 's'}`,
      detail: stats.streak > 0 ? 'Keep the run alive' : 'Start today with a challenge',
      icon: Flame,
      tone: 'text-warning',
      surface: 'bg-warning/10 border-warning/20',
    },
    {
      label: 'Favorites',
      value: stats.favoriteCount,
      detail: 'Saved for quick play',
      icon: Heart,
      tone: 'text-accent',
      surface: 'bg-accent/10 border-accent/20',
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      className="grid gap-3 sm:grid-cols-3"
      aria-label="PlayVerse activity summary"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.label}
            to={card.label === 'Favorites' ? '/favorites' : card.label === 'Daily streak' ? '/#daily-challenge-title' : '/stats'}
            className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition duration-200 hover:-translate-y-0.5 hover:border-border-hover"
          >
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${card.surface} ${card.tone}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-muted">{card.label}</p>
              <p className="mt-1 text-xl font-bold tabular-nums text-text">{card.value}</p>
              <p className="mt-0.5 truncate text-xs text-text-secondary">{card.detail}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-text" aria-hidden="true" />
          </Link>
        );
      })}
    </motion.section>
  );
});

export default HomePulseSection;
