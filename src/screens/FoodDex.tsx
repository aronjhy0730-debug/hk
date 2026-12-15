import React, { useState } from 'react';
import {
  CUISINE_OPTIONS,
  CuisineType,
  MEAL_TIMES,
  MealRecord,
  MealTimeFilter,
  MENUS,
  MenuItem,
} from '../data/menus';
import { FallbackImage } from '../components/FallbackImage';

export type MealViewMode = 'all' | 'catalog';
export type CategoryFilter = 'all' | CuisineType;

interface FoodDexProps {
  meals: MealRecord[];
  viewMode: MealViewMode;
  categoryFilter: CategoryFilter;
  mealTimeFilter: MealTimeFilter;
  onChangeViewMode: (mode: MealViewMode) => void;
  onChangeCategoryFilter: (cat: CategoryFilter) => void;
  onChangeMealTimeFilter: (mealTime: MealTimeFilter) => void;
  onSelectDish: (dishId: string) => void;
  onToggleBookmark: (item: MealRecord | MenuItem) => void;
  onRemoveMealRecord: (menuId: string) => void;
  onRecommendCuisine: (cuisine: CuisineType) => void;
  onGoExplore: () => void;
}

export const FoodDex: React.FC<FoodDexProps> = ({
  meals,
  viewMode,
  categoryFilter,
  mealTimeFilter,
  onChangeViewMode,
  onChangeCategoryFilter,
  onChangeMealTimeFilter,
  onSelectDish,
  onToggleBookmark,
  onRemoveMealRecord,
  onRecommendCuisine,
  onGoExplore,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const mealById = new Map(meals.map((m) => [m.id, m]));
  const menuById = new Map(MENUS.map((m) => [m.id, m]));

  // Compute meal balance insights from logged records
  const loggedMeals = meals.filter((m) => m.logged);
  const cuisineFrequency = new Map<CuisineType, number>();
  CUISINE_OPTIONS.forEach((c) => cuisineFrequency.set(c, 0));
  loggedMeals.forEach((m) => {
    cuisineFrequency.set(m.cuisine, (cuisineFrequency.get(m.cuisine) ?? 0) + 1);
  });
  const sortedCuisinesDesc = [...cuisineFrequency.entries()].sort(
    (a, b) => b[1] - a[1]
  );
  const topCuisine =
    loggedMeals.length > 0 ? sortedCuisinesDesc[0][0] : null;
  const underrepresentedCuisine =
    sortedCuisinesDesc[sortedCuisinesDesc.length - 1]?.[0] ?? '아시안';

  const displayItems =
    viewMode === 'catalog'
      ? MENUS.filter((item) => {
          const catOk =
            categoryFilter === 'all' || item.cuisine === categoryFilter;
          const timeOk =
            mealTimeFilter === '전체' || item.mealTimes.includes(mealTimeFilter);
          const searchOk =
            !normalizedQuery ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.cuisine.toLowerCase().includes(normalizedQuery) ||
            item.meta.toLowerCase().includes(normalizedQuery);
          return catOk && timeOk && searchOk;
        }).map((item) => {
          const existing = mealById.get(item.id);
          return {
            id: item.id,
            name: item.name,
            cuisine: item.cuisine,
            image: item.image,
            sublabel: item.meta,
            saved: Boolean(existing?.saved),
            source: item as MenuItem | MealRecord,
          };
        })
      : meals
          .filter((meal) => {
            const catOk =
              categoryFilter === 'all' || meal.cuisine === categoryFilter;

            let timeOk = true;
            if (mealTimeFilter !== '전체') {
              const catalogItem = menuById.get(meal.id);
              const recordMealTime =
                meal.mealTime ??
                MEAL_TIMES.find((t) => meal.dateLabel.includes(t));
              if (meal.logged && recordMealTime) {
                timeOk = recordMealTime === mealTimeFilter;
              } else {
                timeOk = Boolean(catalogItem?.mealTimes.includes(mealTimeFilter));
              }
            }

            const searchOk =
              !normalizedQuery ||
              meal.name.toLowerCase().includes(normalizedQuery) ||
              meal.cuisine.toLowerCase().includes(normalizedQuery);

            return catOk && timeOk && searchOk;
          })
          .map((meal) => ({
            id: meal.id,
            name: meal.name,
            cuisine: meal.cuisine,
            image: meal.image,
            sublabel: meal.dateLabel,
            saved: meal.saved,
            source: meal as MenuItem | MealRecord,
          }));

  const hasActiveFilter =
    categoryFilter !== 'all' ||
    mealTimeFilter !== '전체' ||
    normalizedQuery.length > 0;

  return (
    <main className="flex-1 px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      {/* My Meals Header */}
      <section className="flex items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            내 식사
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            내 식사 기록과 전체 메뉴 도감을 한눈에 확인하세요.
          </p>
        </div>
      </section>

      {/* Meal Balance Summary Bar (in 내 기록 tab when logged records exist) */}
      {viewMode === 'all' && loggedMeals.length > 0 && (
        <section className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-xs text-label-md text-light-on-surface-variant">
            <span className="font-label text-light-on-surface tabular-nums">
              식사 {loggedMeals.length}건
            </span>
            {topCuisine && (
              <>
                <span aria-hidden="true">·</span>
                <span>최근 최다 {topCuisine}</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => onRecommendCuisine(underrepresentedCuisine)}
            className="font-label text-label-md text-light-primary underline underline-offset-4 hover:text-light-primary-container whitespace-nowrap min-h-[32px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            잘 안 먹은 {underrepresentedCuisine} 추천받기
          </button>
        </section>
      )}

      {/* View Mode Tabs (내 기록 / 전체 메뉴) */}
      <section
        className="grid grid-cols-2 border-b border-light-outline-variant"
        aria-label="식사 보기 구분"
      >
        {(
          [
            { id: 'all', label: '내 기록' },
            { id: 'catalog', label: `메뉴 (${MENUS.length})` },
          ] as { id: MealViewMode; label: string }[]
        ).map((tab) => {
          const isActive = viewMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeViewMode(tab.id)}
              aria-pressed={isActive}
              className={`min-h-[44px] py-gutter-sm px-1 truncate border-b-2 font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                isActive
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </section>

      {/* Search Bar */}
      <section className="relative flex items-center">
        <span
          className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 pointer-events-none"
          aria-hidden="true"
        >
          search
        </span>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="메뉴 이름으로 검색 (예: 찌개, 파스타, 치킨)"
          aria-label="메뉴 이름으로 검색"
          className="w-full min-h-[42px] pl-10 pr-10 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:outline-none focus:border-light-primary"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="검색어 지우기"
            className="absolute right-1 w-9 h-9 inline-flex items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        )}
      </section>

      {/* Category Filter Chips */}
      <section
        className="flex flex-wrap items-center gap-gutter-sm"
        aria-label="음식 카테고리 필터"
      >
        {(['all', ...CUISINE_OPTIONS] as CategoryFilter[]).map((cat) => {
          const isActive = categoryFilter === cat;
          const label = cat === 'all' ? '전체' : cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onChangeCategoryFilter(cat)}
              aria-pressed={isActive}
              className={`min-h-[38px] px-gutter-md py-gutter-xs rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
                isActive
                  ? 'bg-light-surface-variant border-light-primary text-light-primary'
                  : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              {label}
            </button>
          );
        })}
      </section>

      {mealTimeFilter !== '전체' && (
        <div className="flex items-center justify-between py-gutter-xs border-b border-light-outline-variant">
          <span className="font-label text-label-md text-light-primary">
            {mealTimeFilter} 시간대 기준 · {displayItems.length}개
          </span>
          <button
            type="button"
            onClick={() => onChangeMealTimeFilter('전체')}
            className="font-label text-label-md text-light-on-surface-variant underline underline-offset-4 hover:text-light-on-surface min-h-[32px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            전체 시간대 보기
          </button>
        </div>
      )}

      {/* Meals / Catalog Grid */}
      {displayItems.length > 0 ? (
        <section className="grid grid-cols-2 md:grid-cols-3 gap-gutter-md items-stretch">
          {displayItems.map((item) => (
            <div
              key={item.id}
              className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col hover:border-light-primary transition-colors duration-state-change"
            >
              <button
                type="button"
                onClick={() => onSelectDish(item.id)}
                className="text-left focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <FallbackImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-28 sm:h-36 object-cover"
                />
              </button>
              <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-xs">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-label text-label-md text-light-primary truncate">
                    {item.cuisine}
                  </span>
                  <div className="flex items-center shrink-0">
                    {viewMode === 'all' && (
                      <button
                        type="button"
                        onClick={() => onRemoveMealRecord(item.id)}
                        aria-label={`${item.name} 기록 삭제`}
                        className="w-8 h-8 -my-1 inline-flex items-center justify-center rounded-full text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/50 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary"
                      >
                        <span className="material-symbols-outlined text-title-md">
                          delete_outline
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(item.source)}
                      aria-label={`${item.name} 저장 토글`}
                      aria-pressed={item.saved}
                      className={`w-8 h-8 -mr-1 -my-1 inline-flex items-center justify-center rounded-full hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary ${
                        item.saved
                          ? 'text-light-primary'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-title-md ${
                          item.saved ? 'filled' : ''
                        }`}
                      >
                        {item.saved ? 'bookmark' : 'bookmark_border'}
                      </span>
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDish(item.id)}
                  className="text-left flex flex-col gap-0.5 focus-visible:outline-2 focus-visible:outline-light-primary rounded"
                >
                  <h2 className="font-title text-title-md text-light-on-surface">
                    {item.name}
                  </h2>
                  <p className="font-body text-label-md text-light-on-surface-variant truncate">
                    {item.sublabel}
                  </p>
                </button>
              </div>
            </div>
          ))}
        </section>
      ) : (
        <div className="py-section text-center flex flex-col items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-display-lg text-light-on-surface-variant"
            aria-hidden="true"
          >
            restaurant
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant">
            해당 조건에 기록된 식사가 없어요.
          </p>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onChangeCategoryFilter('all');
                onChangeMealTimeFilter('전체');
              }}
              className="mt-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-state-change"
            >
              필터 전체 초기화
            </button>
          ) : (
            meals.length === 0 &&
            viewMode !== 'catalog' && (
              <button
                type="button"
                onClick={onGoExplore}
                className="mt-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-md transition-colors duration-state-change"
              >
                메뉴 추천받기
              </button>
            )
          )}
        </div>
      )}
    </main>
  );
};
