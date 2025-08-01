'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const brands = [
  {
    name: 'Apple',
    logo: '/apple.svg',
    description: 'Innovative technology and premium smartphones, including the iPhone series.',
    href: '/brands/apple'
  },
  {
    name: 'Samsung',
    logo: '/samsung.svg',
    description: 'Leading Android brand known for Galaxy phones and cutting-edge displays.',
    href: '/brands/samsung'
  },
  {
    name: 'Google',
    logo: '/google.svg',
    description: 'Creators of the Pixel series, offering pure Android and top-tier cameras.',
    href: '/brands/google'
  },
  {
    name: 'OnePlus',
    logo: '/oneplus.svg',
    description: 'Flagship killers with fast performance and OxygenOS.',
    href: '/brands/oneplus'
  },
  {
    name: 'Xiaomi',
    logo: '/xiaomi.svg',
    description: 'Affordable innovation and feature-rich smartphones for everyone.',
    href: '/brands/xiaomi'
  },
]

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 flex flex-col items-center">
        <div className="max-w-3xl w-full text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Top Smartphone Brands</h1>
        <p className="text-gray-600 text-lg">Explore the world's leading smartphone brands and discover what makes each unique.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-5xl">
        {brands.map(brand => (
          <Link 
            key={brand.name} 
            href={brand.href}
            className="block bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
          >
            <div className="w-20 h-20 mb-4 flex items-center justify-center">
              {/* Replace with actual brand logos in public/ */}
              <img src={brand.logo} alt={brand.name + ' logo'} className="w-16 h-16 object-contain group-hover:scale-110 transition-transform duration-300" onError={e => (e.currentTarget.src = '/file.svg')} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">{brand.name}</h2>
            <p className="text-gray-600 text-center text-base">{brand.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
} 