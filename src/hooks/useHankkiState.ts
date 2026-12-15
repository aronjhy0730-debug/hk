import { useState, useEffect, useCallback } from 'react';
import {
  AppSettings,
  CUISINE_OPTIONS,
  CuisineType,
  doesMenuContainAvoid,
  doesMenuMatchMood,
  FilterState,
  INITIAL_MEAL_RECORDS,
  MAP_APP_OPTIONS,
  MapApp,
  MEAL_TIMES,
  MealRecord,
  MealTime,
  MENUS,
  MenuItem,
  MOOD_OPTIONS,
  MoodPreference,
  SOUP_OPTIONS,
  SoupPreference,
} from '../data/menus';

const STORAGE_KEYS = {
  SETTINGS: 'hankki_settings_v1',
  FILTER: 'hankki_filter_v1',
  MEALS: 'hankki_meals_v1',
  MEALS_CLEARED: 'hankki_meals_cleared_v1',
};

const DEFAULT_SETTINGS: AppSettings = {
  defaultMeal: '점심',
  excludeRecent: true,
  avoidIngredients: ['고수'],
  defaultMapApp: '네이버 지도',
};

const DEFAULT_FILTER: FilterState = {
  cuisines: ['중식'],
  soup: '국물 없음',
  mood: '상관없음',
  mealTime: DEFAULT_SETTINGS.defaultMeal,
};

export type RelaxReason = 'none' | 'recent' | 'soup' | 'all';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function sanitizeSettings(raw: Partial<AppSettings> | null): AppSettings {
  if (!raw || typeof raw !== 'object') return DEFAULT_SETTINGS;
  const defaultMeal = MEAL_TIMES.includes(raw.defaultMeal as MealTime)
    ? (raw.defaultMeal as MealTime)
    : DEFAULT_SETTINGS.defaultMeal;
  const excludeRecent =
    typeof raw.excludeRecent === 'boolean'
      ? raw.excludeRecent
      : DEFAULT_SETTINGS.excludeRecent;
  const avoidIngredients = Array.isArray(raw.avoidIngredients)
    ? Array.from(
        new Set(
          raw.avoidIngredients
            .filter((item): item is string => typeof item === 'string')
            .map((item) => item.trim())
            .filter((item) => item.length > 0 && item.length <= 20)
        )
      )
    : DEFAULT_SETTINGS.avoidIngredients;
  const defaultMapApp = MAP_APP_OPTIONS.includes(raw.defaultMapApp as MapApp)
    ? (raw.defaultMapApp as MapApp)
    : DEFAULT_SETTINGS.defaultMapApp;

  return { defaultMeal, excludeRecent, avoidIngredients, defaultMapApp };
}

function sanitizeFilter(
  raw: Partial<FilterState> | null,
  fallbackMeal: MealTime
): FilterState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_FILTER, mealTime: fallbackMeal };
  }
  const cuisines = Array.isArray(raw.cuisines)
    ? raw.cuisines.filter((c): c is CuisineType =>
        CUISINE_OPTIONS.includes(c as CuisineType)
      )
    : DEFAULT_FILTER.cuisines;
  const soup = SOUP_OPTIONS.includes(raw.soup as SoupPreference)
    ? (raw.soup as SoupPreference)
    : DEFAULT_FILTER.soup;
  const mood = MOOD_OPTIONS.includes(raw.mood as MoodPreference)
    ? (raw.mood as MoodPreference)
    : DEFAULT_FILTER.mood;
  const mealTime = MEAL_TIMES.includes(raw.mealTime as MealTime)
    ? (raw.mealTime as MealTime)
    : fallbackMeal;

  return { cuisines, soup, mood, mealTime };
}

