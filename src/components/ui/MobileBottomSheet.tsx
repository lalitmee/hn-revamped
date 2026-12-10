'use client';

import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface MobileBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  ariaLabel: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  children: React.ReactNode;
}

export const MobileBottomSheet: React.FC<MobileBottomSheetProps> = ({
  isOpen,
  onClose,
  title,
  ariaLabel,
  triggerRef,
  children,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [present, setPresent] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setPresent(true);
      return;
    }
    if (!present) return;
    const delay = window.matchMedia?.('(prefers-reduced-motion: reduce)')
      .matches
      ? 0
      : 240;
    const timer = window.setTimeout(() => setPresent(false), delay);
    return () => window.clearTimeout(timer);
  }, [isOpen, present]);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const sheet = sheetRef.current;
    (
      sheet?.querySelector<HTMLElement>('[aria-current="true"]') ??
      sheet?.querySelector<HTMLButtonElement>('button')
    )?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
      }
      if (event.key !== 'Tab' || !sheetRef.current) return;
      const buttons = [
        ...sheetRef.current.querySelectorAll<HTMLButtonElement>('button'),
      ];
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const media = window.matchMedia?.('(min-width: 1024px)');
    const onResize = () => {
      if (media?.matches) closeRef.current();
    };
    document.addEventListener('keydown', onKeyDown);
    media?.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      media?.removeEventListener('change', onResize);
      triggerRef.current?.focus();
    };
  }, [isOpen, triggerRef]);

  if (!present) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] flex items-end bg-black/50 ${isOpen ? 'mobile-sheet-backdrop-enter' : 'mobile-sheet-backdrop-exit pointer-events-none'}`}
      aria-hidden={isOpen ? undefined : true}
      onMouseDown={(event) => {
        if (isOpen && event.target === event.currentTarget) onClose();
      }}
      onClick={(event) => event.stopPropagation()}
    >
      {/* biome-ignore lint/a11y/useAriaPropsSupportedByRole: aria-modal is only applied conditionally when role="dialog" is active */}
      <div
        ref={sheetRef}
        onTouchStart={(event) => {
          touchStartRef.current = null;
          if (event.touches.length !== 1) return;
          if (
            contentRef.current?.contains(event.target as Node) &&
            contentRef.current.scrollTop !== 0
          )
            return;
          const target = event.target;
          if (
            target instanceof Element &&
            target.closest(
              'button, a, input, textarea, select, [role="button"]'
            )
          )
            return;
          const touch = event.touches[0];
          if (!touch) return;
          touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          const start = touchStartRef.current;
          touchStartRef.current = null;
          const touch = event.changedTouches[0];
          if (!start || !touch) return;
          if (
            contentRef.current?.contains(event.target as Node) &&
            contentRef.current.scrollTop !== 0
          )
            return;
          const deltaY = touch.clientY - start.y;
          const deltaX = touch.clientX - start.x;
          if (deltaY > 64 && deltaY > Math.abs(deltaX) * 1.25) onClose();
        }}
        onTouchCancel={() => {
          touchStartRef.current = null;
        }}
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? true : undefined}
        aria-label={isOpen ? ariaLabel : undefined}
        className={`liquid-glass-modal w-full rounded-t-3xl max-h-[85dvh] flex flex-col overflow-hidden ${isOpen ? 'mobile-sheet-enter' : 'mobile-sheet-exit'}`}
        style={{ color: 'var(--text-primary)' }}
      >
        <div className="shrink-0 px-4 pt-4">
          <div className="flex justify-center -mt-1 mb-2" aria-hidden="true">
            <span className="h-1 w-9 rounded-full bg-[var(--text-muted)] opacity-50" />
          </div>
          <div
            className="flex items-center justify-between px-2 pb-3 border-b"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <h2 className="font-bold text-base">{title}</h2>
            <button
              type="button"
              aria-label={`Close ${title.toLowerCase()}`}
              onClick={onClose}
              className="liquid-glass rounded-full w-10 h-10 inline-flex items-center justify-center"
            >
              <span aria-hidden="true" className="material-symbols-rounded">
                close
              </span>
            </button>
          </div>
        </div>
        <div
          ref={contentRef}
          className="custom-scrollbar min-h-0 overflow-y-auto overscroll-contain grid grid-cols-1 gap-1 px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))]"
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};
