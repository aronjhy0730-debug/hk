import React from 'react';

export type ActiveRootTab = 'explore' | 'tournament' | 'meals';

interface BottomNavProps {
  activeTab: ActiveRootTab;
  onSelectTab: (tab: ActiveRootTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="메인 내비게이션"
      className="w-full bg-light-surface border-t border-light-outline-variant sticky bottom-0 z-20"
    >
      <div className="grid grid-cols-3">
        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          aria-current={activeTab === 'explore' ? 'page' : undefined}
          className={`min-h-[48px] py-gutter-md flex items-center justify-center border-t-2 transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
            activeTab === 'explore'
              ? 'border-light-primary text-light-primary'
              : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <span className="font-label text-label-lg">추천</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('tournament')}
          aria-current={activeTab === 'tournament' ? 'page' : undefined}
          className={`min-h-[48px] py-gutter-md flex items-center justify-center border-t-2 transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
            activeTab === 'tournament'
              ? 'border-light-primary text-light-primary'
              : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <span className="font-label text-label-lg">메뉴 월드컵</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('meals')}
          aria-current={activeTab === 'meals' ? 'page' : undefined}
          className={`min-h-[48px] py-gutter-md flex items-center justify-center border-t-2 transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
            activeTab === 'meals'
              ? 'border-light-primary text-light-primary'
              : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <span className="font-label text-label-lg">내 식사</span>
        </button>
      </div>
    </nav>
  );
};
