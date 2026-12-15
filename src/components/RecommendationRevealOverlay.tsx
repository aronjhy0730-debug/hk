import React, { useEffect, useState } from 'react';
import { MENUS, MenuItem } from '../data/menus';
import { FallbackImage } from './FallbackImage';

interface RecommendationRevealOverlayProps {
  open: boolean;
  targetMenu: MenuItem | null;
  pool: MenuItem[];
  isReroll: boolean;
  onComplete: () => void;
}

const HOP_DELAYS_MS = [65, 70, 80, 95, 110, 130, 160, 195, 240];
const FINAL_HOLD_MS = 380;

export const RecommendationRevealOverlay: React.FC<
  RecommendationRevealOverlayProps
> = ({ open, targetMenu, pool, isReroll, onComplete }) => {
  const [displayedMenu, setDisplayedMenu] = useState<MenuItem | null>(targetMenu);
  const [hopIndex, setHopIndex] = useState(0);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (!open || !targetMenu) {
      setLocked(false);
      return;
    }

    const sourcePool = pool.length > 1 ? pool : MENUS;
    const otherChoices = sourcePool.filter((m) => m.id !== targetMenu.id);
    const spinPool = otherChoices.length > 0 ? otherChoices : MENUS;

    // Build deterministic-length random sequence ending cleanly on targetMenu
    const frames: MenuItem[] = [];
    let prevId = '';
    for (let i = 0; i < HOP_DELAYS_MS.length; i++) {
      const candidates = spinPool.filter((m) => m.id !== prevId);
      const pickFrom = candidates.length > 0 ? candidates : spinPool;
      const picked = pickFrom[Math.floor(Math.random() * pickFrom.length)];
      frames.push(picked);
      prevId = picked.id;
    }

    setLocked(false);
    setHopIndex(0);
    setDisplayedMenu(frames[0] || targetMenu);

    const timers: ReturnType<typeof setTimeout>[] = [];
    let elapsed = 0;

    HOP_DELAYS_MS.forEach((delay, idx) => {
      elapsed += delay;
      const t = setTimeout(() => {
        if (idx + 1 < frames.length) {
          setHopIndex(idx + 1);
          setDisplayedMenu(frames[idx + 1]);
        } else {
          setHopIndex(frames.length);
          setDisplayedMenu(targetMenu);
          setLocked(true);
        }
      }, elapsed);
      timers.push(t);
    });

    const finishTimer = setTimeout(() => {
      onComplete();
    }, elapsed + FINAL_HOLD_MS);
    timers.push(finishTimer);

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [open, targetMenu, pool, onComplete]);

  if (!open || !displayedMenu) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin"
      role="dialog"
      aria-modal="true"
      aria-label="메뉴 추천 연출"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="animate-backdrop-in absolute inset-0 bg-light-inverse-surface/85 backdrop-blur-md"
      />

      {/* Ambient Rotating Conic Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full opacity-55 blur-2xl animate-roulette-spin"
        style={{
          background:
            'conic-gradient(from 0deg, #972F14, #FFB4A2, #FDB19F, #007591, #972F14)',
        }}
      />

      {/* Sparkling Accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none material-symbols-outlined text-light-inverse-primary text-headline-md absolute top-[22%] left-[18%] sm:left-[32%] animate-spark-burst"
      >
        auto_awesome
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none material-symbols-outlined text-light-secondary-container text-headline-lg absolute bottom-[26%] right-[16%] sm:right-[30%] animate-spark-burst"
        style={{ animationDelay: '240ms' }}
      >
        auto_awesome
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none material-symbols-outlined text-light-on-primary-container text-title-lg absolute top-[28%] right-[20%] sm:right-[33%] animate-spark-burst"
        style={{ animationDelay: '480ms' }}
      >
        restaurant
      </span>

      {/* Roulette Stage Card */}
      <div className="relative z-10 w-full max-w-xs sm:max-w-sm flex flex-col items-center gap-gutter-lg text-center">
        <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest/15 border border-light-on-primary/25 text-light-on-primary">
          <span
            className={`material-symbols-outlined text-title-md ${
              locked ? 'filled text-light-inverse-primary' : 'animate-spin'
            }`}
            aria-hidden="true"
          >
            {locked ? 'auto_awesome' : 'sync'}
          </span>
          <span className="font-label text-label-md">
            {locked
              ? '오늘의 메뉴 선정 완료!'
              : isReroll
              ? '새로운 메뉴 찾는 중...'
              : '맞춤 메뉴 고르는 중...'}
          </span>
        </div>

        <div
          key={hopIndex}
          className={`animate-roulette-hop relative w-full rounded-xl overflow-hidden border-2 bg-light-surface-container-lowest shadow-2xl transition-colors duration-state-change ${
            locked
              ? 'border-light-inverse-primary ring-4 ring-light-primary-container/50'
              : 'border-light-outline-variant/60'
          }`}
        >
          <div className="relative h-52 sm:h-60 overflow-hidden bg-light-surface-container-low">
            <FallbackImage
              src={displayedMenu.image}
              alt={displayedMenu.name}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-roulette-sheen"
            />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-light-inverse-surface/80 text-light-inverse-on-surface font-label text-label-md">
              {displayedMenu.cuisine}
            </span>
          </div>
          <div className="px-gutter-lg py-gutter-md flex flex-col gap-1 bg-light-surface-container-lowest">
            <h2 className="font-headline text-headline-md text-light-on-surface truncate">
              {displayedMenu.name}
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant truncate">
              {displayedMenu.meta}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="font-label text-label-md text-light-inverse-on-surface/80 hover:text-light-on-primary underline underline-offset-4 min-h-[36px] px-2 focus-visible:outline-2 focus-visible:outline-light-inverse-primary"
        >
          바로 결과 보기
        </button>
      </div>
    </div>
  );
};
