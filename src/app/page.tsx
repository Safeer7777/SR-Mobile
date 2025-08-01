"use client"
import React from 'react'
import Header from './component/header/Header'
import ProductCard from './component/product/ProductCard'
import { Product } from './context/CartContext'

const products: Product[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    description: 'The most advanced iPhone ever with A17 Pro chip, titanium design, and revolutionary camera system.',
    price: 1199,
    originalPrice: 1299,
    image: '/iPhone-15.png',
    category: 'Smartphone',
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    features: ['A17 Pro Chip', 'Titanium Design', '48MP Camera', '5G Ready', 'iOS 17']
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Ultimate Android experience with S Pen, 200MP camera, and AI-powered features.',
    price: 1299,
    originalPrice: 1399,
    image: '',
    category: 'Smartphone',
    rating: 4.7,
    reviews: 892,
    inStock: true,
    features: ['S Pen Included', '200MP Camera', 'Snapdragon 8 Gen 3', '5000mAh Battery', 'Android 14']
  },
  {
    id: 3,
    name: 'Google Pixel 8 Pro',
    description: 'Pure Android with exceptional camera capabilities and AI-powered features.',
    price: 999,
    image: '',
    category: 'Smartphone',
    rating: 4.6,
    reviews: 634,
    inStock: true,
    features: ['Google Tensor G3', '50MP Camera', 'Magic Eraser', 'Android 14', 'Wireless Charging']
  },
  {
    id: 4,
    name: 'OnePlus 12',
    description: 'Fast and smooth performance with Hasselblad camera system and rapid charging.',
    price: 899,
    originalPrice: 999,
    image: '/.svg',
    category: 'Smartphone',
    rating: 4.5,
    reviews: 456,
    inStock: false,
    features: ['Snapdragon 8 Gen 3', 'Hasselblad Camera', '100W Charging', 'OxygenOS', '5G Ready']
  },
  {
    id: 5,
    name: 'Xiaomi 14 Ultra',
    description: 'Professional photography with Leica optics and advanced imaging capabilities.',
    price: 1099,
    image: '/.svg',
    category: 'Smartphone',
    rating: 4.4,
    reviews: 321,
    inStock: true,
    features: ['Leica Optics', 'Snapdragon 8 Gen 3', '5000mAh Battery', 'MIUI 15', '5G Ready']
  }
]

export default function HomePage() {
  return (
    <>
      {/* <Header /> */}
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative bg-cover bg-center bg-no-repeat text-white py-24 px-4 text-center" style={{ backgroundImage: 'url(/bg.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-opacity-50"></div>
          
          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Welcome to SR Mobile</h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Your one-stop shop for the latest smartphones at unbeatable prices! 
              Discover premium devices with cutting-edge technology.
            </p>
            <button className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105">
              Shop Now
            </button>
          </div>
        </section>

        {/* Product Listing Section */}
        <section className="max-w-7xl mx-auto py-12 px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Featured Smartphones</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our curated collection of premium smartphones with the latest technology and features.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Need Help Choosing?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our expert team is here to help you find the perfect smartphone that matches your needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Contact Support
              </button>
              <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                Compare Phones
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
