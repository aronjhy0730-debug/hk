import React, { useState, useEffect, useRef } from 'react';
import {
  AppSettings,
  DISH_INGREDIENT_MAP,
  EXTERNAL_APPS,
  FilterState,
  MealRecord,
  MealTime,
  MENUS,
  MenuItem,
  SETTINGS_MEAL_TIMES,
} from '../data/menus';
import { RelaxReason } from '../hooks/useHankkiState';
import { BottomSheet } from '../components/BottomSheet';
import { FallbackImage } from '../components/FallbackImage';

export type ResultViewMode = 'recommend' | 'detail';

interface ExploreResultProps {
  mode: ResultViewMode;
  menu: MenuItem;
  candidates: MenuItem[];
  relaxed: boolean;
  relaxReason: RelaxReason;
  filter: FilterState;
  settings: AppSettings;
  mealRecords: MealRecord[];
  onEditConditions: () => void;
  onBackToList: () => void;
  onReroll: () => void;
  onSelectCandidate: (menuId: string) => void;
  onToggleBookmark: (menu: MenuItem) => void;
  onLogMealToday: (menu: MenuItem) => void;
  onUpdateLoggedMealTime: (menuId: string, mealTime: MealTime) => void;
  onUndoMealLog: (menuId: string) => void;
  onGoToMyMeals: () => void;
}

