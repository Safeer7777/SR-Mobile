import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-7xl font-extrabold text-blue-400 mb-4">404</div>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Page Not Found</h1>
      <p className="text-gray-600 text-lg mb-8 text-center max-w-md">
        Oops! The page you are looking for does not exist or has been moved.<br />
        Let&apos;s get you back to something awesome.
      </p>
      <Link href="/" className="bg-blue-400 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-500 transition-all duration-300">
        Go Home
      </Link>
    </div>
  );
}
