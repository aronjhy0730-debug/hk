import React from 'react';

export const BrandMark: React.FC = () => {
  return (
    <span className="inline-flex items-center gap-gutter-sm whitespace-nowrap shrink-0">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="text-light-primary shrink-0"
      >
        <path
          d="M4 13C4 17.4183 7.58172 21 12 21C16.4183 21 20 17.4183 20 13H4Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 9.5C8.5 8 9.5 7 9.5 5.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M12 9.5C12 8 13 7 13 5.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M15.5 9.5C15.5 8 16.5 7 16.5 5.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="inline-flex items-baseline gap-gutter-xs">
        <span className="font-title text-title-md tracking-tight text-light-on-surface">
          한끼
        </span>
        <span className="font-mono text-label-md tracking-widest text-light-primary">
          HANKKI
        </span>
      </span>
    </span>
  );
};
