"use client"
import React, { use } from 'react';
import { notFound } from 'next/navigation';
import { Product } from '../../context/CartContext';
import Header from '../../component/header/Header';
import Link from 'next/link';
import { useState } from 'react';

// Demo product data (copy from homepage)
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
    image: '/SG-ultra.jpg',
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
    image: '/.svg',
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
];

interface ProductPageProps {
  params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const id = params.id;

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    notFound();
  }

  // Helper for image validity
  const isValidImage = product.image && !product.image.startsWith('/.');

  // Demo: color and quantity state
  const [selectedColor, setSelectedColor] = useState('White');
  const [quantity, setQuantity] = useState(1);
  const colors = ['Black', 'White'];
  const categories = ['Headphones & Headsets', 'Headphones & Speakers'];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-800 mb-6">
            <Link href="/" className="hover:underline text-blue-600">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/brands" className="hover:underline text-blue-600">{product.category}</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-10">
            {/* Left: Product Image and Thumbnail */}
            <div className="flex flex-col items-center md:w-1/2 w-full">
              <div className="w-full h-96 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center rounded-xl mb-4">
                {isValidImage ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                ) : (
                  <span className="text-8xl" role="img" aria-label="phone">📱</span>
                )}
              </div>
              {/* Thumbnail */}
              <div className="flex gap-2 mt-2">
                <div className="w-20 h-20 border-2 border-blue-400 rounded-lg flex items-center justify-center cursor-pointer">
                  {isValidImage ? (
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-3xl" role="img" aria-label="phone">📱</span>
                  )}
                </div>
              </div>
              {/* Delivery/Payment Info */}
              <div className="flex gap-4 mt-8 w-full">
                <div className="flex-1 flex items-center gap-2 border rounded-xl p-4">
                  <span className="text-2xl">🚚</span>
                  <div>
                    <div className="font-semibold">Cash on delivery</div>
                    <div className="text-xs text-gray-800">Pay on delivery.</div>
                  </div>
                </div>
                <div className="flex-1 flex items-center gap-2 border rounded-xl p-4">
                  <span className="text-2xl">🌐</span>
                  <div>
                    <div className="font-semibold">Island Wide Delivery</div>
                    <div className="text-xs text-gray-800">Fast delivery Island wide.</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Right: Product Info */}
            <div className="md:w-1/2 w-full flex flex-col">
              {/* Price and Discount */}
              <div className="flex items-center gap-4 mb-2">
                <span className="text-3xl font-bold text-gray-900">₨ {product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="text-2xl text-red-400 line-through">₨ {product.originalPrice.toLocaleString()}</span>
                )}
              </div>
              {/* Product Name */}
              <h1 className="text-2xl md:text-3xl font-bold text-blue-800 mb-1">{product.name}</h1>
              <div className="text-gray-800 mb-4">Porodo</div>
              {/* Color Selector */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-blue-700 text-sm flex items-center gap-1"><span className="inline-block w-4">🎨</span> Color:</span>
                {colors.map(color => (
                  <button
                    key={color}
                    className={`px-4 py-1 border rounded-md text-sm font-medium ml-2 ${selectedColor === color ? 'bg-blue-50 border-blue-600 text-blue-800' : 'bg-white border-gray-300 text-gray-800'}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
              {/* Quantity Selector and Add to Cart */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border rounded-full overflow-hidden">
                  <button className="w-10 h-10 flex items-center justify-center text-2xl text-gray-700 hover:bg-gray-100" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                  <span className="w-10 text-center font-semibold">{quantity}</span>
                  <button className="w-10 h-10 flex items-center justify-center text-2xl text-gray-700 hover:bg-gray-100" onClick={() => setQuantity(q => q + 1)}>+</button>
                </div>
                <button className="bg-blue-700 text-white px-8 py-3 rounded-full font-semibold text-lg shadow hover:bg-blue-800 flex items-center gap-2">
                  <span className="text-xl">🛒</span> Add to cart
                </button>
              </div>
              <hr className="my-4" />
              {/* Description */}
              <div className="mb-4">
                <div className="font-semibold mb-2 text-gray-900">Description</div>
                <ul className="list-disc pl-5 text-gray-800 text-sm space-y-1">
                  <li><span className="font-bold">Compatibility:</span> Works with all Type-C smartphones and iPads.</li>
                  <li><span className="font-bold">Controls:</span> 3-button functionality for calls, music, and volume control.</li>
                  <li><span className="font-bold">Audio & Mic:</span> High-clarity mic for crystal-clear communication.</li>
                  <li><span className="font-bold">Design:</span> 1.2m durable cable for flexibility and easy handling.</li>
                </ul>
              </div>
              {/* Warranty */}
              <div className="mb-4">
                <div className="font-semibold mb-2 text-gray-900">Warranty</div>
                <div className="text-gray-800 text-sm">6 Months Warranty</div>
              </div>
              {/* In the Box */}
              <div className="mb-4">
                <div className="font-semibold mb-2 text-gray-900">In the Box</div>
                <div className="text-gray-800 text-sm">1x Porodo Soundtec Stereo Earphones Type-C</div>
              </div>
              {/* Categories */}
              <div className="mb-4">
                <div className="font-semibold mb-2 text-gray-900">Category:</div>
                <div className="flex gap-2 flex-wrap">
                  {categories.map(cat => (
                    <Link key={cat} href="/categories" className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-800 hover:bg-blue-100">{cat}</Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
} 