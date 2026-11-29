import { describe, expect, it } from 'vitest';
import { compareProjects, type ProjectOrder } from '@/lib/project-order';

const sort = (projects: (ProjectOrder & { id: string })[]) =>
  [...projects].sort(compareProjects).map((p) => p.id);

describe('compareProjects', () => {
  it('lists ongoing projects first, featured before the rest, then finished ones newest first', () => {
    expect(
      sort([
        { id: 'old', date: '2021-11', featured: false },
        { id: 'side', since: 2026, featured: false },
        { id: 'new', date: '2025-06', featured: false },
        { id: 'main', featured: true },
      ]),
    ).toEqual(['main', 'side', 'new', 'old']);
  });

  it('orders ongoing projects of the same kind by start year, most recent first', () => {
    expect(
      sort([
        { id: 'a', since: 2024, featured: false },
        { id: 'b', since: 2026, featured: false },
        { id: 'c', featured: false },
      ]),
    ).toEqual(['b', 'a', 'c']);
  });
});
