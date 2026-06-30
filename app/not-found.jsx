import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="h-display text-8xl font-bold sm:text-9xl">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink">
        This page could not be found.
      </h1>
      <p className="mt-3 max-w-md text-ink-2">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  );
}
