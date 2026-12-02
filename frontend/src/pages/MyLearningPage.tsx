import { Link } from 'react-router-dom';
import { useLearning } from '../context/LearningContext';
import { COURSES } from '../data/mockData';

export function MyLearningPage() {
  const {
    enrolledCourseIds,
    completedLessonsByCourse,
    completeNextLesson,
    toggleEnrollment,
    weeklyGoalCompleted,
    weeklyGoalTarget,
    studyStreakDays,
  } = useLearning();

  const enrolledCourses = COURSES.filter((c) => enrolledCourseIds.includes(c.id));
  const weeklyPercent = Math.min(100, Math.round((weeklyGoalCompleted / weeklyGoalTarget) * 100));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-8 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-lavender px-3 py-1 font-label text-label-sm text-light-on-primary-container">
            Student Dashboard
          </span>
          <h1 className="mt-3 font-headline text-headline-lg-mobile text-dark-text lg:text-headline-lg">
            Welcome back, Aarav Kapoor
          </h1>
          <p className="mt-1 font-body text-body-md text-muted-text">
            Pick up right where you left off and keep your calm daily momentum going.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-pure-white px-4 py-3 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-mint-green text-light-on-tertiary-container">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                task_alt
              </span>
            </span>
            <div className="min-w-[140px]">
              <p className="font-label text-label-sm text-muted-text">Weekly Goal</p>
              <p className="font-title text-title-md text-dark-text tabular-nums">
                {weeklyGoalCompleted} of {weeklyGoalTarget} Lessons
              </p>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-mint-green">
                <div
                  className="h-full rounded-full bg-success transition-all duration-surface-enter"
                  style={{ width: `${weeklyPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-pure-white px-4 py-3 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-blue text-light-on-secondary-container">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                bolt
              </span>
            </span>
            <div>
              <p className="font-label text-label-sm text-muted-text">Study Streak</p>
              <p className="font-title text-title-md text-dark-text tabular-nums">
                {studyStreakDays} Days Active
              </p>
            </div>
          </div>
        </div>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="mt-10 rounded-xl border border-border-subtle bg-light-surface-container-low p-10 text-center">
          <span
            className="material-symbols-outlined text-display-lg text-light-primary"
            aria-hidden="true"
          >
            school
          </span>
          <h2 className="mt-3 font-headline text-headline-md text-dark-text">
            No enrolled courses yet
          </h2>
          <p className="mx-auto mt-2 max-w-md font-body text-body-md text-muted-text">
            Choose any course from the catalog to start tracking your lessons, weekly goals, and
            study progress.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-light-secondary"
          >
            <span>Explore Courses</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {enrolledCourses.map((course) => {
            const completed = completedLessonsByCourse[course.id] ?? 1;
            const percent = Math.min(100, Math.round((completed / course.lessonsCount) * 100));

            return (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-lg border border-border-subtle bg-pure-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex rounded-full bg-soft-lavender px-3 py-1 font-label text-label-sm text-light-on-primary-container">
                        {course.category}
                      </span>
                      <h2 className="mt-2 font-title text-title-lg text-dark-text">
                        {course.title}
                      </h2>
                      <p className="font-body text-body-sm text-muted-text">{course.instructor}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleEnrollment(course.id)}
                      className="font-label text-label-sm text-muted-text hover:text-light-error"
                    >
                      Unenroll
                    </button>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between font-label text-label-sm text-muted-text tabular-nums">
                      <span>
                        {completed} / {course.lessonsCount} lessons completed
                      </span>
                      <span className="font-mono text-mono-sm text-dark-text">{percent}%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-soft-lavender">
                      <div
                        className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <Link
                    to="/practice"
                    className="font-label text-label-md text-light-primary hover:underline"
                  >
                    Practice Quiz
                  </Link>
                  <button
                    type="button"
                    disabled={completed >= course.lessonsCount}
                    onClick={() => completeNextLesson(course.id, course.lessonsCount)}
                    className="rounded-md bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors hover:bg-light-secondary disabled:cursor-not-allowed disabled:bg-mint-green disabled:text-light-on-tertiary-container"
                  >
                    {completed >= course.lessonsCount ? 'Course Completed' : 'Complete Next Lesson'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
