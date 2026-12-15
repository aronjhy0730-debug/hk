import React, { useState, useRef, useEffect } from 'react';
import { MEAL_TIME_FILTER_OPTIONS, MealTimeFilter } from '../data/menus';
import { BrandMark } from './BrandMark';

interface AppHeaderProps {
  showBack?: boolean;
  onBack?: () => void;
  titleOnly?: string;
  mealTimeFilter?: MealTimeFilter;
  onSelectMealTimeFilter?: (next: MealTimeFilter) => void;
  onOpenSettings?: () => void;
  onGoHome?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  showBack = false,
  onBack,
  titleOnly,
  mealTimeFilter,
  onSelectMealTimeFilter,
  onOpenSettings,
  onGoHome,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mealTimeFilter) {
      setMenuOpen(false);
    }
  }, [mealTimeFilter]);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const isFiltered = Boolean(mealTimeFilter && mealTimeFilter !== '전체');

  return (
    <header className="px-page-margin py-gutter-sm min-h-[56px] flex items-center justify-between gap-4 border-b border-light-outline-variant bg-light-surface sticky top-0 z-20">
      <div className="flex items-center gap-gutter-sm min-w-0">
        {showBack && onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="이전 화면으로"
            className="inline-flex items-center justify-center w-11 h-11 -ml-2 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        )}

        {titleOnly ? (
          <h1 className="font-title text-title-md text-light-on-surface truncate">
            {titleOnly}
          </h1>
        ) : onGoHome ? (
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center text-left py-1 rounded focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <BrandMark />
          </button>
        ) : (
          <BrandMark />
        )}
      </div>

      {!titleOnly && (
        <div className="flex items-center gap-gutter-sm shrink-0">
          {mealTimeFilter && (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={`식사 시간대별 보기 (현재 ${mealTimeFilter})`}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md min-h-[40px] rounded border transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isFiltered
                    ? 'bg-light-surface-variant border-light-primary text-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span className="font-label text-label-lg">{mealTimeFilter}</span>
                <span
                  className={`material-symbols-outlined text-title-md transition-transform duration-state-change ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  keyboard_arrow_down
                </span>
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="식사 시간대 선택"
                  className="absolute right-0 mt-gutter-xs w-36 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-md py-1 z-30"
                >
                  {MEAL_TIME_FILTER_OPTIONS.map((option) => {
                    const selected = mealTimeFilter === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          onSelectMealTimeFilter?.(option);
                          setMenuOpen(false);
                        }}
                        className={`w-full px-gutter-md min-h-[40px] flex items-center justify-between text-left font-label text-label-md transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary ${
                          selected
                            ? 'bg-light-surface-variant text-light-primary'
                            : 'text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span>{option}</span>
                        {selected && (
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            check
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="설정 열기"
              className="inline-flex items-center justify-center w-11 h-11 -mr-1 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined">settings</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};
