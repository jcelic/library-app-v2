import Link from 'next/link';

const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-8"
      >
        <path d="M11.25 7C9.5 5.7 7 5 4 5Q3 5 3 6V16Q3 17 4 17C7 17 9.5 17.7 11.25 19Z" />
        <path d="M12.75 7C14.5 5.7 17 5 20 5Q21 5 21 6V16Q21 17 20 17C17 17 14.5 17.7 12.75 19Z" />
      </svg>
      Library
    </Link>
  );
};

export default Logo;
