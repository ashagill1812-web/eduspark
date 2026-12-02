import { useState } from 'react';
import { useLearning } from '../context/LearningContext';
import type { Course, CourseBadgeTone } from '../types/eduspark';

const BADGE_CLASSES: Record<CourseBadgeTone, string> = {
  sky: 'bg-sky-blue text-light-on-secondary-container',
  lavender: 'bg-soft-lavender text-light-on-primary-container',
  mint: 'bg-mint-green text-light-on-tertiary-container',
  peach: 'bg-soft-peach text-warning',
};

interface CourseCardProps {
  course: Course;
  onSelectCourse?: (course: Course) => void;
}

export function CourseCard({ course, onSelectCourse }: CourseCardProps) {
  const { isEnrolled, toggleEnrollment } = useLearning();
  const [imageError, setImageError] = useState(false);
  const enrolled = isEnrolled(course.id);

  return (
    <article
      data-component-id="card-action"
      data-component-type="card"
      data-component-variant="action"
      className="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-border-subtle bg-pure-white shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
    >
      <div>
        {imageError ? (
          <div className="flex h-44 w-full items-center justify-center bg-soft-lavender text-light-primary">
            <span className="material-symbols-outlined text-display-lg" aria-hidden="true">
              school
            </span>
          </div>
        ) : (
          <img
            src={course.imageUrl}
            alt={course.imageAlt}
            onError={() => setImageError(true)}
            className="h-44 w-full object-cover"
          />
        )}

        <div className="flex flex-col gap-3 p-5">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 font-label text-label-sm ${
                BADGE_CLASSES[course.badgeTone]
              }`}
            >
              {course.category}
            </span>
            <span className="inline-flex items-center gap-1 font-label text-label-sm text-dark-text tabular-nums">
              <span
                className="material-symbols-outlined icon-filled text-body-md text-warning"
                aria-hidden="true"
              >
                star
              </span>
              {course.rating.toFixed(1)}
            </span>
          </div>

          <header className="flex flex-col gap-1">
            {onSelectCourse ? (
              <button
                type="button"
                onClick={() => onSelectCourse(course)}
                className="text-left font-title text-title-lg text-dark-text transition-colors hover:text-light-primary"
              >
                {course.title}
              </button>
            ) : (
              <h3 className="font-title text-title-lg text-dark-text">{course.title}</h3>
            )}
            <p className="font-body text-body-sm text-muted-text">{course.instructor}</p>
          </header>

          <div className="flex items-center gap-3 font-label text-label-md text-muted-text tabular-nums">
            <span>{course.level}</span>
            <span aria-hidden="true">·</span>
            <span>{course.duration}</span>
          </div>
        </div>
      </div>

      <footer className="border-t border-border-subtle bg-light-surface-container-low px-5 py-3.5">
        <button
          type="button"
          data-enrolled={enrolled}
          onClick={() => toggleEnrollment(course.id)}
          className={`w-full rounded-md px-4 py-2.5 font-label text-label-lg transition-colors duration-state-change ease-state-change ${
            enrolled
              ? 'bg-mint-green text-light-on-tertiary-container hover:opacity-90'
              : 'bg-light-primary text-light-on-primary hover:bg-light-secondary'
          }`}
        >
          <span>{enrolled ? 'Enrolled' : 'Enroll Now'}</span>
        </button>
      </footer>
    </article>
  );
}
