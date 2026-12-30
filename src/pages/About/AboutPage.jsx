import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Code2, Cpu, Gamepad2, Heart, Rocket, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Container } from '@components/layout';
import { gamesCatalog } from '@data/games';
import { pageFade } from '@utils/index';

function GithubIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function AboutPageComponent() {
  const [expandedMilestone, setExpandedMilestone] = useState(0);
  const releasedCount = gamesCatalog.filter((game) => game.status === 'released').length;
  const genreCount = new Set(gamesCatalog.flatMap((game) => game.genres)).size;
  const roadmap = [
    {
      label: 'Available now',
      title: 'The instant-play arcade',
      description: 'Browse and launch a growing collection of games, save favorites, track scores, and earn achievements—all from your browser.',
      status: 'Live',
    },
    {
      label: 'Exploring next',
      title: 'More ways to play',
      description: 'We’re exploring fresh game modes, new challenges, and ways to make each session feel rewarding. Ideas may change as PlayVerse grows.',
      status: 'In progress',
    },
    {
      label: 'On the horizon',
      title: 'A more connected experience',
      description: 'Cross-device progress and additional community features are possibilities for the future; there’s no release date yet.',
      status: 'Planned',
    },
  ];

  const values = [
    {
      icon: Zap,
      title: 'Instant by design',
      description: 'No downloads or sign-in walls. Choose a game and start playing in seconds.',
      accent: 'text-accent',
      surface: 'bg-accent/10 border-accent/20',
    },
    {
      icon: ShieldCheck,
      title: 'Private progression',
      description: 'Scores and achievements stay on your device, with no account or tracking required.',
      accent: 'text-primary',
      surface: 'bg-primary/10 border-primary/20',
    },
    {
      icon: Heart,
      title: 'Built for everyone',
      description: 'Quick, accessible games for every mood—from relaxed puzzles to action-packed runs.',
      accent: 'text-warning',
      surface: 'bg-warning/10 border-warning/20',
    },
  ];

  const stack = [
    { label: 'Interface', value: 'React 19' },
    { label: 'Styling', value: 'Tailwind CSS' },
    { label: 'Motion', value: 'Framer Motion' },
    { label: 'Game Engine', value: 'Phaser' },
  ];

  return (
    <motion.div
      initial={pageFade.initial}
      animate={pageFade.animate}
      exit={pageFade.exit}
      transition={pageFade.transition}
      className="overflow-hidden pb-16"
    >
      <section className="relative border-b border-border/70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(var(--primary-rgb),0.16),transparent_28%),radial-gradient(circle_at_20%_70%,rgba(var(--accent-rgb),0.10),transparent_24%)]" aria-hidden="true" />
        <Container className="relative py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                About PlayVerse
              </span>
              <h1 className="mt-6 text-display-lg font-bold leading-[0.98] tracking-tight text-text md:text-display-xl">
                One place for
                <span className="gradient-text block">small worlds, big escapes.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
                PlayVerse is a focused browser arcade built for instant fun. No downloads, no clutter—just polished games that respect your time and keep your progress close.
              </p>
              <a
                href="/games"
                className="btn-primary mt-8"
              >
                <Gamepad2 className="h-4.5 w-4.5" aria-hidden="true" />
                Explore the arcade
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 rounded-3xl border border-primary/20 bg-surface/80 p-6 backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Arcade collection</p>
                <p className="mt-2 text-5xl font-bold tabular-nums text-text">{releasedCount}</p>
                <p className="mt-2 text-sm text-text-secondary">Ready-to-play browser games</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface/80 p-5">
                <p className="text-3xl font-bold text-accent">{genreCount}</p>
                <p className="mt-1 text-xs text-text-secondary">Genres</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface/80 p-5">
                <p className="text-3xl font-bold text-primary">100%</p>
                <p className="mt-1 text-xs text-text-secondary">Local first</p>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      <Container className="space-y-14 py-14 md:space-y-20 md:py-20">
        <section>
          <div className="mb-7 max-w-xl">
            <p className="text-label text-primary">What matters</p>
            <h2 className="mt-2 text-display-md font-bold tracking-tight text-text">A better way to play</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.article
                  key={value.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-border-hover"
                >
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${value.surface} ${value.accent}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-text">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{value.description}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.article
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/12 via-surface to-surface p-6 md:p-8"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
              <Rocket className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-6 text-label text-primary">Our purpose</p>
            <h2 className="mt-2 text-2xl font-bold text-text">Make play feel effortless.</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary">
              We keep the platform lean, readable, and ad-free—so the games remain the center of every visit.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            className="rounded-3xl border border-border bg-surface p-6 md:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-label text-accent">Under the hood</p>
                <h2 className="mt-1 text-xl font-bold text-text">Modern, modular stack</h2>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {stack.map((item) => (
                <div key={item.label} className="rounded-xl border border-border/80 bg-background/30 px-4 py-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-text">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </section>

        <section aria-labelledby="roadmap-title">
          <div className="mb-7 max-w-2xl">
            <p className="text-label text-accent">Where we’re headed</p>
            <h2 id="roadmap-title" className="mt-2 text-display-md font-bold tracking-tight text-text">The PlayVerse roadmap</h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              A snapshot of what’s here and what we’re exploring. Future ideas are not release commitments.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-surface">
            {roadmap.map((milestone, index) => {
              const isExpanded = expandedMilestone === index;
              return (
                <div key={milestone.title} className={index > 0 ? 'border-t border-border' : ''}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`roadmap-panel-${index}`}
                      onClick={() => setExpandedMilestone(isExpanded ? -1 : index)}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-surface-hover/60 md:px-7"
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${index === 0 ? 'border-success/25 bg-success/10 text-success' : 'border-border bg-background/40 text-text-muted'}`}>
                        {index === 0 ? <Check className="h-5 w-5" aria-hidden="true" /> : <ArrowDown className="h-5 w-5" aria-hidden="true" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-text-muted">{milestone.label}</span>
                        <span className="mt-1 block text-base font-bold text-text md:text-lg">{milestone.title}</span>
                      </span>
                      <span className={`hidden rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider sm:inline-flex ${index === 0 ? 'border-success/25 bg-success/10 text-success' : 'border-border bg-background/40 text-text-muted'}`}>
                        {milestone.status}
                      </span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-text-muted transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={`roadmap-panel-${index}`}
                        role="region"
                        aria-label={`${milestone.title} details`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl px-5 pb-5 pl-[4.75rem] text-sm leading-relaxed text-text-secondary md:px-7 md:pb-6 md:pl-[6.25rem]">
                          {milestone.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-surface p-6 md:flex md:items-center md:justify-between md:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background/40 text-text-secondary">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-bold text-text">Open project</p>
              <p className="mt-1 text-sm text-text-secondary">MIT licensed and actively being shaped by the community.</p>
            </div>
          </div>
          <a
            href="https://github.com/jeeshanabbasi/PlayVerse"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-background/40 px-4 py-2.5 text-sm font-semibold text-text-secondary transition hover:border-primary/40 hover:text-primary md:mt-0"
          >
            <GithubIcon className="h-4.5 w-4.5" />
            View repository
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </Container>
    </motion.div>
  );
}

export const AboutPage = memo(AboutPageComponent);
export default AboutPage;
