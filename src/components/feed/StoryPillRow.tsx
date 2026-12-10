'use client';

import type React from 'react';
import type { HNStory } from '@/types/hn';

export function formatRelativeTime(unixSeconds: number): string {
  const diffSec = Math.max(1, Math.floor(Date.now() / 1000) - unixSeconds);
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `${diffDays}d ago`;

  const years = Math.floor(diffDays / 365);
  const remAfterYears = diffDays % 365;
  let months = Math.floor(remAfterYears / 30);
  let resolvedYears = years;
  const days = remAfterYears % 30;

  if (months >= 12) {
    resolvedYears += 1;
    months -= 12;
  }

  const parts: string[] = [];
  if (resolvedYears > 0) parts.push(`${resolvedYears}y`);
  if (months > 0) parts.push(`${months}m`);
  if (days > 0) parts.push(`${days}d`);

  return `${parts.join(' ')} ago`;
}

export function formatRelativeTimeConcise(unixSeconds: number): string {
  const diffSec = Math.max(1, Math.floor(Date.now() / 1000) - unixSeconds);
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `${diffDays}d ago`;

  const years = Math.floor(diffDays / 365);
  const remAfterYears = diffDays % 365;
  let months = Math.floor(remAfterYears / 30);
  let resolvedYears = years;

  if (months >= 12) {
    resolvedYears += 1;
    months -= 12;
  }

  if (resolvedYears > 0) return `${resolvedYears}y ago`;
  return `${Math.max(1, months)}mo ago`;
}

interface StoryPillRowProps {
  story: HNStory;
  index: number;
  isSelected: boolean;
  hasFloatingIndicator?: boolean;
  compact?: boolean;
  isRead: boolean;
  newCommentsDelta: number;
  isBookmarked: boolean;
  onSelect: (story: HNStory) => void;
  onToggleBookmark: (story: HNStory, e: React.MouseEvent) => void;
}

