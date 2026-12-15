import { useState, useMemo, useCallback } from 'react';
import { CuisineType, MealTimeFilter, MENUS, MenuItem } from './data/menus';
import { useHankkiState } from './hooks/useHankkiState';
import { AppHeader } from './components/AppHeader';
import { ActiveRootTab, BottomNav } from './components/BottomNav';
import { RecommendationRevealOverlay } from './components/RecommendationRevealOverlay';
import { ExploreHome } from './screens/ExploreHome';
import { ExploreResult, ResultViewMode } from './screens/ExploreResult';
import { FoodDex, MealViewMode, CategoryFilter } from './screens/FoodDex';
import { Settings } from './screens/Settings';
import { Tournament } from './screens/Tournament';

type ScreenView = 'home' | 'result' | 'tournament' | 'meals' | 'settings';

interface HistoryEntry {
  screen: ScreenView;
  menuId?: string;
  resultMode?: ResultViewMode;
}

export function App() {
  const {
    settings,
    filter,
    meals,
    mealsClearedNotice,
    setMealsClearedNotice,
    toggleCuisine,
    setSoup,
    setMood,
    resetFilter,
    setCuisinePreset,
    setDefaultMeal,
    toggleExcludeRecent,
    toggleAvoidIngredient,
    addCustomAvoidIngredient,
    setDefaultMapApp,
    toggleSaveMeal,
    logMealToday,
    updateMealTimeForRecord,
    removeMealRecord,
    clearMealsHistory,
    getFilteredCandidates,
    pickWeightedMenu,
  } = useHankkiState();

  const [history, setHistory] = useState<HistoryEntry[]>([{ screen: 'home' }]);
  const [selectedMenuId, setSelectedMenuId] = useState<string>('malaxiangguo');
  const [dexViewMode, setDexViewMode] = useState<MealViewMode>('all');
  const [dexCategoryFilter, setDexCategoryFilter] = useState<CategoryFilter>('all');
  const [dexMealTimeFilter, setDexMealTimeFilter] = useState<MealTimeFilter>('전체');
  const [pendingReveal, setPendingReveal] = useState<{
    menu: MenuItem;
    pool: MenuItem[];
    isReroll: boolean;
  } | null>(null);

  const currentEntry = history[history.length - 1];
  const screen = currentEntry.screen;
  const resultMode: ResultViewMode = currentEntry.resultMode ?? 'recommend';

  const { candidates, strictCount, relaxed, relaxReason } = useMemo(
    () => getFilteredCandidates(),
    [getFilteredCandidates]
  );

  const activeMenu = useMemo(() => {
    const targetId = currentEntry.menuId ?? selectedMenuId;
    const found = MENUS.find((m) => m.id === targetId);
    if (found) return found;
    return candidates[0] || MENUS[0];
  }, [currentEntry.menuId, selectedMenuId, candidates]);

  const pushScreen = useCallback(
    (
      nextScreen: ScreenView,
      options?: { menuId?: string; resultMode?: ResultViewMode }
    ) => {
      const nextEntry: HistoryEntry = {
        screen: nextScreen,
        menuId: options?.menuId,
        resultMode: options?.resultMode,
      };
      setHistory((prev) => {
        const top = prev[prev.length - 1];
        if (
          top.screen === nextEntry.screen &&
          top.menuId === nextEntry.menuId &&
          top.resultMode === nextEntry.resultMode
        ) {
          return prev;
        }
        return [...prev, nextEntry];
      });
      if (options?.menuId) {
        setSelectedMenuId(options.menuId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const resetToRoot = (rootScreen: 'home' | 'tournament' | 'meals') => {
    setPendingReveal(null);
    setHistory([{ screen: rootScreen }]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateCurrentResultMenu = useCallback((menuId: string) => {
    setSelectedMenuId(menuId);
    setHistory((prev) => {
      const next = [...prev];
      const top = next[next.length - 1];
      if (top && top.screen === 'result') {
        next[next.length - 1] = { ...top, menuId };
      }
      return next;
    });
  }, []);

  const goBack = () => {
    setPendingReveal(null);
    setHistory((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.slice(0, -1);
      const target = next[next.length - 1];
      if (target.menuId) {
        setSelectedMenuId(target.menuId);
      }
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecommend = () => {
    const pool = candidates.length > 0 ? candidates : MENUS;
    const picked = pickWeightedMenu(pool);
    setPendingReveal({ menu: picked, pool, isReroll: false });
  };

  const handleReroll = () => {
    const filteredOthers = candidates.filter((m) => m.id !== activeMenu.id);
    const fallbackPool = MENUS.filter((m) => m.id !== activeMenu.id);
    const pickPool = filteredOthers.length > 0 ? filteredOthers : fallbackPool;
    const nextItem = pickWeightedMenu(pickPool, activeMenu.id);
    setPendingReveal({ menu: nextItem, pool: pickPool, isReroll: true });
  };

  const handleCompleteReveal = useCallback(() => {
    setPendingReveal((current) => {
      if (!current) return null;
      if (current.isReroll) {
        updateCurrentResultMenu(current.menu.id);
      } else {
        pushScreen('result', {
          menuId: current.menu.id,
          resultMode: 'recommend',
        });
      }
      return null;
    });
  }, [pushScreen, updateCurrentResultMenu]);

  const handleSelectDish = (dishId: string) => {
    pushScreen('result', { menuId: dishId, resultMode: 'detail' });
  };

  const handleOpenSettings = () => {
    setMealsClearedNotice(false);
    pushScreen('settings');
  };

  const handleRecommendUnderrepresentedCuisine = (cuisine: CuisineType) => {
    setCuisinePreset([cuisine]);
    resetToRoot('home');
  };

  const handleSelectTab = (tab: ActiveRootTab) => {
    if (tab === 'explore') {
      resetToRoot('home');
    } else if (tab === 'tournament') {
      resetToRoot('tournament');
    } else {
      resetToRoot('meals');
    }
  };

  // Preserve active '내 식사' tab when viewing dish detail opened from My Meals
  const activeTab: ActiveRootTab =
    screen === 'meals' || (screen === 'result' && resultMode === 'detail')
      ? 'meals'
      : screen === 'tournament'
      ? 'tournament'
      : 'explore';

  return (
    <div className="min-h-screen bg-light-surface-container-low sm:py-4 md:py-6 flex flex-col items-center">
      <div className="w-full max-w-md md:max-w-3xl lg:max-w-4xl flex-1 sm:rounded-xl sm:border sm:border-light-outline-variant bg-light-surface flex flex-col justify-between overflow-x-clip shadow-sm">
        {screen === 'settings' ? (
          <AppHeader
            showBack
            onBack={goBack}
            titleOnly="설정"
          />
        ) : (
          <AppHeader
            showBack={screen === 'result'}
            onBack={goBack}
            onGoHome={() => resetToRoot('home')}
            mealTimeFilter={screen === 'meals' ? dexMealTimeFilter : undefined}
            onSelectMealTimeFilter={
              screen === 'meals' ? setDexMealTimeFilter : undefined
            }
            onOpenSettings={handleOpenSettings}
          />
        )}

        {screen === 'home' && (
          <ExploreHome
            filter={filter}
            strictCount={strictCount}
            fallbackCount={candidates.length}
            onToggleCuisine={toggleCuisine}
            onSelectSoup={setSoup}
            onSelectMood={setMood}
            onResetFilter={resetFilter}
            onRecommend={handleRecommend}
          />
        )}

        {screen === 'tournament' && (
          <Tournament
            filteredCandidates={candidates}
            settings={settings}
            mealRecords={meals}
            onToggleBookmark={toggleSaveMeal}
            onLogMealToday={(menu) => logMealToday(menu, filter.mealTime)}
            onGoToMyMeals={() => pushScreen('meals')}
          />
        )}

        {screen === 'result' && (
          <ExploreResult
            mode={resultMode}
            menu={activeMenu}
            candidates={candidates}
            relaxed={relaxed}
            relaxReason={relaxReason}
            filter={filter}
            settings={settings}
            mealRecords={meals}
            onEditConditions={() => resetToRoot('home')}
            onBackToList={goBack}
            onReroll={handleReroll}
            onSelectCandidate={updateCurrentResultMenu}
            onToggleBookmark={toggleSaveMeal}
            onLogMealToday={(menu) => logMealToday(menu, filter.mealTime)}
            onUpdateLoggedMealTime={updateMealTimeForRecord}
            onUndoMealLog={removeMealRecord}
            onGoToMyMeals={() => pushScreen('meals')}
          />
        )}

        {screen === 'meals' && (
          <FoodDex
            meals={meals}
            viewMode={dexViewMode}
            categoryFilter={dexCategoryFilter}
            mealTimeFilter={dexMealTimeFilter}
            onChangeViewMode={setDexViewMode}
            onChangeCategoryFilter={setDexCategoryFilter}
            onChangeMealTimeFilter={setDexMealTimeFilter}
            onSelectDish={handleSelectDish}
            onToggleBookmark={toggleSaveMeal}
            onRemoveMealRecord={removeMealRecord}
            onRecommendCuisine={handleRecommendUnderrepresentedCuisine}
            onGoExplore={() => resetToRoot('home')}
          />
        )}

        {screen === 'settings' && (
          <Settings
            settings={settings}
            mealsClearedNotice={mealsClearedNotice}
            onSelectDefaultMeal={setDefaultMeal}
            onToggleExcludeRecent={toggleExcludeRecent}
            onToggleAvoidIngredient={toggleAvoidIngredient}
            onAddCustomAvoidIngredient={addCustomAvoidIngredient}
            onSelectDefaultMapApp={setDefaultMapApp}
            onClearMealsHistory={clearMealsHistory}
          />
        )}

        {screen !== 'settings' && (
          <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
        )}
      </div>

      <RecommendationRevealOverlay
        open={Boolean(pendingReveal)}
        targetMenu={pendingReveal?.menu ?? null}
        pool={pendingReveal?.pool ?? []}
        isReroll={Boolean(pendingReveal?.isReroll)}
        onComplete={handleCompleteReveal}
      />
    </div>
  );
}

export default App;
