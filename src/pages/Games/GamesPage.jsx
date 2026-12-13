import { memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, List, RotateCcw } from 'lucide-react';
import { Container } from '@components/layout';
import { pageFade } from '@utils/index';
import { useGamesExplorer } from '@hooks/index';
import { GAME_DIFFICULTIES } from '@data/games';
import { GamesHero, GamesFilters, GamesGrid, DailyArcadePick, RecentlyPlayedRow } from './sections';

function GamesPageComponent() {
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('playverse_games_view') === 'list' ? 'list' : 'grid';
    } catch {
      return 'grid';
    }
  });

  useEffect(() => {
    const handleViewReset = () => setViewMode('grid');
    window.addEventListener('playverse_view_preferences_updated', handleViewReset);
    return () => window.removeEventListener('playverse_view_preferences_updated', handleViewReset);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('playverse_games_view', viewMode);
    } catch {
      // View preference is optional when storage is unavailable.
    }
  }, [viewMode]);

  const {
    query,
    setQuery,
    filters,
    setFilter,
    results,
    total,
    matching,
    isLoading,
    hasActiveFilters,
    clearFilters,
  } = useGamesExplorer();

  return (
    <motion.div
      initial={pageFade.initial}
      animate={pageFade.animate}
      exit={pageFade.exit}
      transition={pageFade.transition}
      className="pb-16"
    >
      <Container className="pt-8 md:pt-12 space-y-8 md:space-y-12">
        {/* GamesHero handles only page title & search input */}
        <GamesHero
          query={query}
          onQueryChange={setQuery}
          onClear={() => setQuery('')}
          games={results}
          matching={matching}
          total={total}
        />

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1">
            <GamesFilters
              genre={filters.genre}
              onGenreChange={(val) => setFilter('genre', val)}
            />
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <div className="flex rounded-xl border border-border bg-surface p-1" role="group" aria-label="Catalog view">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${viewMode === 'grid' ? 'bg-primary/15 text-primary' : 'text-text-muted hover:text-text'}`}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${viewMode === 'list' ? 'bg-primary/15 text-primary' : 'text-text-muted hover:text-text'}`}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <span
              className="rounded-lg border border-border bg-surface px-2.5 py-2 text-xs font-semibold tabular-nums text-text-secondary"
              role="status"
              aria-live="polite"
            >
              {matching} of {total}
            </span>
            <label className="flex items-center gap-2 text-sm text-text-secondary">
              Difficulty
              <select
                value={filters.difficulty}
                onChange={(event) => setFilter('difficulty', event.target.value)}
                className="rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text outline-none focus:border-primary/50"
              >
                <option value="all">All</option>
                {GAME_DIFFICULTIES.map((difficulty) => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-text-secondary">
              Sort
              <select
                value={filters.sort}
                onChange={(event) => setFilter('sort', event.target.value)}
                className="rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text outline-none focus:border-primary/50"
              >
                <option value="trending">Trending</option>
                <option value="recently-played">Recently played</option>
                <option value="difficulty">Difficulty: Easy to Hard</option>
                <option value="personal-best">Personal Best</option>
                <option value="most-played">Most played</option>
                <option value="highest-rated">Highest rated</option>
                <option value="alphabetical">A-Z</option>
              </select>
            </label>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-text-muted transition hover:bg-surface-hover hover:text-text"
                title="Clear search, filters, and sorting"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Clear
              </button>
            )}
          </div>
        </div>

        <RecentlyPlayedRow />
        <DailyArcadePick />

        {/* GamesGrid handles the simplified 12 classics grid */}
        <div className="pt-2 md:pt-4">
          <GamesGrid
            games={results}
            viewMode={viewMode}
            isLoading={isLoading}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={clearFilters}
          />
        </div>
      </Container>
    </motion.div>
  );
}

export const GamesPage = memo(GamesPageComponent);
export default GamesPage;
