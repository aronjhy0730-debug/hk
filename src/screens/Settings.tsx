import React, { useState } from 'react';
import {
  AppSettings,
  AVOID_OPTIONS,
  MAP_APP_OPTIONS,
  MapApp,
  MealTime,
  SETTINGS_MEAL_TIMES,
} from '../data/menus';

interface SettingsProps {
  settings: AppSettings;
  mealsClearedNotice: boolean;
  onSelectDefaultMeal: (meal: MealTime) => void;
  onToggleExcludeRecent: () => void;
  onToggleAvoidIngredient: (ingredient: string) => void;
  onAddCustomAvoidIngredient: (raw: string) => { ok: boolean; error?: string };
  onSelectDefaultMapApp: (app: MapApp) => void;
  onClearMealsHistory: () => void;
}

export const Settings: React.FC<SettingsProps> = ({
  settings,
  mealsClearedNotice,
  onSelectDefaultMeal,
  onToggleExcludeRecent,
  onToggleAvoidIngredient,
  onAddCustomAvoidIngredient,
  onSelectDefaultMapApp,
  onClearMealsHistory,
}) => {
  const [customInput, setCustomInput] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);

  const customAvoidIngredients = settings.avoidIngredients.filter(
    (item) => !(AVOID_OPTIONS as readonly string[]).includes(item)
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onAddCustomAvoidIngredient(customInput);
    if (res.ok) {
      setCustomInput('');
      setInputError(null);
    } else if (res.error) {
      setInputError(res.error);
    }
  };

  return (
    <main className="flex-1 px-page-margin py-gutter-xl flex flex-col gap-section max-w-2xl w-full mx-auto">
      {/* Section 1: 추천 기본 설정 */}
      <section className="flex flex-col">
        <div className="pb-gutter-sm border-b border-light-outline-variant">
          <h2 className="font-label text-label-md text-light-on-surface-variant">
            추천 기본 설정
          </h2>
        </div>

        {/* Default Meal Time */}
        <div className="py-gutter-lg flex flex-col gap-gutter-sm border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-body-lg text-light-on-surface">
              기본 식사 시간대
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant">
              ‘오늘 이 메뉴 먹기’를 눌러 식사를 기록할 때 기본으로 저장되는 시간대예요.
            </span>
          </div>
          <div className="grid grid-cols-4 gap-gutter-sm">
            {SETTINGS_MEAL_TIMES.map((meal) => {
              const isSelected = settings.defaultMeal === meal;
              return (
                <button
                  key={meal}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectDefaultMeal(meal)}
                  className={`min-h-[44px] py-gutter-sm rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {meal}
                </button>
              );
            })}
          </div>
        </div>

        {/* Exclude Recent Meals Toggle */}
        <div className="py-gutter-lg flex items-center justify-between gap-gutter-md border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-body-lg text-light-on-surface">
              최근 먹은 메뉴 제외
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant">
              최근 3일 내 기록된 메뉴는 추천에서 건너뜁니다.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.excludeRecent}
            aria-label="최근 먹은 메뉴 제외"
            onClick={onToggleExcludeRecent}
            className={`w-12 h-7 rounded-full p-1 flex items-center transition-colors duration-state-change shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
              settings.excludeRecent
                ? 'bg-light-primary justify-end'
                : 'bg-light-surface-container-highest justify-start'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full transition-transform ${
                settings.excludeRecent
                  ? 'bg-light-on-primary'
                  : 'bg-light-on-surface-variant'
              }`}
            />
          </button>
        </div>

        {/* Disliked / Allergy Ingredients + Custom Input */}
        <div className="py-gutter-lg flex flex-col gap-gutter-sm border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-body-lg text-light-on-surface">
              제외할 재료
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant">
              선택하거나 직접 추가한 재료가 포함된 메뉴는 추천하지 않아요.
            </span>
          </div>

          <div className="flex flex-wrap gap-gutter-sm">
            {AVOID_OPTIONS.map((ingredient) => {
              const isSelected = settings.avoidIngredients.includes(ingredient);
              return (
                <button
                  key={ingredient}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onToggleAvoidIngredient(ingredient)}
                  className={`min-h-[40px] px-gutter-md py-gutter-xs rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {ingredient}
                </button>
              );
            })}

            {customAvoidIngredients.map((ingredient) => (
              <button
                key={ingredient}
                type="button"
                onClick={() => onToggleAvoidIngredient(ingredient)}
                aria-label={`${ingredient} 제외 해제`}
                className="min-h-[40px] px-gutter-md py-gutter-xs rounded border border-light-primary bg-light-surface-variant text-light-primary font-label text-label-md inline-flex items-center gap-1.5 transition-colors duration-state-change whitespace-nowrap hover:bg-light-secondary-container/40 focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span>{ingredient}</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  close
                </span>
              </button>
            ))}
          </div>

          <form onSubmit={handleAddSubmit} className="pt-gutter-xs flex items-center gap-gutter-sm">
            <input
              type="text"
              value={customInput}
              maxLength={20}
              onChange={(e) => {
                setCustomInput(e.target.value);
                if (inputError) setInputError(null);
              }}
              placeholder="직접 입력 (예: 돼지고기, 계란, 오이)"
              aria-label="제외할 재료 직접 입력"
              className="flex-1 min-w-0 min-h-[42px] px-gutter-md rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:outline-none focus:border-light-primary"
            />
            <button
              type="submit"
              className="min-h-[42px] px-gutter-lg rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              추가
            </button>
          </form>

          {inputError && (
            <p className="font-body text-label-md text-light-error" role="alert">
              {inputError}
            </p>
          )}
        </div>
      </section>

      {/* Section 2: 외부 앱 연동 */}
      <section className="flex flex-col">
        <div className="pb-gutter-sm border-b border-light-outline-variant">
          <h2 className="font-label text-label-md text-light-on-surface-variant">
            외부 앱 연동
          </h2>
        </div>

        <div className="py-gutter-lg flex items-center justify-between gap-gutter-md border-b border-light-outline-variant">
          <span className="font-body text-body-lg text-light-on-surface">
            기본 지도 앱
          </span>
          <div className="flex items-center gap-gutter-xs">
            {MAP_APP_OPTIONS.map((app) => {
              const isSelected = settings.defaultMapApp === app;
              return (
                <button
                  key={app}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectDefaultMapApp(app)}
                  className={`min-h-[40px] px-gutter-md py-gutter-xs rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {app}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: 앱 정보 & 데이터 관리 */}
      <section className="flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between py-gutter-md border-b border-light-outline-variant">
          <span className="font-body text-body-md text-light-on-surface-variant">
            앱 버전
          </span>
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            v1.0.0
          </span>
        </div>

        <button
          type="button"
          onClick={onClearMealsHistory}
          className="w-full min-h-[48px] py-gutter-md rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-error hover:bg-light-error-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-error"
        >
          <span className="font-label text-label-lg">내 식사 기록 초기화</span>
        </button>

        {mealsClearedNotice && (
          <p className="text-center font-label text-label-md text-light-on-surface-variant">
            저장된 식사 기록이 초기화되었어요.
          </p>
        )}
      </section>
    </main>
  );
};
