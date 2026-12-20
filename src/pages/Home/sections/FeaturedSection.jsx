import { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GameCard } from '@game';
import { gamesCatalog } from '@data/games';
import { staggerContainer, staggerItem } from '@utils/index';

export const FeaturedSection = memo(function FeaturedSection() {
  const featuredGames = [...gamesCatalog]
    .sort((a, b) => Number(b.isTrending) - Number(a.isTrending) || b.plays - a.plays)
    .slice(0, 8);

  return (
    <section id="featured-grid" className="scroll-mt-20 space-y-6 md:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent">
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            <span>Pick up and play</span>
          </div>
          <h2 className="text-display-md font-bold tracking-tight text-text">Find your next favorite</h2>
          <p className="max-w-xl text-body-md text-text-secondary">
            Quick browser games, ready whenever you are.
          </p>
        </div>
        <Link
          to="/games"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-text transition hover:border-primary/40 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Browse all games
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 xl:grid-cols-4"
      >
        {featuredGames.map((game) => (
          <motion.div key={game.id} variants={staggerItem}>
            <GameCard
              id={game.id}
              title={game.title}
              image={game.image}
              genres={game.genres}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
});
