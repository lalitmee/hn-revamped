import { describe, expect, it } from 'vitest';
import manifest from '@/app/manifest';

describe('PWA manifest', () => {
  it('configures standalone display with explicit root id and scope', () => {
    const result = manifest();

    expect(result.id).toBe('/');
    expect(result.start_url).toBe('/');
    expect(result.scope).toBe('/');
    expect(result.display).toBe('standalone');
  });
});