export const StoryPillRow: React.FC<StoryPillRowProps> = ({
  story,
  index,
  isSelected,
  hasFloatingIndicator = false,
  compact = false,
  isRead,
  newCommentsDelta,
  isBookmarked,
  onSelect,
  onToggleBookmark,
}) => {
  const isHot = story.points >= 250;
  const showInlineSelection = isSelected && !hasFloatingIndicator;
  const renderNewCommentsBadge = (compact = false) => {
    if (newCommentsDelta <= 0) return null;
    const accessibleLabel = `${newCommentsDelta} new comments since your last visit`;
    return (
      <span
        role="note"
        aria-label={accessibleLabel}
        title={accessibleLabel}
        className={`shrink-0 px-1.5 py-0.5 rounded-full font-semibold leading-none bg-emerald-500/15 text-emerald-400 ${compact ? 'text-[10px]' : 'text-[11px]'}`}
      >
        +{newCommentsDelta}
        {compact ? '' : ' new'}
      </span>
    );
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: card contains nested interactive bookmark button so cannot be a native <button>
    <article
      // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: interactive story card with keyboard support and nested controls
      role="button"
      tabIndex={0}
      onClick={() => onSelect(story)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(story);
        }
      }}
      style={{
        backgroundColor: showInlineSelection
          ? 'var(--bg-surface-active)'
          : 'var(--bg-surface-1)',
        borderColor: showInlineSelection
          ? 'color-mix(in srgb, var(--accent) 55%, var(--border-subtle))'
          : 'var(--border-subtle)',
        opacity: isRead && !isSelected ? 0.68 : 1,
        transition:
          'background-color 240ms cubic-bezier(0.22, 1, 0.36, 1), border-color 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`group relative z-10 overflow-hidden flex items-center border cursor-pointer hover:brightness-105 active:scale-[0.995] focus:outline-none ${
        compact
          ? 'gap-3 rounded-xl px-2 py-1.5 sm:px-3 sm:py-2'
          : 'gap-4 rounded-2xl p-3.5 sm:p-4'
      }`}
    >
      {/* Fallback Left Selection Indicator Bar (when floating indicator is not yet measured) */}
      <span
        aria-hidden="true"
        style={{
          backgroundColor: 'var(--accent)',
          transform: showInlineSelection ? 'scaleY(1)' : 'scaleY(0)',
          opacity: showInlineSelection ? 1 : 0,
          transition:
            'transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 200ms ease',
        }}
        className={`absolute left-0 w-1 rounded-r-full ${compact ? 'top-2 bottom-2' : 'top-3 bottom-3'}`}
      />
      <div
        className={`sm:hidden w-full min-w-0 flex flex-col ${compact ? 'gap-1' : 'gap-2.5'}`}
      >
        <div className="flex items-start gap-1.5 min-w-0">
          <h3
            style={{
              color: 'var(--text-primary)',
              fontSize: compact
                ? 'calc(var(--reader-font-size) + 1px)'
                : 'calc(var(--reader-font-size) + 3px)',
            }}
            className={`min-w-0 flex-1 font-semibold leading-snug break-words ${compact ? 'text-[15px] line-clamp-2' : 'text-[17px]'}`}
          >
            {story.cleanTitle}
            {story.badges.map((badge) => (
              <span
                key={badge.type}
                title={badge.label}
                className="material-symbols-rounded ml-1.5 align-middle text-[13px]"
              >
                {badge.icon}
              </span>
            ))}
          </h3>
          <button
            type="button"
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
            onClick={(e) => onToggleBookmark(story, e)}
            className="w-6 h-6 shrink-0 inline-flex items-center justify-center rounded-md hover:bg-[var(--bg-surface-2)]"
          >
            <span
              className={`material-symbols-rounded text-[19px] leading-none ${isBookmarked ? 'filled' : ''}`}
              style={{
                color: isBookmarked ? 'var(--accent)' : 'var(--text-muted)',
              }}
            >
              bookmark
            </span>
          </button>
        </div>
        <div className="flex items-center gap-1.5 min-w-0">
          <div
            className={`flex flex-1 min-w-0 flex-nowrap items-center overflow-hidden leading-tight ${compact ? 'gap-x-1.5 text-[11px]' : 'gap-x-2 text-xs'}`}
            style={{ color: 'var(--text-muted)' }}
          >
            <span className="font-mono shrink-0">#{index}</span>
            <span
              className="font-bold shrink-0"
              style={{
                color:
                  isRead && !isSelected ? 'var(--text-muted)' : 'var(--accent)',
              }}
            >
              ▲ {story.points}
            </span>
            {story.domain && (
              <span
                title={story.domain}
                className="inline-flex items-center gap-0.5 shrink min-w-[40px] max-w-[110px]"
                style={{
                  color: 'var(--link-unvisited)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded text-[13px] shrink-0"
                >
                  language
                </span>
                <span className="truncate">{story.domain}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-0.5 shrink min-w-[36px] max-w-[80px]">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[13px] shrink-0"
              >
                person
              </span>
              <span className="truncate">{story.user}</span>
            </span>
            <span className="inline-flex items-center gap-0.5 shrink-0">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[13px]"
              >
                schedule
              </span>
              {formatRelativeTimeConcise(story.time)}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <span
              role="note"
              className={`h-7 px-1.5 rounded-lg inline-flex items-center gap-1 font-medium ${
                compact ? 'text-[11.5px]' : 'text-[12.5px]'
              }`}
              aria-label={`${story.commentsCount} comments`}
            >
              <span
                className={`material-symbols-rounded ${
                  compact ? 'text-[14px]' : 'text-[15px]'
                }`}
              >
                forum
              </span>
              {story.commentsCount}
            </span>
            {renderNewCommentsBadge(true)}
          </div>
        </div>
      </div>
      <div className="hidden sm:contents">
        {/* Left Zone: Score & Heat Pill */}
        <div
          style={{
            backgroundColor:
              isHot && (!isRead || isSelected)
                ? 'color-mix(in srgb, var(--accent) 18%, transparent)'
                : 'var(--bg-surface-2)',
            color:
              isRead && !isSelected ? 'var(--text-muted)' : 'var(--accent)',
          }}
          className={`flex items-center justify-center font-bold shrink-0 ${
            compact
              ? 'flex-row min-w-[48px] h-8 px-2.5 rounded-lg'
              : 'flex-col min-w-[52px] h-[54px] rounded-xl'
          }`}
        >
          <span
            className={`material-symbols-rounded ${
              compact ? 'text-[16px] -ml-1 -mr-0.5' : 'text-[18px]'
            }`}
          >
            {isRead && !isSelected ? 'check' : 'keyboard_arrow_up'}
          </span>
          <span className="text-[13px] leading-tight tabular-nums">
            {story.points}
          </span>
        </div>

        {compact ? (
          <>
            {/* Compact Center Zone: Title + single metadata line */}
            <div className="flex-1 min-w-0">
              <h3
                style={{
                  color: 'var(--text-primary)',
                  fontSize: 'calc(var(--reader-font-size) + 0.5px)',
                }}
                className="text-[14.5px] font-semibold leading-snug tracking-tight line-clamp-2"
              >
                {story.cleanTitle}
                {story.badges.map((badge) => (
                  <span
                    key={badge.type}
                    title={badge.label}
                    style={{ color: 'var(--link-unvisited)' }}
                    className="material-symbols-rounded ml-1.5 align-middle text-[14px] shrink-0"
                  >
                    {badge.icon}
                  </span>
                ))}
              </h3>
              <div
                style={{ color: 'var(--text-muted)' }}
                className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[12px] min-w-0"
              >
                <span className="font-mono shrink-0">#{index}</span>
                {story.domain && (
                  <span
                    style={{ color: 'var(--link-unvisited)' }}
                    title={story.domain}
                    className="inline-flex items-center gap-1 min-w-0 max-w-[160px]"
                  >
                    <span
                      aria-hidden="true"
                      className="material-symbols-rounded text-[14px] shrink-0"
                    >
                      language
                    </span>
                    <span className="truncate">{story.domain}</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1 min-w-0 max-w-[120px]">
                  <span
                    aria-hidden="true"
                    className="material-symbols-rounded text-[14px] shrink-0"
                  >
                    person
                  </span>
                  <span className="truncate">{story.user}</span>
                </span>
                <span className="inline-flex items-center gap-1 shrink-0">
                  <span
                    aria-hidden="true"
                    className="material-symbols-rounded text-[14px]"
                  >
                    schedule
                  </span>
                  {formatRelativeTime(story.time)}
                </span>
              </div>
            </div>

            {/* Compact Right Zone */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
                onClick={(e) => onToggleBookmark(story, e)}
                style={{
                  color: isBookmarked ? 'var(--accent)' : 'var(--text-muted)',
                  backgroundColor: isBookmarked
                    ? 'color-mix(in srgb, var(--accent) 14%, transparent)'
                    : undefined,
                }}
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center leading-none shrink-0 hover:bg-white/10 active:scale-95 transition-all focus:outline-none"
              >
                <span
                  className={`material-symbols-rounded text-[18px] leading-none ${
                    isBookmarked ? 'filled' : ''
                  }`}
                >
                  bookmark
                </span>
              </button>
              <div
                role="note"
                style={{
                  backgroundColor: 'var(--bg-surface-2)',
                  color: 'var(--text-primary)',
                }}
                className="h-8 px-2.5 rounded-lg inline-flex items-center justify-center gap-1 text-[12.5px] font-semibold leading-none"
                aria-label={`${story.commentsCount} comments`}
              >
                <span
                  style={{ color: 'var(--text-muted)' }}
                  className="material-symbols-rounded text-[15px] leading-none"
                >
                  forum
                </span>
                <span>{story.commentsCount}</span>
              </div>
              {renderNewCommentsBadge()}
            </div>
          </>
        ) : (
          <>
            {/* Center Zone: Badges, Clean Title & Thoughtful Metadata */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center flex-wrap gap-2 mb-1">
                <span
                  style={{ color: 'var(--text-muted)' }}
                  className="text-[11px] font-mono font-semibold"
                >
                  #{index}
                </span>

                {story.badges.map((badge) => (
                  <span
                    key={badge.type}
                    style={{
                      backgroundColor:
                        'color-mix(in srgb, var(--link-unvisited) 15%, transparent)',
                      color: 'var(--link-unvisited)',
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold tracking-wide uppercase"
                  >
                    <span className="material-symbols-rounded text-[13px]">
                      {badge.icon}
                    </span>
                    {badge.label}
                  </span>
                ))}
              </div>

              <h3
                style={{
                  color: 'var(--text-primary)',
                  fontSize: 'calc(var(--reader-font-size) + 3px)',
                }}
                className="text-[17px] font-semibold leading-snug tracking-tight"
              >
                {story.cleanTitle}
              </h3>

              <div
                style={{ color: 'var(--text-muted)' }}
                className="flex items-center flex-wrap gap-3 mt-2 text-[12.5px]"
              >
                {story.domain && (
                  <span
                    style={{ color: 'var(--link-unvisited)' }}
                    title={story.domain}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium"
                  >
                    <span
                      style={{ color: 'var(--link-unvisited)' }}
                      className="material-symbols-rounded text-[14px]"
                    >
                      language
                    </span>
                    {story.domain}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-rounded text-[14px]">
                    person
                  </span>
                  <strong
                    style={{ color: 'var(--text-secondary)' }}
                    className="font-medium"
                  >
                    {story.user}
                  </strong>
                </span>

                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-rounded text-[14px]">
                    schedule
                  </span>
                  {formatRelativeTime(story.time)}
                </span>
              </div>
            </div>

            {/* Right Zone: Bookmark & Comment Count Pill */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
                onClick={(e) => onToggleBookmark(story, e)}
                style={{
                  color: isBookmarked ? 'var(--accent)' : 'var(--text-muted)',
                  backgroundColor: isBookmarked
                    ? 'color-mix(in srgb, var(--accent) 14%, transparent)'
                    : undefined,
                }}
                className="w-9 h-9 rounded-xl inline-flex items-center justify-center leading-none shrink-0 hover:bg-white/10 active:scale-95 transition-all focus:outline-none"
              >
                <span
                  className={`material-symbols-rounded text-[19px] leading-none ${
                    isBookmarked ? 'filled' : ''
                  }`}
                >
                  bookmark
                </span>
              </button>

              <div
                role="note"
                style={{
                  backgroundColor: 'var(--bg-surface-2)',
                  color: 'var(--text-primary)',
                }}
                className="h-9 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold leading-none"
                aria-label={`${story.commentsCount} comments`}
              >
                <span
                  style={{ color: 'var(--text-muted)' }}
                  className="material-symbols-rounded text-[17px] leading-none"
                >
                  forum
                </span>
                <span>{story.commentsCount}</span>
              </div>
              {renderNewCommentsBadge()}
            </div>
          </>
        )}
      </div>
    </article>
  );
};
