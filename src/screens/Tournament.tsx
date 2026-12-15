import React, { useState, useEffect, useRef } from 'react';
import {
  AppSettings,
  CUISINE_OPTIONS,
  CuisineType,
  doesMenuContainAvoid,
  EXTERNAL_APPS,
  MealRecord,
  MENUS,
  MenuItem,
} from '../data/menus';
import { BottomSheet } from '../components/BottomSheet';
import { FallbackImage } from '../components/FallbackImage';

type PoolScope = 'all' | 'filtered' | CuisineType;
type BracketTarget = 4 | 8;
type TournamentStage = 'setup' | 'playing' | 'winner';

interface TournamentProps {
  filteredCandidates: MenuItem[];
  settings: AppSettings;
  mealRecords: MealRecord[];
  onToggleBookmark: (menu: MenuItem) => void;
  onLogMealToday: (menu: MenuItem) => void;
  onGoToMyMeals: () => void;
}

function shuffleItems<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getRoundLabel(roundSize: number): string {
  if (roundSize <= 2) return '결승전';
  if (roundSize === 4) return '4강';
  if (roundSize === 8) return '8강';
  return `${roundSize}강`;
}

export const Tournament: React.FC<TournamentProps> = ({
  filteredCandidates,
  settings,
  mealRecords,
  onToggleBookmark,
  onLogMealToday,
  onGoToMyMeals,
}) => {
  const [scope, setScope] = useState<PoolScope>('all');
  const [targetSize, setTargetSize] = useState<BracketTarget>(8);
  const [stage, setStage] = useState<TournamentStage>('setup');

  const [roundItems, setRoundItems] = useState<MenuItem[]>([]);
  const [nextRoundWinners, setNextRoundWinners] = useState<MenuItem[]>([]);
  const [matchIndex, setMatchIndex] = useState(0);
  const [initialBracketSize, setInitialBracketSize] = useState(8);
  const [pickingId, setPickingId] = useState<string | null>(null);
  const [champion, setChampion] = useState<MenuItem | null>(null);

  const [mapOpen, setMapOpen] = useState(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Build candidate pool respecting avoid ingredients
  const basePool = (() => {
    let raw: MenuItem[];
    if (scope === 'filtered') {
      raw = filteredCandidates;
    } else if (scope === 'all') {
      raw = MENUS.filter(
        (m) => !doesMenuContainAvoid(m, settings.avoidIngredients)
      );
      if (raw.length < 2) raw = MENUS;
    } else {
      raw = MENUS.filter(
        (m) =>
          m.cuisine === scope &&
          !doesMenuContainAvoid(m, settings.avoidIngredients)
      );
      if (raw.length < 2) {
        raw = MENUS.filter((m) => m.cuisine === scope);
      }
    }
    return raw.length >= 2 ? raw : MENUS;
  })();

  const effectiveSize =
    basePool.length >= 8 && targetSize === 8
      ? 8
      : basePool.length >= 4
      ? 4
      : 2;

  const startTournament = () => {
    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    const chosen = shuffleItems(basePool).slice(0, effectiveSize);
    setInitialBracketSize(chosen.length);
    setRoundItems(chosen);
    setNextRoundWinners([]);
    setMatchIndex(0);
    setPickingId(null);
    setChampion(null);
    setStage('playing');
  };

  const resetToSetup = () => {
    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    setPickingId(null);
    setStage('setup');
  };

  const handlePickWinner = (selected: MenuItem) => {
    if (pickingId) return;
    setPickingId(selected.id);

    advanceTimerRef.current = setTimeout(() => {
      const updatedWinners = [...nextRoundWinners, selected];
      const totalMatchesInRound = Math.floor(roundItems.length / 2);

      if (matchIndex + 1 < totalMatchesInRound) {
        setNextRoundWinners(updatedWinners);
        setMatchIndex(matchIndex + 1);
      } else if (updatedWinners.length === 1) {
        setChampion(updatedWinners[0]);
        setStage('winner');
      } else {
        setRoundItems(updatedWinners);
        setNextRoundWinners([]);
        setMatchIndex(0);
      }
      setPickingId(null);
    }, 200);
  };

  const leftDish = roundItems[matchIndex * 2];
  const rightDish = roundItems[matchIndex * 2 + 1];
  const totalMatchesInRound = Math.max(1, Math.floor(roundItems.length / 2));

  const championRecord = champion
    ? mealRecords.find((r) => r.id === champion.id)
    : undefined;
  const isChampionSaved = Boolean(championRecord?.saved);
  const isChampionLoggedToday = Boolean(
    championRecord?.logged && championRecord.dateLabel.includes('오늘')
  );

  const sortedApps = [...EXTERNAL_APPS].sort((a, b) => {
    if (a.name === settings.defaultMapApp) return -1;
    if (b.name === settings.defaultMapApp) return 1;
    return 0;
  });

  const handleChampionSave = () => {
    if (!champion) return;
    const nextSaved = !isChampionSaved;
    onToggleBookmark(champion);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setSaveToast(nextSaved ? '저장되었습니다.' : '저장이 해제되었어요.');
    toastTimerRef.current = setTimeout(() => setSaveToast(null), 2200);
  };

  return (
    <main className="flex-1 px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      {stage === 'setup' && (
        <div className="w-full max-w-xl mx-auto flex-1 flex flex-col justify-center gap-gutter-xl">
          <section className="flex flex-col gap-gutter-xs text-center">
            <span className="font-label text-label-md text-light-primary">
              1:1 토너먼트
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
              메뉴 월드컵
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-balance">
              두 가지 메뉴 중 끌리는 쪽을 고르다 보면 오늘의 우승 메뉴가 결정돼요.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                대진 규모
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {([4, 8] as BracketTarget[]).map((size) => {
                  const disabled = size === 8 && basePool.length < 8;
                  const active = effectiveSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={disabled}
                      onClick={() => setTargetSize(size)}
                      aria-pressed={active}
                      className={`min-h-[46px] px-gutter-md py-gutter-sm rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                        disabled
                          ? 'border-light-outline-variant/50 bg-light-surface-container-low text-light-on-surface-variant/40 cursor-not-allowed'
                          : active
                          ? 'border-light-primary bg-light-surface-variant text-light-primary'
                          : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {size === 4 ? '4강 · 빠른 결정' : '8강 · 클래식'}
                    </button>
                  );
                })}
              </div>
              {basePool.length < 4 && (
                <p className="font-body text-label-md text-light-on-surface-variant">
                  선택한 범위의 메뉴가 {basePool.length}개라 결승전(2강)으로 바로 진행돼요.
                </p>
              )}
            </div>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <span className="font-label text-label-md text-light-on-surface-variant">
                참가 메뉴 범위 ({basePool.length}개 후보)
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setScope('all')}
                  aria-pressed={scope === 'all'}
                  className={`min-h-[38px] px-gutter-md py-gutter-xs rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                    scope === 'all'
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  전체 메뉴
                </button>
                <button
                  type="button"
                  onClick={() => setScope('filtered')}
                  aria-pressed={scope === 'filtered'}
                  className={`min-h-[38px] px-gutter-md py-gutter-xs rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                    scope === 'filtered'
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  추천 조건 ({filteredCandidates.length})
                </button>
                {CUISINE_OPTIONS.map((cuisine) => (
                  <button
                    key={cuisine}
                    type="button"
                    onClick={() => setScope(cuisine)}
                    aria-pressed={scope === cuisine}
                    className={`min-h-[38px] px-gutter-md py-gutter-xs rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                      scope === cuisine
                        ? 'border-light-primary bg-light-surface-variant text-light-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <button
            type="button"
            onClick={startTournament}
            className="w-full min-h-[56px] inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-lg rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container shadow-sm transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              emoji_events
            </span>
            <span className="font-title text-title-md">
              {getRoundLabel(effectiveSize)} 토너먼트 시작하기
            </span>
          </button>
        </div>
      )}

      {stage === 'playing' && leftDish && rightDish && (
        <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col justify-center gap-gutter-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-title text-title-md text-light-primary">
                {getRoundLabel(roundItems.length)}
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                {matchIndex + 1} / {totalMatchesInRound}
              </span>
            </div>
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={startTournament}
                className="font-label text-label-md text-light-on-surface-variant underline underline-offset-4 hover:text-light-on-surface min-h-[36px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                다시 섞기
              </button>
              <button
                type="button"
                onClick={resetToSetup}
                className="font-label text-label-md text-light-on-surface-variant underline underline-offset-4 hover:text-light-on-surface min-h-[36px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                그만하기
              </button>
            </div>
          </div>

          <div
            className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full bg-light-primary transition-all duration-surface-enter"
              style={{
                width: `${((matchIndex + 1) / totalMatchesInRound) * 100}%`,
              }}
            />
          </div>

          <h2 className="text-center font-headline text-headline-md text-light-on-surface">
            지금 더 끌리는 메뉴를 골라주세요
          </h2>

          <div
            key={`${roundItems.length}-${matchIndex}`}
            className="animate-card-reveal relative grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch"
          >
            {[leftDish, rightDish].map((dish) => {
              const isPicked = pickingId === dish.id;
              return (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => handlePickWinner(dish)}
                  disabled={Boolean(pickingId)}
                  className={`group rounded-lg overflow-hidden border-2 bg-light-surface-container-lowest text-left flex flex-col transition-all duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isPicked
                      ? 'border-light-primary ring-4 ring-light-primary/20 scale-[1.01]'
                      : 'border-light-outline-variant hover:border-light-primary shadow-sm'
                  }`}
                >
                  <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-light-surface-container-low">
                    <FallbackImage
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-light-inverse-surface/80 text-light-inverse-on-surface font-label text-label-md">
                      {dish.cuisine}
                    </span>
                  </div>
                  <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-xs">
                    <div>
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {dish.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {dish.meta}
                      </p>
                    </div>
                    <span className="pt-gutter-xs font-label text-label-md text-light-primary inline-flex items-center gap-1">
                      <span>이 메뉴 선택</span>
                      <span
                        className="material-symbols-outlined text-title-md"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {stage === 'winner' && champion && (
        <div className="animate-card-reveal w-full max-w-lg mx-auto flex-1 flex flex-col justify-center gap-gutter-lg">
          <div className="text-center flex flex-col items-center gap-gutter-xs">
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary">
              <span
                className="material-symbols-outlined text-title-md filled"
                aria-hidden="true"
              >
                emoji_events
              </span>
              <span>{getRoundLabel(initialBracketSize)} 토너먼트 최종 우승</span>
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              오늘의 우승 메뉴, {champion.name}
            </h1>
          </div>

          <figure className="rounded-lg overflow-hidden border-2 border-light-primary bg-light-surface-container-low shadow-md">
            <FallbackImage
              src={champion.image}
              alt={champion.name}
              className="w-full h-56 sm:h-64 object-cover"
            />
          </figure>

          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-1 min-w-0">
              <p className="font-body text-body-md text-light-on-surface-variant">
                {champion.meta}
              </p>
              <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                {champion.reason}
              </p>
            </div>
            <button
              type="button"
              onClick={handleChampionSave}
              aria-pressed={isChampionSaved}
              className={`inline-flex items-center justify-center gap-gutter-xs px-gutter-md min-h-[40px] rounded border transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
                isChampionSaved
                  ? 'border-light-primary bg-light-surface-variant text-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              <span
                className={`material-symbols-outlined text-title-md ${
                  isChampionSaved ? 'filled' : ''
                }`}
                aria-hidden="true"
              >
                {isChampionSaved ? 'bookmark' : 'bookmark_border'}
              </span>
              <span className="font-label text-label-md">
                {isChampionSaved ? '저장됨' : '저장하기'}
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                if (!isChampionLoggedToday) {
                  onLogMealToday(champion);
                }
              }}
              className={`w-full min-h-[52px] inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-lg rounded transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                isChampionLoggedToday
                  ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-default'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isChampionLoggedToday ? 'check_circle' : 'restaurant'}
              </span>
              <span className="font-label text-label-lg">
                {isChampionLoggedToday ? '식사 기록 완료' : '오늘 이 메뉴 먹기'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={resetToSetup}
                className="min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-md rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  refresh
                </span>
                <span className="font-label text-label-md">새 월드컵 시작</span>
              </button>

              <button
                type="button"
                onClick={() => setMapOpen(true)}
                className="min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-md rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  map
                </span>
                <span className="font-label text-label-md">주변 식당 찾기</span>
              </button>
            </div>

            {isChampionLoggedToday && (
              <div className="rounded-md bg-light-surface-variant border border-light-primary p-gutter-md flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className="material-symbols-outlined text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-label text-label-md text-light-primary truncate">
                    내 식사에 {champion.name}가 기록되었어요.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onGoToMyMeals}
                  className="font-label text-label-md text-light-primary underline whitespace-nowrap shrink-0 min-h-[36px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  내 식사 보기
                </button>
              </div>
            )}
          </div>

          <BottomSheet
            open={mapOpen}
            onClose={() => setMapOpen(false)}
            title="메뉴 찾기"
            titleId="tournament-map-title"
          >
            <p className="font-body text-body-md text-light-on-surface-variant">
              {champion.name} · 이용할 앱을 골라주세요.
            </p>
            <div className="flex flex-col gap-gutter-sm">
              {sortedApps.map((app) => {
                const isDefaultMap = app.name === settings.defaultMapApp;
                return (
                  <a
                    key={app.name}
                    href={app.getUrl(champion.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMapOpen(false)}
                    className={`w-full min-h-[46px] py-gutter-md px-gutter-lg rounded border transition-colors duration-state-change flex items-center justify-center relative focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isDefaultMap
                        ? 'border-light-primary bg-light-surface-variant/40 text-light-primary hover:bg-light-surface-variant/70'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="font-label text-label-lg">{app.name}</span>
                    {isDefaultMap && (
                      <span className="absolute right-4 font-label text-label-sm text-light-primary">
                        기본 지도
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </BottomSheet>
        </div>
      )}

      {saveToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 inset-x-0 z-50 flex justify-center pointer-events-none px-page-margin"
        >
          <div className="animate-toast-in inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-lg bg-light-inverse-surface text-light-inverse-on-surface shadow-lg border border-light-outline/30">
            <span
              className="material-symbols-outlined text-title-md text-light-inverse-primary filled"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span className="font-label text-label-lg whitespace-nowrap">
              {saveToast}
            </span>
          </div>
        </div>
      )}
    </main>
  );
};
