'use client';

import type React from 'react';
import { useEffect } from 'react';

interface GlassModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  icon?: string;
  maxWidthClass?: string;
  heightClass?: string;
  bodyScrollable?: boolean;
  topAligned?: boolean;
  mobileFullscreen?: boolean;
  children: React.ReactNode;
}

export const GlassModal: React.FC<GlassModalProps> = ({
  isOpen,
  onClose,
  title,
  icon,
  maxWidthClass = 'max-w-2xl',
  heightClass = 'max-h-[88vh]',
  bodyScrollable = true,
  topAligned = false,
  mobileFullscreen = false,
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: backdrop click dismisses modal; Escape key is handled on window
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape key dismissal is bound globally on window
    <div
      onClick={onClose}
      className={`animate-glass-backdrop fixed inset-0 z-50 flex justify-center ${
        topAligned ? 'items-start pt-16 sm:pt-20' : 'items-center'
      } ${mobileFullscreen ? 'max-sm:!p-0 max-sm:!pt-0' : ''} bg-black/30 backdrop-blur-md p-4`}
    >
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: stopPropagation only prevents backdrop click-through */}
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{ color: 'var(--text-primary)' }}
        className={`liquid-glass-modal animate-glass-modal w-full ${maxWidthClass} ${heightClass} ${mobileFullscreen ? 'max-sm:!h-dvh max-sm:!max-h-dvh max-sm:!rounded-none' : ''} flex flex-col rounded-3xl overflow-hidden`}
      >
        {title && (
          <div
            style={{
              borderColor:
                'color-mix(in srgb, var(--text-primary) 10%, transparent)',
            }}
            className="flex items-center justify-between px-6 py-4 border-b shrink-0"
          >
            <div className="flex items-center gap-2.5">
              {icon && (
                <span
                  style={{ color: 'var(--accent)' }}
                  className="material-symbols-rounded text-[22px]"
                >
                  {icon}
                </span>
              )}
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                {title}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="liquid-glass w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-rounded text-[18px]">
                close
              </span>
            </button>
          </div>
        )}
        <div
          className={
            bodyScrollable
              ? 'custom-scrollbar overflow-y-auto flex-1 min-h-0'
              : 'flex-1 min-h-0 flex flex-col overflow-hidden'
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
};
