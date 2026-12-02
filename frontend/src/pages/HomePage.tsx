import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CourseCatalogSection } from '../components/CourseCatalogSection';
import { useLearning } from '../context/LearningContext';
import {
  FEATURE_PILLARS,
  HERO_ILLUSTRATION_URL,
  LEARNING_STATS,
  TESTIMONIALS,
} from '../data/mockData';

export function HomePage() {
  const { weeklyGoalCompleted, weeklyGoalTarget, studyStreakDays } = useLearning();
  const [heroImageError, setHeroImageError] = useState(false);
  const [brokenAvatars, setBrokenAvatars] = useState<Record<string, boolean>>({});

  const weeklyPercent = Math.min(100, Math.round((weeklyGoalCompleted / weeklyGoalTarget) * 100));

  return (
    <div id="home">
      {/* Hero Section */}
      <section className="border-b border-border-subtle bg-gradient-to-br from-soft-lavender via-light-surface-container-low to-pure-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          {/* Left Copy & CTAs */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-subtle bg-pure-white px-3.5 py-1.5 shadow-sm">
              <span
                className="material-symbols-outlined text-body-md text-light-primary"
                aria-hidden="true"
              >
                school
              </span>
              <span className="font-label text-label-sm text-dark-text">
                Smart Learning &amp; Student Development
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile text-balance text-dark-text lg:text-display-lg">
              Your Learning Journey Starts Here.
            </h1>

            <p className="max-w-prose font-body text-body-lg text-pretty text-muted-text">
              Discover courses, explore new skills, practice smarter and achieve your academic goals
              with EduSpark.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              {/* COMPONENT: button-with-icon */}
              <a
                href="#courses"
                data-component-id="button-with-icon"
                data-component-type="button"
                data-component-variant="with-icon"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-light-primary px-6 py-3.5 font-label text-label-lg text-light-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_awesome
                </span>
                <span>Start Learning</span>
              </a>

              {/* COMPONENT: button-secondary */}
              <Link
                to="/courses"
                data-component-id="button-secondary"
                data-component-type="button"
                data-component-variant="secondary"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border-subtle bg-pure-white px-6 py-3.5 font-label text-label-lg text-light-primary transition-colors duration-state-change ease-state-change hover:bg-soft-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Explore Courses</span>
              </Link>
            </div>
          </div>

          {/* Right Educational Illustration + Floating Progress Cards */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-pure-white p-3 shadow-sm">
              {heroImageError ? (
                <div className="flex h-72 w-full flex-col items-center justify-center gap-3 rounded-lg bg-soft-lavender text-light-primary sm:h-96">
                  <span className="material-symbols-outlined text-display-lg" aria-hidden="true">
                    laptop_mac
                  </span>
                  <p className="font-title text-title-md text-dark-text">
                    Smart Learning Workspace
                  </p>
                </div>
              ) : (
                <img
                  src={HERO_ILLUSTRATION_URL}
                  alt="Student studying on a laptop surrounded by floating books, study icons, and progress cards"
                  onError={() => setHeroImageError(true)}
                  className="h-72 w-full rounded-lg object-cover sm:h-96"
                />
              )}
            </div>

            {/* Floating Progress Cards */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-0">
              <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-pure-white p-3.5 shadow-sm lg:absolute lg:-bottom-5 lg:left-6 lg:w-60">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-mint-green text-light-on-tertiary-container">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    task_alt
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-label text-label-sm text-muted-text">Weekly Goal</p>
                  <p className="font-title text-title-md text-dark-text tabular-nums">
                    {weeklyGoalCompleted} of {weeklyGoalTarget} Lessons
                  </p>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-mint-green">
                    <div
                      className="h-full rounded-full bg-success transition-all duration-surface-enter"
                      style={{ width: `${weeklyPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-pure-white p-3.5 shadow-sm lg:absolute lg:-top-5 lg:right-6 lg:w-56">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-sky-blue text-light-on-secondary-container">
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
        </div>
      </section>

      {/* Learning Statistics */}
      <section
        aria-labelledby="stats-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <h2 id="stats-heading" className="sr-only">
          EduSpark Learning Statistics
        </h2>
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_STATS.map((stat) => (
            <article
              key={stat.id}
              className="flex h-full items-center gap-4 rounded-lg border border-border-subtle bg-pure-white p-5 shadow-sm"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md ${stat.containerClass}`}
              >
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {stat.icon}
                </span>
              </div>
              <div>
                <p className="font-headline text-headline-md text-dark-text tabular-nums">
                  {stat.value}
                </p>
                <p className="font-body text-body-sm text-muted-text">{stat.label}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <CourseCatalogSection />

      {/* Why Choose EduSpark? */}
      <section
        id="resources"
        aria-labelledby="why-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <h2
            id="why-heading"
            className="font-headline text-headline-lg-mobile text-balance text-dark-text lg:text-headline-lg"
          >
            Why Choose EduSpark?
          </h2>
          <p className="max-w-prose font-body text-body-md text-pretty text-muted-text">
            Designed to keep your focus calm, your study routine organized, and your progress
            visible every week.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_PILLARS.map((feature) => (
            <article
              key={feature.id}
              data-component-type="card"
              data-component-variant="elevated"
              className={`flex h-full flex-col gap-4 rounded-lg border border-border-subtle p-6 ${feature.cardBgClass}`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-md bg-pure-white shadow-sm ${feature.iconTextClass}`}
              >
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {feature.icon}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-title text-title-lg text-dark-text">{feature.title}</h3>
                <p className="font-body text-body-md text-pretty text-muted-text">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Student Testimonials */}
      <section
        aria-labelledby="testimonials-heading"
        className="border-t border-border-subtle bg-light-surface-container-low"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-center gap-2 text-center">
            <h2
              id="testimonials-heading"
              className="font-headline text-headline-lg-mobile text-balance text-dark-text lg:text-headline-lg"
            >
              Loved by Students Everywhere
            </h2>
            <p className="max-w-prose font-body text-body-md text-pretty text-muted-text">
              Hear how school, college, and independent learners use EduSpark to build confidence
              every day.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => {
              const initials = item.author
                .split(' ')
                .map((part) => part[0])
                .join('');
              return (
                <article
                  key={item.id}
                  className="flex h-full flex-col justify-between gap-5 rounded-lg border border-border-subtle bg-pure-white p-6 shadow-sm"
                >
                  <div className="flex flex-col gap-3">
                    <div
                      className="flex items-center gap-0.5 text-warning"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span
                          key={index}
                          className="material-symbols-outlined icon-filled text-body-lg"
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <p className="font-body text-body-md text-pretty text-dark-text">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-border-subtle pt-4">
                    {brokenAvatars[item.id] ? (
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-soft-lavender font-label text-label-md text-light-primary">
                        {initials}
                      </span>
                    ) : (
                      <img
                        src={item.avatarUrl}
                        alt={item.author}
                        onError={() =>
                          setBrokenAvatars((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-11 w-11 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-title text-title-md text-dark-text">{item.author}</p>
                      <p className="font-body text-body-sm text-muted-text">{item.role}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
