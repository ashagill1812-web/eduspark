import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLearning } from '../context/LearningContext';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Courses', to: '/courses' },
  { label: 'My Learning', to: '/my-learning' },
  { label: 'Study Resources', to: '/resources' },
  { label: 'Practice & Quizzes', to: '/practice' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { notifications, unreadCount, markAllNotificationsRead, enrolledCourseIds } = useLearning();

  const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'whitespace-nowrap rounded-md bg-soft-lavender px-2.5 py-2 font-label text-label-md text-light-primary transition-colors duration-state-change ease-state-change'
      : 'whitespace-nowrap rounded-md px-2.5 py-2 font-label text-label-md text-dark-text transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low hover:text-light-primary';

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'rounded-md bg-soft-lavender px-3 py-2.5 font-label text-label-lg text-light-primary'
      : 'rounded-md px-3 py-2.5 font-label text-label-lg text-dark-text hover:bg-light-surface-container-low';

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-pure-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo: Minimal Graduation Cap + Glowing Spark */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Horizontal Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={desktopLinkClass}>
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/assistant"
            className={({ isActive }) =>
              `inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 font-label text-label-md transition-colors duration-state-change ease-state-change ${
                isActive
                  ? 'bg-soft-lavender text-light-primary'
                  : 'text-dark-text hover:bg-light-surface-container-low hover:text-light-primary'
              }`
            }
          >
            <span
              className="material-symbols-outlined text-body-lg text-light-primary"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span>AI Study Assistant</span>
          </NavLink>
        </nav>

        {/* Right Actions: Notifications, User Profile, Mobile Menu Button */}
        <div className="relative flex shrink-0 items-center gap-2">
          <button
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            onClick={() => setNotificationsOpen((prev) => !prev)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-pure-white text-dark-text transition-colors duration-state-change ease-state-change hover:bg-soft-lavender hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              notifications
            </span>
            {unreadCount > 0 && (
              <span
                className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-light-primary"
                aria-hidden="true"
              />
            )}
          </button>

          {notificationsOpen && (
            <div
              role="region"
              aria-label="Notifications panel"
              className="absolute right-0 top-12 z-50 w-80 rounded-lg border border-border-subtle bg-pure-white p-4 shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
                <p className="font-title text-title-md text-dark-text">Notifications</p>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="font-label text-label-sm text-light-primary hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <ul className="mt-2.5 flex flex-col gap-2">
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className={`rounded-md border p-2.5 ${
                      item.unread
                        ? 'border-border-subtle bg-light-surface-container-low'
                        : 'border-transparent bg-pure-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-label text-label-md text-dark-text">{item.title}</p>
                      <span className="font-label text-label-sm text-muted-text">{item.time}</span>
                    </div>
                    <p className="mt-0.5 font-body text-body-sm text-muted-text">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link
            to="/my-learning"
            aria-label="User Profile"
            className="hidden items-center gap-2 rounded-full border border-border-subtle bg-light-surface-container-low py-1 pl-1 pr-3 transition-colors duration-state-change ease-state-change hover:bg-soft-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary sm:inline-flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">
              AK
            </span>
            <span className="font-label text-label-md text-dark-text">Aarav</span>
            {enrolledCourseIds.length > 0 && (
              <span className="rounded-full bg-mint-green px-1.5 py-0.5 font-mono text-mono-sm text-light-on-tertiary-container tabular-nums">
                {enrolledCourseIds.length}
              </span>
            )}
          </Link>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-subtle bg-pure-white text-dark-text hover:bg-soft-lavender lg:hidden"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-border-subtle bg-pure-white px-4 py-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/assistant"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-md px-3 py-2.5 font-label text-label-lg ${
                  isActive
                    ? 'bg-soft-lavender text-light-primary'
                    : 'text-dark-text hover:bg-light-surface-container-low'
                }`
              }
            >
              <span
                className="material-symbols-outlined text-title-md text-light-primary"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span>AI Study Assistant</span>
            </NavLink>
            <Link
              to="/my-learning"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-between border-t border-border-subtle pt-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">
                  AK
                </span>
                <span className="font-label text-label-md text-dark-text">
                  Aarav Kapoor · Profile
                </span>
              </div>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
