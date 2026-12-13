import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDebounce } from './useDebounce';
import { gamesCatalog } from '@data/games';
import { getStoredItem, setStoredItem } from '@utils/index';

export const INITIAL_GAME_FILTERS = {
  genre: 'all',
  platform: 'all',
  difficulty: 'all',
  rating: 'any',
  popularity: 'any',
  status: 'any',
  sort: 'trending',
  quick: 'all',
};

function matchesSearch(game, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    game.title.toLowerCase().includes(q) ||
    game.genres.some((g) => g.toLowerCase().includes(q)) ||
    game.platforms.some((p) => p.toLowerCase().includes(q))
  );
}

function matchesPopularity(game, popularity) {
  if (popularity === 'any') return true;
  if (popularity === 'hot') return game.plays >= 1_000_000;
  if (popularity === 'popular') return game.plays >= 100_000;
  if (popularity === 'rising') return game.plays < 100_000 && game.isTrending;
  return true;
}

function matchesQuick(game, quick) {
  if (quick === 'all') return true;
  if (quick === 'free') return game.price === 0;
  if (quick === 'trending') return game.isTrending;
  if (quick === 'new') return game.isNew;
  if (quick === 'multiplayer') {
    return game.genres.some((g) =>
      ['Action', 'Shooter', 'Sports', 'Fighting', 'Racing'].includes(g),
    );
  }
  if (quick === 'singleplayer') {
    return game.genres.some((g) =>
      ['Adventure', 'Puzzle', 'Horror', 'RPG', 'Simulation'].includes(g),
    );
  }
  return true;
}

function getRecentGameOrder() {
  try {
    const history = JSON.parse(localStorage.getItem('playverse_history') || '[]');
    return new Map(Array.isArray(history) ? history.map((gameId, index) => [gameId, index]) : []);
  } catch {
    return new Map();
  }
}

function sortGames(list, sort) {
  const next = [...list];
  switch (sort) {
    case 'recently-played': {
      const recentOrder = getRecentGameOrder();
      return next.sort((a, b) => {
        const orderA = recentOrder.get(a.id) ?? Infinity;
        const orderB = recentOrder.get(b.id) ?? Infinity;
        return orderA - orderB || a.title.localeCompare(b.title);
      });
    }
    case 'difficulty': {
      const difficultyOrder = { Easy: 0, Medium: 1, Hard: 2 };
      return next.sort(
        (a, b) =>
          (difficultyOrder[a.difficulty] ?? Infinity) -
            (difficultyOrder[b.difficulty] ?? Infinity) ||
          a.title.localeCompare(b.title),
      );
    }
    case 'newest':
      return next.sort((a, b) => b.releasedAt - a.releasedAt);
    case 'most-played':
      return next.sort((a, b) => b.plays - a.plays);
    case 'personal-best':
      return next.sort((a, b) => {
        const scoreA = Number(localStorage.getItem(`playverse.game.${a.id}.highScore`) || 0);
        const scoreB = Number(localStorage.getItem(`playverse.game.${b.id}.highScore`) || 0);
        return scoreB - scoreA || a.title.localeCompare(b.title);
      });
    case 'highest-rated':
      return next.sort((a, b) => b.rating - a.rating || b.plays - a.plays);
    case 'alphabetical':
      return next.sort((a, b) => a.title.localeCompare(b.title));
    case 'trending':
    default:
      return next.sort(
        (a, b) =>
          Number(b.isTrending) - Number(a.isTrending) ||
          b.plays - a.plays ||
          b.rating - a.rating,
      );
  }
}

