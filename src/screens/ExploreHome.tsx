import React, { useState } from 'react';
import {
  CUISINE_OPTIONS,
  CuisineType,
  FilterState,
  HERO_TABLE_IMAGE,
  MENUS,
  MOOD_OPTIONS,
  MoodPreference,
  SOUP_OPTIONS,
  SoupPreference,
} from '../data/menus';
import { BottomSheet } from '../components/BottomSheet';
import { FallbackImage } from '../components/FallbackImage';

interface ExploreHomeProps {
  filter: FilterState;
  strictCount: number;
  fallbackCount: number;
  onToggleCuisine: (cuisine: CuisineType) => void;
  onSelectSoup: (soup: SoupPreference) => void;
  onSelectMood: (mood: MoodPreference) => void;
  onResetFilter: () => void;
  onRecommend: () => void;
}

export const ExploreHome: React.FC<ExploreHomeProps> = ({
  filter,
  strictCount,
  fallbackCount,
  onToggleCuisine,
  onSelectSoup,
  onSelectMood,
  onResetFilter,
  onRecommend,
}) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const cuisineDisplay =
    filter.cuisines.length > 0 ? filter.cuisines.join(', ') : '전체';

  const hasCustomFilter =
    filter.cuisines.length > 0 ||
    filter.soup !== '상관없음' ||
    filter.mood !== '상관없음';

  return (
    <main className="flex-1 px-page-margin py-gutter-xl flex flex-col justify-center items-center">
      <div className="w-full max-w-lg mx-auto flex flex-col items-center gap-gutter-xl">
        {/* Centered Hero Title & Larger Editorial Image */}
        <section className="w-full flex flex-col items-center text-center gap-gutter-md">
          <div className="flex flex-col items-center gap-gutter-xs">
            <h1 className="font-headline text-headline-lg sm:text-display-lg text-light-on-surface text-balance">
              한 끼 결정하기
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-balance">
              조건 없이 시작하거나, 필요한 조건만 지정하세요.
            </p>
          </div>
          <figure className="w-full rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low shadow-sm">
            <FallbackImage
              src={HERO_TABLE_IMAGE}
              alt="따뜻한 한 끼 식탁"
              className="w-full h-56 sm:h-72 md:h-80 object-cover"
            />
          </figure>
        </section>

        {/* Centered Selection Conditions & Prominent Primary CTA */}
        <div className="w-full flex flex-col items-center gap-gutter-lg">
          <section className="w-full flex flex-col">
            <div className="pb-gutter-sm border-b border-light-outline-variant flex items-center justify-between gap-2">
              <h2 className="font-label text-label-md text-light-on-surface-variant">
                선택 조건
              </h2>
              <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                {strictCount > 0
                  ? `후보 ${strictCount}개 / ${MENUS.length}개`
                  : `유사 ${fallbackCount}개 / ${MENUS.length}개`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsSheetOpen(true)}
              className="w-full py-gutter-md min-h-[52px] flex items-center justify-between gap-4 border-b border-light-outline-variant text-left hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="font-body text-body-lg text-light-on-surface whitespace-nowrap shrink-0">
                음식 종류
              </span>
              <span className="flex items-center gap-gutter-xs text-light-on-surface-variant min-w-0">
                <span className="font-body text-body-md truncate">
                  {cuisineDisplay}
                </span>
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  chevron_right
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsSheetOpen(true)}
              className="w-full py-gutter-md min-h-[52px] flex items-center justify-between gap-4 border-b border-light-outline-variant text-left hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="font-body text-body-lg text-light-on-surface whitespace-nowrap shrink-0">
                음식 구성
              </span>
              <span className="flex items-center gap-gutter-xs text-light-on-surface-variant min-w-0">
                <span className="font-body text-body-md truncate">{filter.soup}</span>
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  chevron_right
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsSheetOpen(true)}
              className="w-full py-gutter-md min-h-[52px] flex items-center justify-between gap-4 border-b border-light-outline-variant text-left hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="font-body text-body-lg text-light-on-surface whitespace-nowrap shrink-0">
                분위기·맛
              </span>
              <span className="flex items-center gap-gutter-xs text-light-on-surface-variant min-w-0">
                <span className="font-body text-body-md truncate">{filter.mood}</span>
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  chevron_right
                </span>
              </span>
            </button>

            <p className="pt-gutter-md text-center font-body text-label-md text-light-on-surface-variant">
              조건은 추천을 받은 뒤에도 바꿀 수 있어요.
            </p>
          </section>

          <section className="w-full flex flex-col items-center">
            <button
              type="button"
              onClick={onRecommend}
              className="w-full min-h-[60px] inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-lg rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container shadow-sm transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                auto_awesome
              </span>
              <span className="font-title text-title-md">메뉴 추천받기</span>
            </button>
          </section>
        </div>
      </div>

      {/* Condition Filter Bottom Sheet */}
      <BottomSheet
        open={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        title="조건 조정"
        titleId="filter-sheet-title"
      >
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant">
              음식 종류 · 복수 선택
            </span>
            {hasCustomFilter && (
              <button
                type="button"
                onClick={onResetFilter}
                className="font-label text-label-md text-light-primary underline underline-offset-4 hover:text-light-primary-container min-h-[28px] px-1 focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                조건 초기화
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
            {CUISINE_OPTIONS.map((cuisine) => {
              const isSelected = filter.cuisines.includes(cuisine);
              return (
                <button
                  key={cuisine}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onToggleCuisine(cuisine)}
                  className={`min-h-[44px] px-gutter-md py-gutter-md rounded border text-left font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {cuisine}
                </button>
              );
            })}
          </div>
          <span className="font-body text-label-md text-light-on-surface-variant">
            아무것도 고르지 않으면 전체 종류를 포함해요.
          </span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            국물 여부
          </span>
          <div className="grid grid-cols-3 gap-gutter-sm">
            {SOUP_OPTIONS.map((soup) => {
              const isSelected = filter.soup === soup;
              return (
                <button
                  key={soup}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectSoup(soup)}
                  className={`min-h-[44px] px-gutter-md py-gutter-md rounded border text-center font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {soup}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            분위기·맛
          </span>
          <div className="flex flex-wrap gap-gutter-sm">
            {MOOD_OPTIONS.map((mood) => {
              const isSelected = filter.mood === mood;
              return (
                <button
                  key={mood}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectMood(mood)}
                  className={`min-h-[40px] px-gutter-md py-gutter-xs rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {mood}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsSheetOpen(false)}
          className="w-full min-h-[48px] py-gutter-md rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          {strictCount > 0
            ? `조건 적용하기 · ${strictCount}개 후보`
            : `조건 적용하기 · 유사 메뉴 ${fallbackCount}개`}
        </button>
      </BottomSheet>
    </main>
  );
};
