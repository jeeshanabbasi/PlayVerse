import { memo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Dices, Gamepad2, Sparkles, Trophy } from 'lucide-react';
import { Button } from '@ui';
import { playUiClick } from '@utils/index';
import { gamesCatalog } from '@data/games';

export const HeroSection = memo(function HeroSection() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Mouse interactive coordinates
    const mouse = { x: width / 2, y: height / 2, active: false };

    // Stars particle pool for background
    const stars = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * (height * 0.4), // upper part
      size: 0.5 + Math.random() * 1.5,
      alpha: 0.2 + Math.random() * 0.8,
      speed: 0.05 + Math.random() * 0.15,
    }));

    let gridOffset = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Dark background fill
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Starfield in the sky
      stars.forEach((star) => {
        star.y -= star.speed;
        if (star.y < 0) {
          star.y = height * 0.4;
          star.x = Math.random() * width;
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw 3D Retro Synthwave Grid
      const horizonY = height * 0.45;
      const gridHeight = height - horizonY;
      gridOffset = (gridOffset + 0.6) % 40; // speed of grid movement

      ctx.lineWidth = 1;

      // Draw Perspective (Vertical) Lines
      const lineCount = 28;
      const spacingX = width / lineCount;
      for (let i = 0; i <= lineCount; i++) {
        const xBottom = i * spacingX;
        const xTop = width / 2 + (xBottom - width / 2) * 0.05; // converge at horizon center

        // Create gradient stroke for lines to fade at horizon
        const grad = ctx.createLinearGradient(0, horizonY, 0, height);
        grad.addColorStop(0, 'rgba(124, 58, 237, 0.02)');   // Fade to dark purple
        grad.addColorStop(0.5, 'rgba(124, 58, 237, 0.15)'); // Neon purple
        grad.addColorStop(1, 'rgba(34, 211, 238, 0.25)');   // Cyan at bottom edge

        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(xTop, horizonY);
        ctx.lineTo(xBottom, height);
        ctx.stroke();
      }

      // Draw Horizontal Lines using exponential spacing for 3D depth
      const horizontalLineCount = 12;
      for (let i = 0; i < horizontalLineCount; i++) {
        // Map line index + offset into perspective ratio
        const ratio = ((i * 40 + gridOffset) / (horizontalLineCount * 40));
        const y = horizonY + Math.pow(ratio, 2.5) * gridHeight;

        if (y > horizonY && y < height) {
          // Fade line out as it approaches the horizon
          const alpha = Math.min((y - horizonY) / (gridHeight * 0.45), 1.0);
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha * 0.18})`;

          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }

      // 3. Draw Horizon soft glow line
      const horizonGrad = ctx.createLinearGradient(0, horizonY - 10, 0, horizonY + 10);
      horizonGrad.addColorStop(0, 'rgba(124, 58, 237, 0)');
      horizonGrad.addColorStop(0.5, 'rgba(124, 58, 237, 0.35)');
      horizonGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = horizonGrad;
      ctx.fillRect(0, horizonY - 10, width, 20);

      // 4. Interactive Mouse Pointer Glow
      if (mouse.active) {
        const mouseGrad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          150
        );
        mouseGrad.addColorStop(0, 'rgba(124, 58, 237, 0.15)');
        mouseGrad.addColorStop(1, 'rgba(124, 58, 237, 0)');
        ctx.fillStyle = mouseGrad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 150, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  const spotlight = gamesCatalog.find((game) => game.id === 'tetris') ?? gamesCatalog[0];

  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden px-4 pb-12 pt-24 md:min-h-[70vh] md:px-6 md:pb-16 md:pt-32">
      {/* Interactive 3D Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-auto"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      />

      {/* Decorative gradient overlay */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{
          background: 'linear-gradient(to bottom, rgba(9, 9, 11, 0.5) 0%, transparent 40%, rgba(9, 9, 11, 1) 100%)',
          zIndex: 2
        }}
        aria-hidden="true" 
      />

      <div className="container-app relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]" style={{ zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-accent backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            A universe in every click
          </div>

          <h1 className="text-display-lg md:text-display-xl font-bold leading-[0.96] tracking-tight text-text">
            Between one heartbeat
            <br />
            and <span className="gradient-text">the next adventure.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
            Pick a world, chase a high score, and make a little time feel legendary.
            Every game is ready—no downloads, no waiting.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="group w-full sm:w-auto px-7"
              onClick={() => {
                document.getElementById('featured-grid')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Gamepad2 className="h-5 w-5" aria-hidden="true" />
              Explore games
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Button>

            <button
              type="button"
              onClick={() => {
                playUiClick();
                window.dispatchEvent(new Event('playverse_open_surprise_me'));
              }}
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-6 text-base font-semibold text-primary backdrop-blur-md transition-all duration-200 hover:bg-primary/20 sm:w-auto"
            >
              <Dices className="h-5 w-5" aria-hidden="true" />
              Surprise me
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-text-secondary">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success shadow-[0_0_12px_rgba(34,197,94,0.8)]" />
              Instant play
            </span>
            <span className="inline-flex items-center gap-2">
              <Trophy className="h-4 w-4 text-warning" />
              Daily challenges
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden min-h-[420px] lg:block"
        >
          <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20 bg-primary/5 blur-[1px]" />
          <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/30" />

          <Link
            to={`/play/${spotlight.id}`}
            className="group absolute left-1/2 top-1/2 w-[310px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-white/10 bg-surface/85 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-transform duration-500 hover:-translate-y-[52%] hover:rotate-[-1deg]"
          >
            <div className="relative aspect-[16/11] overflow-hidden">
              <img
                src={spotlight.image}
                alt={spotlight.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-background/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                Today's spotlight
              </span>
            </div>
            <div className="flex items-center justify-between px-5 pb-5">
              <div>
                <p className="text-xs text-accent">Classic · Arcade</p>
                <h2 className="mt-1 text-xl font-bold text-text">{spotlight.title}</h2>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-[var(--shadow-glow-primary)] transition-transform duration-300 group-hover:scale-110">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-0 top-16 rounded-2xl border border-border bg-surface/75 px-4 py-3 backdrop-blur-xl"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Daily players</p>
            <p className="mt-1 text-lg font-bold text-text">24,580</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-12 left-0 rounded-2xl border border-accent/20 bg-accent/10 px-4 py-3 backdrop-blur-xl"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-accent">Best this week</p>
            <p className="mt-1 text-lg font-bold text-text">68,420 pts</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});
