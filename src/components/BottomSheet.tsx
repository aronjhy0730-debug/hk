import React, { useEffect } from 'react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  titleId: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  titleId,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="animate-backdrop-in absolute inset-0 bg-light-scrim/45 backdrop-blur-[2px]"
      />
      <div className="animate-sheet-up sm:animate-modal-pop relative w-full max-w-md sm:max-w-lg mx-auto bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl border-t sm:border border-light-outline-variant p-page-margin flex flex-col gap-gutter-lg max-h-[85vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
          <h3 id={titleId} className="font-title text-title-md text-light-on-surface">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="w-11 h-11 -mr-2 inline-flex items-center justify-center rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
