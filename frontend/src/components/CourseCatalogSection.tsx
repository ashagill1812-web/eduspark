import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { api } from '../api/client';
import { COURSE_CATEGORIES, COURSES } from '../data/mockData';
import type { Course, CourseCategory } from '../types/eduspark';
import { CourseCard } from './CourseCard';

interface CourseCatalogSectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  showLevelFilter?: boolean;
  onSelectCourse?: (course: Course) => void;
}

const LEVELS: Array<'All' | Course['level']> = ['All', 'Beginner', 'Intermediate', 'All Levels'];

export function CourseCatalogSection({
  id = 'courses',
  title = 'Featured Courses',
  subtitle = 'Structured, beginner-friendly pathways crafted by educators and industry mentors.',
  showLevelFilter = false,
  onSelectCourse,
}: CourseCatalogSectionProps) {
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('All');
  const [activeLevel, setActiveLevel] = useState<'All' | Course['level']>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    void api
      .getCourses()
      .then((res) => {
        if (!cancelled && res.courses.length > 0) {
          setCourses(res.courses);
        }
      })
      .catch(() => {
        // Fallback to local static catalog if API is offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCat = activeCategory === 'All' || course.category === activeCategory;
      const matchesLevel = !showLevelFilter || activeLevel === 'All' || course.level === activeLevel;
      const searchable = `${course.title} ${course.instructor} ${course.category} ${course.level}`.toLowerCase();
      const matchesQuery = !query || searchable.includes(query);
      return matchesCat && matchesLevel && matchesQuery;
    });
  }, [courses, activeCategory, activeLevel, searchQuery, showLevelFilter]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-y border-border-subtle bg-light-surface-container-low"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <h2
              id={`${id}-heading`}
              className="font-headline text-headline-lg-mobile text-balance text-dark-text lg:text-headline-lg"
            >
              {title}
            </h2>
            <p className="max-w-prose font-body text-body-md text-pretty text-muted-text">
              {subtitle}
            </p>
          </div>

          {/* COMPONENT: searchbar-standard */}
          <form
            id="course-search-form"
            onSubmit={handleSubmit}
            data-component-id="searchbar-standard"
            data-component-type="searchbar"
            data-component-variant="standard"
            role="search"
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-border-subtle bg-pure-white px-4 py-2 shadow-sm focus-within:border-light-primary focus-within:ring-2 focus-within:ring-soft-lavender"
          >
            <span className="material-symbols-outlined text-title-lg text-muted-text" aria-hidden="true">
              search
            </span>
            <input
              id="course-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search courses"
              placeholder="Search courses, skills, or instructors..."
              className="w-full border-0 bg-transparent p-0 font-body text-body-md text-dark-text placeholder:text-muted-text focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-light-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary hover:text-light-on-primary"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </form>
        </div>

        {/* Category Filters */}
        <div
          id="category-filters"
          role="group"
          aria-label="Course categories"
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {COURSE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.value;
            return (
              <button
                key={category.value}
                data-component-id={isSelected ? 'chip-filter-active' : 'chip-action'}
                data-component-type="chip"
                data-component-variant="filter"
                aria-pressed={isSelected}
                type="button"
                onClick={() => setActiveCategory(category.value)}
                className={
                  isSelected
                    ? 'inline-flex items-center rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors duration-state-change ease-state-change'
                    : 'inline-flex items-center rounded-full border border-border-subtle bg-pure-white px-4 py-2 font-label text-label-md text-dark-text transition-colors duration-state-change ease-state-change hover:bg-soft-lavender hover:text-light-primary'
                }
              >
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {showLevelFilter && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-label text-label-sm text-muted-text">Difficulty:</span>
            {LEVELS.map((level) => {
              const selected = activeLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setActiveLevel(level)}
                  className={
                    selected
                      ? 'rounded-full bg-soft-lavender px-3 py-1 font-label text-label-sm text-light-on-primary-container'
                      : 'rounded-full border border-border-subtle bg-pure-white px-3 py-1 font-label text-label-sm text-muted-text hover:text-light-primary'
                  }
                >
                  {level}
                </button>
              );
            })}
          </div>
        )}

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div
            id="courses-grid"
            className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
            ))}
          </div>
        ) : (
          <div
            id="courses-empty-state"
            className="mt-8 rounded-lg border border-border-subtle bg-pure-white p-8 text-center"
          >
            <p className="font-body text-body-md text-muted-text">
              No courses match your search. Try another keyword or select All Courses.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveLevel('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-md bg-soft-lavender px-4 py-2 font-label text-label-md text-light-primary hover:bg-light-primary hover:text-light-on-primary"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