export const ExploreResult: React.FC<ExploreResultProps> = ({
  mode,
  menu,
  candidates,
  relaxed,
  relaxReason,
  filter,
  settings,
  mealRecords,
  onEditConditions,
  onBackToList,
  onReroll,
  onSelectCandidate,
  onToggleBookmark,
  onLogMealToday,
  onUpdateLoggedMealTime,
  onUndoMealLog,
  onGoToMyMeals,
}) => {
  const [reasonOpen, setReasonOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setReasonOpen(false);
    setCompareOpen(false);
    setMapOpen(false);
  }, [menu.id, mode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const record = mealRecords.find((r) => r.id === menu.id);
  const isSaved = Boolean(record?.saved);
  const isLoggedToday = Boolean(
    record?.logged && record.dateLabel.includes('오늘')
  );

  const isRecommendMode = mode === 'recommend';

  const appliedConditionText = `${
    filter.cuisines.length > 0 ? filter.cuisines.join(', ') : '전체'
  } · ${filter.soup}${
    filter.mood !== '상관없음' ? ` · ${filter.mood}` : ''
  }`;

  const compareBase = candidates.some((m) => m.id === menu.id)
    ? candidates
    : [menu, ...candidates];

  const comparePool =
    compareBase.length >= 2
      ? compareBase
      : [
          menu,
          ...MENUS.filter((m) => m.id !== menu.id).slice(0, 4),
        ];

  const sortedApps = [...EXTERNAL_APPS].sort((a, b) => {
    if (a.name === settings.defaultMapApp) return -1;
    if (b.name === settings.defaultMapApp) return 1;
    return 0;
  });

  const handleBookmarkClick = () => {
    const nextSaved = !isSaved;
    onToggleBookmark(menu);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setSaveToast(nextSaved ? '저장되었습니다.' : '저장이 해제되었어요.');
    toastTimerRef.current = setTimeout(() => {
      setSaveToast(null);
    }, 2200);
  };

  const buildReasonCopy = () => {
    const avoidNotice =
      settings.avoidIngredients.length > 0
        ? ` 제외 재료(${settings.avoidIngredients.join(', ')})를 피해 선정했습니다.`
        : '';

    if (relaxReason === 'recent') {
      return `조건에 맞는 메뉴가 모두 최근 3일 내 식사 기록에 있어, 최근 제외 조건을 완화해 ${menu.name}을(를) 추천해 드려요.${avoidNotice}`;
    }
    if (relaxReason === 'soup' || relaxReason === 'all') {
      return `설정하신 조건에 완전히 일치하는 후보가 적어 가장 근접한 ${menu.name}을(를) 추천해 드려요.${avoidNotice}`;
    }
    const moodNotice =
      filter.mood !== '상관없음'
        ? ` ‘${filter.mood}’ 분위기·맛 조건을 반영했어요.`
        : '';
    const recentNotice = settings.excludeRecent
      ? ' 최근 3일 내 식사 기록과의 중복도 고려했습니다.'
      : '';
    return `${menu.reason}${moodNotice}${avoidNotice}${recentNotice}`;
  };

  return (
    <main className="flex-1 px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
      {/* Result / Detail Header Row */}
      <div className="flex items-center justify-between">
        <span className="font-label text-label-md text-light-primary">
          {isRecommendMode ? '추천 메뉴' : '메뉴 상세'}
        </span>
        <button
          type="button"
          onClick={isRecommendMode ? onEditConditions : onBackToList}
          className="font-label text-label-md text-light-on-surface-variant underline underline-offset-4 hover:text-light-on-surface min-h-[36px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          {isRecommendMode ? '조건 수정' : '목록으로'}
        </button>
      </div>

      <div
        key={isRecommendMode ? `rec-${menu.id}` : `detail-${menu.id}`}
        className={`grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-section items-start ${
          isRecommendMode ? 'animate-card-reveal' : ''
        }`}
      >
        {/* Food Hero Image */}
        <figure className="md:col-span-6 rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
          <FallbackImage
            src={menu.image}
            alt={menu.name}
            className="w-full h-56 sm:h-64 md:h-80 object-cover"
          />
        </figure>

        {/* Menu Details & Actions */}
        <div className="md:col-span-6 flex flex-col gap-gutter-lg">
          {/* Menu Title & Explicit Save Button */}
          <section className="flex flex-col gap-gutter-sm">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
                  {menu.name}
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {menu.meta}
                </p>
              </div>
              <button
                type="button"
                onClick={handleBookmarkClick}
                aria-label={isSaved ? '저장 해제' : '저장하기'}
                aria-pressed={isSaved}
                className={`inline-flex items-center justify-center gap-gutter-xs px-gutter-md min-h-[40px] rounded border transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isSaved
                    ? 'border-light-primary bg-light-surface-variant text-light-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-title-md ${
                    isSaved ? 'filled' : ''
                  }`}
                  aria-hidden="true"
                >
                  {isSaved ? 'bookmark' : 'bookmark_border'}
                </span>
                <span className="font-label text-label-md">
                  {isSaved ? '저장됨' : '저장하기'}
                </span>
              </button>
            </div>

            {isRecommendMode ? (
              <>
                <div className="pt-gutter-md mt-gutter-xs border-t border-light-outline-variant flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    적용 조건
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {appliedConditionText}
                    {relaxed ? ' · 조건 완화 적용' : ''}
                  </span>
                </div>

                <div className="pt-gutter-xs flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setReasonOpen(true)}
                    className="font-label text-label-md text-light-on-surface-variant underline underline-offset-4 hover:text-light-on-surface min-h-[40px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
                  >
                    이유 반영
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareOpen(true)}
                    className="font-label text-label-md text-light-on-surface-variant underline underline-offset-4 hover:text-light-on-surface min-h-[40px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
                  >
                    후보 비교
                  </button>
                </div>
              </>
            ) : (
              <div className="pt-gutter-md mt-gutter-xs border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    메뉴 소개
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    {menu.reason}
                  </p>
                </div>
                {DISH_INGREDIENT_MAP[menu.id] && (
                  <div className="flex flex-wrap items-center gap-gutter-xs text-label-md text-light-on-surface-variant">
                    <span className="font-label text-light-on-surface shrink-0">
                      주요 재료
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{DISH_INGREDIENT_MAP[menu.id].slice(0, 6).join(', ')}</span>
                  </div>
                )}
                {menu.avoid.length > 0 && (
                  <div className="flex items-center gap-gutter-xs text-label-md text-light-on-surface-variant">
                    <span className="font-label text-light-on-surface">재료 참고</span>
                    <span aria-hidden="true">·</span>
                    <span>{menu.avoid.join(', ')} 포함 가능</span>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Practical Meal Actions */}
          <section className="flex flex-col gap-gutter-sm pt-gutter-sm">
            <button
              type="button"
              onClick={() => {
                if (!isLoggedToday) {
                  onLogMealToday(menu);
                }
              }}
              className={`w-full min-h-[52px] inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-lg rounded transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                isLoggedToday
                  ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-default'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isLoggedToday ? 'check_circle' : 'restaurant'}
              </span>
              <span className="font-label text-label-lg">
                {isLoggedToday ? '식사 기록 완료' : '오늘 이 메뉴 먹기'}
              </span>
            </button>

            {isRecommendMode ? (
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={onReroll}
                  className="min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-md rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    refresh
                  </span>
                  <span className="font-label text-label-md">다시 추천받기</span>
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
            ) : (
              <button
                type="button"
                onClick={() => setMapOpen(true)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-md rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  map
                </span>
                <span className="font-label text-label-md">주변 식당 찾기</span>
              </button>
            )}
          </section>

          {/* Meal Logged Feedback Banner */}
          {isLoggedToday && (
            <div className="rounded-md bg-light-surface-variant border border-light-primary p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className="material-symbols-outlined text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-label text-label-md text-light-primary truncate">
                    내 식사에 {menu.name}가 기록되었어요.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onGoToMyMeals}
                  className="font-label text-label-md text-light-primary underline whitespace-nowrap shrink-0 min-h-[32px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  내 식사 보기
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-primary/20">
                <div className="flex items-center gap-1">
                  {SETTINGS_MEAL_TIMES.map((time) => {
                    const active = record?.mealTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => onUpdateLoggedMealTime(menu.id, time)}
                        className={`px-2 py-1 rounded font-label text-label-sm transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                          active
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => onUndoMealLog(menu.id)}
                  className="font-label text-label-sm text-light-on-surface-variant underline underline-offset-2 hover:text-light-error whitespace-nowrap px-1"
                >
                  기록 취소
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Toast Feedback */}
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

      {/* Reason Bottom Sheet */}
      <BottomSheet
        open={reasonOpen}
        onClose={() => setReasonOpen(false)}
        title="추천 이유"
        titleId="reason-sheet-title"
      >
        <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
          {buildReasonCopy()}
        </p>
      </BottomSheet>

      {/* Candidate Compare Bottom Sheet */}
      <BottomSheet
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="후보 비교"
        titleId="compare-sheet-title"
      >
        <div className="flex flex-col gap-gutter-sm">
          {comparePool.map((item) => {
            const isCurrent = item.id === menu.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectCandidate(item.id);
                  setCompareOpen(false);
                }}
                className={`w-full p-gutter-md rounded border flex items-center justify-between gap-gutter-md text-left transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isCurrent
                    ? 'border-light-primary bg-light-surface-variant/40'
                    : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                }`}
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <FallbackImage
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-body text-label-md text-light-on-surface-variant truncate">
                      {item.meta}
                    </p>
                  </div>
                </div>
                <span className="font-label text-label-md text-light-primary whitespace-nowrap shrink-0">
                  {isCurrent ? '현재 메뉴' : '선택'}
                </span>
              </button>
            );
          })}
        </div>
      </BottomSheet>

      {/* External App Finder Bottom Sheet */}
      <BottomSheet
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        title="메뉴 찾기"
        titleId="map-sheet-title"
      >
        <p className="font-body text-body-md text-light-on-surface-variant">
          {menu.name} · 이용할 앱을 골라주세요.
        </p>

        <div className="flex flex-col gap-gutter-sm">
          {sortedApps.map((app) => {
            const isDefaultMap = app.name === settings.defaultMapApp;
            return (
              <a
                key={app.name}
                href={app.getUrl(menu.name)}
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

        <p className="pt-gutter-xs font-body text-label-md text-light-on-surface-variant">
          외부 앱 이동은 주문이나 식사 완료를 뜻하지 않아요.
        </p>
      </BottomSheet>
    </main>
  );
};