export function useHankkiState() {
  const [settings, setSettings] = useState<AppSettings>(() =>
    sanitizeSettings(readJson<Partial<AppSettings> | null>(STORAGE_KEYS.SETTINGS, null))
  );

  const [filter, setFilter] = useState<FilterState>(() => {
    const savedSettings = sanitizeSettings(
      readJson<Partial<AppSettings> | null>(STORAGE_KEYS.SETTINGS, null)
    );
    return sanitizeFilter(
      readJson<Partial<FilterState> | null>(STORAGE_KEYS.FILTER, null),
      savedSettings.defaultMeal
    );
  });

  const [meals, setMeals] = useState<MealRecord[]>(() => {
    try {
      if (localStorage.getItem(STORAGE_KEYS.MEALS_CLEARED) === 'true') {
        return [];
      }
    } catch {
      // ignore
    }
    const stored = readJson<MealRecord[]>(STORAGE_KEYS.MEALS, INITIAL_MEAL_RECORDS);
    if (!Array.isArray(stored)) return INITIAL_MEAL_RECORDS;
    return stored
      .filter((record) => record && typeof record.id === 'string')
      .map((record) => {
        const catalogItem = MENUS.find((m) => m.id === record.id);
        const initialRecord = INITIAL_MEAL_RECORDS.find((r) => r.id === record.id);
        const inferredFromLabel = MEAL_TIMES.find((t) =>
          typeof record.dateLabel === 'string' && record.dateLabel.includes(t)
        );
        const validMealTime =
          record.mealTime && MEAL_TIMES.includes(record.mealTime)
            ? record.mealTime
            : inferredFromLabel ??
              (record.logged ? initialRecord?.mealTime : undefined);
        const syncedDateLabel =
          initialRecord &&
          record.logged &&
          !inferredFromLabel &&
          typeof record.dateLabel === 'string' &&
          initialRecord.dateLabel.startsWith(record.dateLabel)
            ? initialRecord.dateLabel
            : record.dateLabel;

        return catalogItem
          ? {
              ...record,
              name: catalogItem.name,
              cuisine: catalogItem.cuisine,
              image: catalogItem.image,
              dateLabel: syncedDateLabel,
              mealTime: validMealTime,
            }
          : { ...record, mealTime: validMealTime };
      });
  });

  const [mealsClearedNotice, setMealsClearedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FILTER, JSON.stringify(filter));
    } catch {
      // ignore storage errors
    }
  }, [filter]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(meals));
    } catch {
      // ignore storage errors
    }
  }, [meals]);

  const cycleMealTime = useCallback(() => {
    setFilter((prev) => {
      const idx = MEAL_TIMES.indexOf(prev.mealTime);
      const nextMeal = MEAL_TIMES[(idx + 1) % MEAL_TIMES.length];
      return { ...prev, mealTime: nextMeal };
    });
  }, []);

  const toggleCuisine = useCallback((cuisine: CuisineType) => {
    setFilter((prev) => {
      const exists = prev.cuisines.includes(cuisine);
      return {
        ...prev,
        cuisines: exists
          ? prev.cuisines.filter((c) => c !== cuisine)
          : [...prev.cuisines, cuisine],
      };
    });
  }, []);

  const setSoup = useCallback((soup: SoupPreference) => {
    setFilter((prev) => ({ ...prev, soup }));
  }, []);

  const setMood = useCallback((mood: MoodPreference) => {
    setFilter((prev) => ({ ...prev, mood }));
  }, []);

  const resetFilter = useCallback(() => {
    setFilter((prev) => ({
      ...prev,
      cuisines: [],
      soup: '상관없음',
      mood: '상관없음',
    }));
  }, []);

  const setCuisinePreset = useCallback((cuisines: CuisineType[]) => {
    setFilter((prev) => ({
      ...prev,
      cuisines,
      soup: '상관없음',
      mood: '상관없음',
    }));
  }, []);

  const setDefaultMeal = useCallback((meal: MealTime) => {
    setSettings((prev) => ({ ...prev, defaultMeal: meal }));
    setFilter((prev) => ({ ...prev, mealTime: meal }));
  }, []);

  const toggleExcludeRecent = useCallback(() => {
    setSettings((prev) => ({ ...prev, excludeRecent: !prev.excludeRecent }));
  }, []);

  const toggleAvoidIngredient = useCallback((ingredient: string) => {
    setSettings((prev) => {
      const exists = prev.avoidIngredients.includes(ingredient);
      return {
        ...prev,
        avoidIngredients: exists
          ? prev.avoidIngredients.filter((i) => i !== ingredient)
          : [...prev.avoidIngredients, ingredient],
      };
    });
  }, []);

  const addCustomAvoidIngredient = useCallback(
    (rawIngredient: string): { ok: boolean; error?: string } => {
      const trimmed = rawIngredient.trim();
      if (!trimmed) {
        return { ok: false, error: '제외할 재료를 입력해 주세요.' };
      }
      if (trimmed.length > 20) {
        return { ok: false, error: '재료 이름은 20자 이내로 입력해 주세요.' };
      }
      if (settings.avoidIngredients.includes(trimmed)) {
        return { ok: false, error: `'${trimmed}'은(는) 이미 제외 목록에 있어요.` };
      }
      setSettings((prev) => {
        if (prev.avoidIngredients.includes(trimmed)) return prev;
        return {
          ...prev,
          avoidIngredients: [...prev.avoidIngredients, trimmed],
        };
      });
      return { ok: true };
    },
    [settings.avoidIngredients]
  );

  const setDefaultMapApp = useCallback((app: MapApp) => {
    setSettings((prev) => ({ ...prev, defaultMapApp: app }));
  }, []);

  const toggleSaveMeal = useCallback((menu: MenuItem | MealRecord) => {
    try {
      localStorage.removeItem(STORAGE_KEYS.MEALS_CLEARED);
    } catch {
      // ignore
    }
    setMealsClearedNotice(false);
    setMeals((prev) => {
      const idx = prev.findIndex((m) => m.id === menu.id);
      if (idx !== -1) {
        const current = prev[idx];
        const nextSaved = !current.saved;
        if (!nextSaved && !current.logged) {
          return prev.filter((m) => m.id !== menu.id);
        }
        const updated = [...prev];
        updated[idx] = { ...current, saved: nextSaved };
        return updated;
      }
      return [
        {
          id: menu.id,
          name: menu.name,
          cuisine: menu.cuisine,
          image: menu.image,
          dateLabel: '저장한 메뉴',
          saved: true,
          logged: false,
          recentWithin3Days: false,
        },
        ...prev,
      ];
    });
  }, []);

  const logMealToday = useCallback((menu: MenuItem, mealTime: MealTime) => {
    try {
      localStorage.removeItem(STORAGE_KEYS.MEALS_CLEARED);
    } catch {
      // ignore
    }
    setMealsClearedNotice(false);
    setMeals((prev) => {
      const idx = prev.findIndex((m) => m.id === menu.id);
      const dateLabel = `최근 식사 · 오늘 ${mealTime}`;
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          logged: true,
          dateLabel,
          mealTime,
          recentWithin3Days: true,
        };
        return updated;
      }
      return [
        {
          id: menu.id,
          name: menu.name,
          cuisine: menu.cuisine,
          image: menu.image,
          dateLabel,
          mealTime,
          saved: false,
          logged: true,
          recentWithin3Days: true,
        },
        ...prev,
      ];
    });
  }, []);

  const updateMealTimeForRecord = useCallback(
    (menuId: string, mealTime: MealTime) => {
      setMeals((prev) =>
        prev.map((m) =>
          m.id === menuId
            ? {
                ...m,
                logged: true,
                mealTime,
                dateLabel: `최근 식사 · 오늘 ${mealTime}`,
                recentWithin3Days: true,
              }
            : m
        )
      );
    },
    []
  );

  const removeMealRecord = useCallback((menuId: string) => {
    setMeals((prev) => {
      const next = prev.filter((m) => m.id !== menuId);
      if (next.length === 0) {
        try {
          localStorage.setItem(STORAGE_KEYS.MEALS_CLEARED, 'true');
        } catch {
          // ignore
        }
      }
      return next;
    });
  }, []);

  const clearMealsHistory = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.MEALS_CLEARED, 'true');
    } catch {
      // ignore
    }
    setMeals([]);
    setMealsClearedNotice(true);
  }, []);

  const getFilteredCandidates = useCallback(
    (
      overrideFilter?: FilterState
    ): {
      candidates: MenuItem[];
      strictCount: number;
      relaxed: boolean;
      relaxReason: RelaxReason;
    } => {
      const activeFilter = overrideFilter || filter;
      const recentLoggedIds = new Set(
        meals
          .filter((m) => m.logged && m.recentWithin3Days)
          .map((m) => m.id)
      );

      // Strict filter: cuisine + soup + mood + avoid ingredients + optional recent exclusion
      let list = MENUS.filter((m) => {
        const cuisineOk =
          activeFilter.cuisines.length === 0 ||
          activeFilter.cuisines.includes(m.cuisine);
        const soupOk =
          activeFilter.soup === '상관없음' || m.soup === activeFilter.soup;
        const moodOk = doesMenuMatchMood(m, activeFilter.mood);
        const avoidOk = !doesMenuContainAvoid(m, settings.avoidIngredients);
        const recentOk = !settings.excludeRecent || !recentLoggedIds.has(m.id);
        return cuisineOk && soupOk && moodOk && avoidOk && recentOk;
      });

      if (list.length > 0) {
        return {
          candidates: list,
          strictCount: list.length,
          relaxed: false,
          relaxReason: 'none',
        };
      }

      // Relax recent-meal exclusion first while keeping user's cuisine/soup/mood/avoid rules
      list = MENUS.filter((m) => {
        const cuisineOk =
          activeFilter.cuisines.length === 0 ||
          activeFilter.cuisines.includes(m.cuisine);
        const soupOk =
          activeFilter.soup === '상관없음' || m.soup === activeFilter.soup;
        const moodOk = doesMenuMatchMood(m, activeFilter.mood);
        const avoidOk = !doesMenuContainAvoid(m, settings.avoidIngredients);
        return cuisineOk && soupOk && moodOk && avoidOk;
      });

      if (list.length > 0) {
        return {
          candidates: list,
          strictCount: 0,
          relaxed: true,
          relaxReason: 'recent',
        };
      }

      // Relax mood & soup while keeping cuisine & avoid
      list = MENUS.filter((m) => {
        const cuisineOk =
          activeFilter.cuisines.length === 0 ||
          activeFilter.cuisines.includes(m.cuisine);
        const avoidOk = !doesMenuContainAvoid(m, settings.avoidIngredients);
        return cuisineOk && avoidOk;
      });

      if (list.length > 0) {
        return {
          candidates: list,
          strictCount: 0,
          relaxed: true,
          relaxReason: 'soup',
        };
      }

      // Fallback to all non-avoided menus or full catalog
      const nonAvoided = MENUS.filter(
        (m) => !doesMenuContainAvoid(m, settings.avoidIngredients)
      );
      return {
        candidates: nonAvoided.length > 0 ? nonAvoided : MENUS,
        strictCount: 0,
        relaxed: true,
        relaxReason: 'all',
      };
    },
    [filter, meals, settings.avoidIngredients, settings.excludeRecent]
  );

  const pickWeightedMenu = useCallback(
    (pool: MenuItem[], excludeId?: string): MenuItem => {
      const eligible = pool.filter((m) => m.id !== excludeId);
      const source = eligible.length > 0 ? eligible : pool.length > 0 ? pool : MENUS;

      const cuisineCounts = new Map<CuisineType, number>();
      meals
        .filter((m) => m.logged)
        .forEach((m) => {
          cuisineCounts.set(m.cuisine, (cuisineCounts.get(m.cuisine) ?? 0) + 1);
        });

      const recentIds = new Set(
        meals.filter((m) => m.logged && m.recentWithin3Days).map((m) => m.id)
      );

      const weights = source.map((item) => {
        const count = cuisineCounts.get(item.cuisine) ?? 0;
        const cuisineBonus = count === 0 ? 3 : count === 1 ? 2 : 1;
        const freshnessBonus = recentIds.has(item.id) ? 0.4 : 1.5;
        return cuisineBonus * freshnessBonus;
      });

      const totalWeight = weights.reduce((sum, w) => sum + w, 0);
      let cursor = Math.random() * totalWeight;
      for (let i = 0; i < source.length; i++) {
        cursor -= weights[i];
        if (cursor <= 0) return source[i];
      }
      return source[source.length - 1];
    },
    [meals]
  );

  return {
    settings,
    filter,
    meals,
    mealsClearedNotice,
    setMealsClearedNotice,
    cycleMealTime,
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
  };
}
