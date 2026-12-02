import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-pure-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <BrandLogo size="sm" />
        </Link>

        <div className="flex flex-wrap items-center gap-6 font-label text-label-md text-muted-text">
          <Link to="/courses" className="hover:text-light-primary">
            Explore Courses
          </Link>
          <Link to="/resources" className="hover:text-light-primary">
            Study Resources
          </Link>
          <Link to="/practice" className="hover:text-light-primary">
            Practice &amp; Quizzes
          </Link>
          <Link to="/assistant" className="hover:text-light-primary">
            AI Study Assistant
          </Link>
        </div>

        <p className="font-body text-body-sm text-muted-text">
          © 2026 EduSpark. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
