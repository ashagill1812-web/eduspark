interface BrandLogoProps {
  size?: 'md' | 'sm';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const isSmall = size === 'sm';

  return (
    <>
      <span
        className={`flex items-center justify-center rounded-md bg-soft-lavender ${
          isSmall ? 'h-9 w-9' : 'h-10 w-10'
        }`}
      >
        <svg
          width={isSmall ? 20 : 24}
          height={isSmall ? 20 : 24}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M12 4L2 9L12 14L22 9L12 4Z" fill="#630ED4" />
          <path
            d="M6 11.5V16.2C6 17.8 8.7 19.2 12 19.2C15.3 19.2 18 17.8 18 16.2V11.5L12 14.5L6 11.5Z"
            fill="#A78BFA"
          />
          {!isSmall && (
            <path d="M20 11V16" stroke="#630ED4" strokeWidth="1.6" strokeLinecap="round" />
          )}
          <path
            d="M19.5 3.5L20.3 5.2L22 6L20.3 6.8L19.5 8.5L18.7 6.8L17 6L18.7 5.2L19.5 3.5Z"
            fill="#A78BFA"
          />
        </svg>
      </span>
      <span className="flex flex-col">
        <span
          className={`font-headline text-dark-text ${
            isSmall ? 'text-title-md' : 'text-title-lg leading-none'
          }`}
        >
          EduSpark
        </span>
        <span
          className={
            isSmall
              ? 'font-body text-body-sm text-muted-text'
              : 'font-label text-label-sm text-muted-text'
          }
        >
          Learn Better. Grow Smarter.
        </span>
      </span>
    </>
  );
}
