import { compareYearMonthDesc } from './dates';

/** The fields of a project that decide its position in the list. */
export interface ProjectOrder {
  date?: string | undefined;
  since?: number | undefined;
  featured: boolean;
}

/**
 * Sort order of the projects page: ongoing (undated) projects first, featured ones before the rest
 * and then the most recently started; finished projects follow, newest first.
 */
export function compareProjects(a: ProjectOrder, b: ProjectOrder): number {
  if (a.date === undefined && b.date === undefined) {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return (b.since ?? 0) - (a.since ?? 0);
  }
  if (a.date === undefined) return -1;
  if (b.date === undefined) return 1;
  return compareYearMonthDesc(a.date, b.date);
}
