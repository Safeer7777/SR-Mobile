'use client';

import React from 'react';
import Link from 'next/link';

const collections = [
  { name: 'Smart Phones', count: 163 },
  { name: 'Mobiles & Tablets', count: 489 },
  { name: 'iPads & Tablets', count: 58 },
  { name: 'Headphones & Speakers', count: 328 },
  { name: 'Headphones & Headsets', count: 215 },
  { name: 'Mobile Accessories', count: 209 },
  { name: 'Wearable Technology', count: 206 },
  { name: 'Smartwatches', count: 136 },
  { name: 'Wireless Earbuds', count: 129 },
  { name: 'Gaming & Accessories', count: 106 },
  { name: 'Portable Speakers', count: 101 },
  { name: 'Laptops & Accessories', count: 70 },
  // Add more as needed
];

export default function CollectionsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm mb-6">
        <ol className="list-reset flex text-gray-600">
          <li>
            <Link href="/" className="hover:underline text-blue-700 font-medium">Homepage</Link>
          </li>
          <li>
            <span className="mx-2">/</span>
          </li>
          <li>
            <span className="text-gray-900 font-semibold">Collections</span>
          </li>
        </ol>
      </nav>

      {/* Heading and Description */}
      <h1 className="text-4xl font-bold text-gray-900 mb-2">Browse Collections</h1>
      <p className="text-gray-600 mb-8 max-w-2xl">
        Explore GQ Mobiles Collections – where style meets functionality. Elevate your experience with quality and diverse options. Shop now for a seamless blend of style and substance!
      </p>
      <hr className="mb-8" />

      {/* Collections List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-8">
        {collections.map((col) => (
          <div key={col.name}>
            <Link
              href={`/collections/${col.name.toLowerCase().replace(/ & | /g, '-').replace(/[^a-z0-9-]/g, '')}`}
              className="text-lg text-blue-900 hover:underline font-medium"
            >
              {col.name} <span className="text-gray-500 font-normal">({col.count})</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}