export function useGamesExplorer(source = gamesCatalog) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(() => {
    const savedSort = getStoredItem('playverse_catalog_sort');
    const validSorts = ['trending', 'recently-played', 'difficulty', 'personal-best', 'most-played', 'highest-rated', 'alphabetical', 'newest'];
    return {
      ...INITIAL_GAME_FILTERS,
      sort: validSorts.includes(savedSort) ? savedSort : INITIAL_GAME_FILTERS.sort,
    };
  });
  const [isLoading, setIsLoading] = useState(true);
  const [favUpdateKey, setFavUpdateKey] = useState(0);
  const [statsUpdateKey, setStatsUpdateKey] = useState(0);
  const debouncedQuery = useDebounce(query, 280);

  useEffect(() => {
    const handleViewReset = () => {
      setFilters((prev) => ({ ...prev, sort: INITIAL_GAME_FILTERS.sort }));
    };
    window.addEventListener('playverse_view_preferences_updated', handleViewReset);
    return () => window.removeEventListener('playverse_view_preferences_updated', handleViewReset);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const handleFavUpdate = () => setFavUpdateKey((k) => k + 1);
    const handleStatsUpdate = () => setStatsUpdateKey((key) => key + 1);
    window.addEventListener('playverse_favorites_updated', handleFavUpdate);
    window.addEventListener('playverse_stats_updated', handleStatsUpdate);
    return () => {
      window.removeEventListener('playverse_favorites_updated', handleFavUpdate);
      window.removeEventListener('playverse_stats_updated', handleStatsUpdate);
    };
  }, []);

  const setFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    if (key === 'sort') setStoredItem('playverse_catalog_sort', value);
  }, []);

  const setQuick = useCallback((quick) => {
    setFilters((prev) => ({ ...prev, quick }));
  }, []);

  const clearFilters = useCallback(() => {
    setQuery('');
    setFilters(INITIAL_GAME_FILTERS);
    setStoredItem('playverse_catalog_sort', INITIAL_GAME_FILTERS.sort);
  }, []);

  const results = useMemo(() => {
    const filtered = source.filter((game) => {
      if (!matchesSearch(game, debouncedQuery)) return false;
      if (filters.genre === 'unplayed') {
        if (Number(localStorage.getItem(`playverse.game.${game.id}.playCount`) || 0) > 0) return false;
      } else if (filters.genre === 'played') {
        if (Number(localStorage.getItem(`playverse.game.${game.id}.playCount`) || 0) === 0) return false;
      } else if (filters.genre === 'recorded') {
        if (Number(localStorage.getItem(`playverse.game.${game.id}.highScore`) || 0) <= 0) return false;
      } else if (filters.genre === 'favorites') {
        try {
          const raw = localStorage.getItem('playverse_favorites');
          const favs = raw ? JSON.parse(raw) : [];
          if (!favs.includes(game.id)) return false;
        } catch {
          return false;
        }
      } else if (filters.genre !== 'all' && !game.genres.some((g) => g.toLowerCase() === filters.genre.toLowerCase())) {
        return false;
      }
      if (filters.platform !== 'all' && !game.platforms.includes(filters.platform)) return false;
      if (filters.difficulty !== 'all' && game.difficulty !== filters.difficulty) return false;
      if (filters.rating !== 'any' && game.rating < Number(filters.rating)) return false;
      if (!matchesPopularity(game, filters.popularity)) return false;
      if (filters.status !== 'any' && game.status !== filters.status) return false;
      if (!matchesQuick(game, filters.quick)) return false;
      return true;
    });

    return sortGames(filtered, filters.sort);
  }, [source, debouncedQuery, filters, favUpdateKey, statsUpdateKey]);

  const hasActiveFilters = useMemo(() => {
    return (
      Boolean(query.trim()) ||
      filters.genre !== 'all' ||
      filters.platform !== 'all' ||
      filters.difficulty !== 'all' ||
      filters.rating !== 'any' ||
      filters.popularity !== 'any' ||
      filters.status !== 'any' ||
      filters.quick !== 'all' ||
      filters.sort !== 'trending'
    );
  }, [query, filters]);

  return {
    query,
    setQuery,
    filters,
    setFilter,
    setQuick,
    clearFilters,
    results,
    total: source.length,
    matching: results.length,
    isSearching: query !== debouncedQuery,
    isLoading,
    hasActiveFilters,
    debouncedQuery,
  };
}
