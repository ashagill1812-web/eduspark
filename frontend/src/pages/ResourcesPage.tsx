import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';
import { COURSE_CATEGORIES, FEATURE_PILLARS, STUDY_RESOURCES } from '../data/mockData';
import type { CourseBadgeTone, CourseCategory, StudyResource } from '../types/eduspark';

const BADGE_CLASSES: Record<CourseBadgeTone, string> = {
  sky: 'bg-sky-blue text-light-on-secondary-container',
  lavender: 'bg-soft-lavender text-light-on-primary-container',
  mint: 'bg-mint-green text-light-on-tertiary-container',
  peach: 'bg-soft-peach text-warning',
};

export function ResourcesPage() {
  const [resources, setResources] = useState<StudyResource[]>(STUDY_RESOURCES);
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('All');
  const [query, setQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    void api
      .getResources()
      .then((res) => {
        if (cancelled) return;
        setResources(res.resources);
        setSavedIds(res.resources.filter((item) => item.bookmarked).map((item) => item.id));
      })
      .catch(() => {
        // Fallback to static resources when offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((res) => {
      const matchesCat = selectedCategory === 'All' || res.category === selectedCategory;
      const matchesQuery =
        !q || `${res.title} ${res.summary} ${res.format}`.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [resources, selectedCategory, query]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    void api
      .toggleResourceBookmark(id)
      .then((res) => {
        setSavedIds((prev) =>
          res.bookmarked
            ? Array.from(new Set([...prev, res.resourceId]))
            : prev.filter((item) => item !== res.resourceId)
        );
      })
      .catch(() => {
        // Keep optimistic state if offline
      });
  };

  return (
    <div>
      <section className="border-b border-border-subtle bg-gradient-to-br from-soft-lavender via-light-surface-container-low to-pure-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-pure-white px-3 py-1 font-label text-label-sm text-light-primary">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              library_books
            </span>
            Study Resources
          </span>
          <h1 className="mt-4 font-display text-display-lg-mobile text-dark-text lg:text-display-lg">
            Calm, Organized Study Guides
          </h1>
          <p className="mt-3 max-w-prose font-body text-body-lg text-muted-text">
            Quick-reference cheat sheets, concept summaries, and video notes designed for focused
            20-minute review sessions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {COURSE_CATEGORIES.map((category) => {
              const active = selectedCategory === category.value;
              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setSelectedCategory(category.value)}
                  className={
                    active
                      ? 'rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary'
                      : 'rounded-full border border-border-subtle bg-pure-white px-4 py-2 font-label text-label-md text-dark-text hover:bg-soft-lavender hover:text-light-primary'
                  }
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="flex w-full max-w-sm items-center gap-2 rounded-full border border-border-subtle bg-pure-white px-4 py-2 shadow-sm focus-within:border-light-primary focus-within:ring-2 focus-within:ring-soft-lavender">
            <span className="material-symbols-outlined text-title-lg text-muted-text" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter study guides..."
              aria-label="Filter study guides"
              className="w-full border-0 bg-transparent p-0 font-body text-body-md text-dark-text placeholder:text-muted-text focus:ring-0"
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource) => {
            const saved = savedIds.includes(resource.id);
            return (
              <article
                key={resource.id}
                className="flex h-full flex-col justify-between rounded-lg border border-border-subtle bg-pure-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 font-label text-label-sm ${
                        BADGE_CLASSES[resource.badgeTone]
                      }`}
                    >
                      {resource.category}
                    </span>
                    <span className="font-mono text-mono-sm text-muted-text tabular-nums">
                      {resource.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-title text-title-lg text-dark-text">{resource.title}</h2>
                  <p className="mt-2 font-body text-body-md text-muted-text">{resource.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="font-label text-label-sm text-muted-text">{resource.format}</span>
                  <button
                    type="button"
                    onClick={() => toggleSaved(resource.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-label text-label-md transition-colors ${
                      saved
                        ? 'bg-mint-green text-light-on-tertiary-container'
                        : 'bg-soft-lavender text-light-primary hover:bg-light-primary hover:text-light-on-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      {saved ? 'bookmark_added' : 'bookmark_add'}
                    </span>
                    <span>{saved ? 'Saved' : 'Save Guide'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border-subtle bg-light-surface-container-low">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-center font-headline text-headline-md text-dark-text">
            Built Around Calm, Effective Study Habits
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_PILLARS.map((feature) => (
              <article
                key={feature.id}
                className={`flex flex-col gap-3 rounded-lg border border-border-subtle p-5 ${feature.cardBgClass}`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-md bg-pure-white shadow-sm ${feature.iconTextClass}`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {feature.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-dark-text">{feature.title}</h3>
                <p className="font-body text-body-sm text-muted-text">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
