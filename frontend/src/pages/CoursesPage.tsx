import { useState } from 'react';
import { CourseCatalogSection } from '../components/CourseCatalogSection';
import { useLearning } from '../context/LearningContext';
import type { Course } from '../types/eduspark';

export function CoursesPage() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const { isEnrolled, toggleEnrollment } = useLearning();

  return (
    <div>
      <section className="border-b border-border-subtle bg-gradient-to-br from-soft-lavender via-light-surface-container-low to-pure-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-pure-white px-3 py-1 font-label text-label-sm text-light-primary">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              menu_book
            </span>
            Course Catalog
          </span>
          <h1 className="mt-4 font-display text-display-lg-mobile text-dark-text lg:text-display-lg">
            Explore Courses
          </h1>
          <p className="mt-3 max-w-prose font-body text-body-lg text-muted-text">
            Browse guided tracks across Technology, Data &amp; AI, Marketing, Communication, and
            Design. Click any course title to preview its syllabus.
          </p>
        </div>
      </section>

      <CourseCatalogSection
        id="catalog"
        title="All Learning Pathways"
        subtitle="Filter by subject or difficulty level to find your next calm, focused study track."
        showLevelFilter
        onSelectCourse={setSelectedCourse}
      />

      {selectedCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-text/40 p-4"
        >
          <div className="w-full max-w-lg rounded-xl border border-border-subtle bg-pure-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-soft-lavender px-3 py-1 font-label text-label-sm text-light-on-primary-container">
                  {selectedCourse.category} · {selectedCourse.level}
                </span>
                <h2
                  id="course-modal-title"
                  className="mt-2 font-headline text-headline-md text-dark-text"
                >
                  {selectedCourse.title}
                </h2>
                <p className="font-body text-body-sm text-muted-text">
                  Led by {selectedCourse.instructor} · {selectedCourse.duration} ·{' '}
                  {selectedCourse.lessonsCount} Lessons
                </p>
              </div>
              <button
                type="button"
                aria-label="Close course preview"
                onClick={() => setSelectedCourse(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-dark-text hover:bg-soft-lavender"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="mt-4 font-body text-body-md text-muted-text">
              {selectedCourse.description}
            </p>

            <div className="mt-5 rounded-lg border border-border-subtle bg-light-surface-container-low p-4">
              <h3 className="font-title text-title-md text-dark-text">Syllabus Highlights</h3>
              <ul className="mt-2.5 flex flex-col gap-2">
                {selectedCourse.syllabus.map((moduleTitle, index) => (
                  <li
                    key={moduleTitle}
                    className="flex items-center gap-2.5 font-body text-body-sm text-dark-text"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft-lavender font-mono text-mono-sm text-light-primary">
                      {index + 1}
                    </span>
                    <span>{moduleTitle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-md border border-border-subtle px-4 py-2.5 font-label text-label-lg text-dark-text hover:bg-light-surface-container-low"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => toggleEnrollment(selectedCourse.id)}
                className={`rounded-md px-5 py-2.5 font-label text-label-lg ${
                  isEnrolled(selectedCourse.id)
                    ? 'bg-mint-green text-light-on-tertiary-container'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-secondary'
                }`}
              >
                {isEnrolled(selectedCourse.id) ? 'Enrolled' : 'Enroll Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
