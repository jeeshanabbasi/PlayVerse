import { useState, useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Check, Copy } from 'lucide-react';
import { Header } from '@components/layout/Header';
import { BottomNav } from '@components/layout/BottomNav';
import { NAV_ITEMS } from '@constants/navigation';
import { Footer } from '@components/layout/Footer';
import { SettingsDrawer } from '@components/layout/Header/SettingsDrawer';
import { QuickPlayProvider, useToast } from '@context/index';
import { CommandPalette, SurpriseMeModal, ArcadeScreensaver, TrophyCelebrationModal, QuickRollDock, ShortcutGuideModal, MagicMiniDock } from '@components/common';
import { useKonamiCode } from '@hooks/index';
import { getStoredItem, setStoredItem } from '@utils/index';
import { gamesCatalog } from '@data/games';

export function MainLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [surpriseMeOpen, setSurpriseMeOpen] = useState(false);
  const [shortcutGuideOpen, setShortcutGuideOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [pageLinkCopied, setPageLinkCopied] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    const routeTitles = {
      '/': 'Home',
      '/games': 'Games',
      '/discover': 'Discover',
      '/about': 'About',
      '/search': 'Search',
      '/stats': 'Player Stats',
      '/favorites': 'Favorites',
    };

    let title = routeTitles[location.pathname];
    const gameMatch = location.pathname.match(/^\/(game|play)\/([^/]+)/);

    if (gameMatch) {
      const game = gamesCatalog.find((item) => item.id === gameMatch[2]);
      if (game) title = gameMatch[1] === 'play' ? `Play ${game.title}` : game.title;
    }

    document.title = title ? `${title} | PlayVerse` : 'Page Not Found | PlayVerse';

    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }

    description.setAttribute(
      'content',
      title ? `Explore ${title.replace(' | PlayVerse', '')} on PlayVerse.` : 'Browse PlayVerse arcade games.',
    );
  }, [location.pathname]);

  useEffect(() => {
    let wasOffline = typeof navigator !== 'undefined' && navigator.onLine === false;

    if (wasOffline) {
      addToast({
        title: 'You are offline',
        description: 'Saved games and local progress remain available.',
        variant: 'warning',
      });
    }

    const handleOffline = () => {
      wasOffline = true;
      addToast({
        title: 'Connection lost',
        description: 'PlayVerse will keep your local progress safe.',
        variant: 'warning',
      });
    };

    const handleOnline = () => {
      if (!wasOffline) return;
      wasOffline = false;
      addToast({
        title: 'Back online',
        description: 'Your connection has been restored.',
        variant: 'success',
      });
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, [addToast]);

  useEffect(() => {
    const storedTheme = getStoredItem('playverse_accent_theme') || 'purple';
    const compactDensity = getStoredItem('playverse_compact_density') === 'true';
    document.documentElement.setAttribute('data-accent-theme', storedTheme);
    document.documentElement.setAttribute('data-density', compactDensity ? 'compact' : 'comfortable');

    const handleOpenSurpriseMe = () => setSurpriseMeOpen(true);
    window.addEventListener('playverse_open_surprise_me', handleOpenSurpriseMe);
    return () => window.removeEventListener('playverse_open_surprise_me', handleOpenSurpriseMe);
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      if (location.hash) {
        const encodedId = location.hash.slice(1);
        let targetId = encodedId;
        try {
          targetId = decodeURIComponent(encodedId);
        } catch {
          targetId = encodedId;
        }
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'start',
          });
          return;
        }
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto',
      });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    };

    const handleScrollShortcut = (event) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;
      if (event.key === 'Home' && window.scrollY > 400) {
        event.preventDefault();
        scrollToTop();
      }
    };

    window.addEventListener('keydown', handleScrollShortcut);
    return () => window.removeEventListener('keydown', handleScrollShortcut);
  }, []);

  useEffect(() => {
    const updateScrollTopVisibility = () => setShowScrollTop(window.scrollY > 400);
    updateScrollTopVisibility();
    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollTopVisibility);
  }, []);

  useEffect(() => {
    const handleShortcutGuide = (event) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;
      if (event.key === '?') setShortcutGuideOpen(true);
    };

    window.addEventListener('keydown', handleShortcutGuide);
    return () => window.removeEventListener('keydown', handleShortcutGuide);
  }, []);

  const copyPageLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setPageLinkCopied(true);
      addToast({
        title: 'Page link copied',
        description: 'The current address is ready to share.',
        variant: 'success',
        duration: 1800,
      });
      window.setTimeout(() => setPageLinkCopied(false), 1800);
    } catch {
      addToast({
        title: 'Copy unavailable',
        description: 'Copy the address from your browser instead.',
        variant: 'warning',
      });
    }
  };

  useKonamiCode(() => {
    const isUnlocked = getStoredItem('playverse_konami_unlocked') === 'true';
    if (!isUnlocked) {
      setStoredItem('playverse_konami_unlocked', 'true');
      window.dispatchEvent(new Event('playverse_achievements_updated'));
      window.dispatchEvent(
        new CustomEvent('playverse_achievement_celebration', {
          detail: {
            title: 'Classic Codebreaker',
            description: 'You entered the legendary retro Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A!',
            icon: '👑',
            xp: 1000,
            isRecord: true,
          },
        })
      );
    } else {
      addToast({
        title: '👽 Code Active!',
        description: 'You have already unlocked this secret badge.',
        variant: 'info',
      });
    }
  });

  return (
    <QuickPlayProvider>
      <div className="flex flex-col min-h-dvh overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only-focusable fixed top-4 left-4 z-[600] px-4 py-2 bg-primary text-white rounded-xl"
        >
          Skip to content
        </a>

        <Header onSettingsClick={() => setSettingsOpen(true)} />

        <main id="main-content" className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              className="flex-1 flex flex-col min-w-0"
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
        <BottomNav
          items={NAV_ITEMS.filter((item) => ['home', 'games', 'stats', 'favorites'].includes(item.id))}
          activeId={location.pathname === '/' ? 'home' : location.pathname.split('/')[1]}
        />
        <CommandPalette />
        
        <SettingsDrawer
          isOpen={settingsOpen}
          onClose={() => setSettingsOpen(false)}
        />

        <SurpriseMeModal
          isOpen={surpriseMeOpen}
          onClose={() => setSurpriseMeOpen(false)}
        />

        <ArcadeScreensaver />
        <TrophyCelebrationModal />
        <ShortcutGuideModal
          isOpen={shortcutGuideOpen}
          onClose={() => setShortcutGuideOpen(false)}
        />
        <QuickRollDock />
        <MagicMiniDock />
        {showScrollTop && (
          <div className="fixed bottom-24 right-4 z-[250] flex items-center gap-2 md:bottom-6">
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={copyPageLink}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text-secondary shadow-lg transition hover:border-primary/40 hover:text-primary"
            aria-label={pageLinkCopied ? 'Page link copied' : 'Copy current page link'}
            title={pageLinkCopied ? 'Page link copied' : 'Copy current page link'}
          >
            {pageLinkCopied
              ? <Check className="h-5 w-5 text-success" aria-hidden="true" />
              : <Copy className="h-5 w-5" aria-hidden="true" />}
          </motion.button>
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => window.scrollTo({
              top: 0,
              left: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            })}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text shadow-lg transition hover:border-primary/40 hover:text-primary"
            aria-label="Back to top"
            title="Back to top (Home)"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
          </div>
        )}
      </div>
    </QuickPlayProvider>
  );
}
