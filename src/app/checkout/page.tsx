'use client'

import React, { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { ShoppingCart, Trash2, Plus, Minus, Mail, User, MapPin, Phone, Globe, Truck } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const { state, updateQuantity, removeFromCart } = useCart()
  const [shipping, setShipping] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem('shippingInfo')
      if (data) setShipping(JSON.parse(data))
    }
  }, [])

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      updateQuantity(productId, newQuantity)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-2">
          <ShoppingCart className="w-8 h-8 text-blue-600" /> Checkout
        </h1>

        {state.items.length === 0 ? (
          <div className="text-center text-gray-500 py-16">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-lg">Your cart is empty.</p>
            <a href="/" className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">Continue Shopping</a>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Left: Cart and Order Summary */}
            <div className="flex-1 min-w-0">
              <div className="mb-8 divide-y divide-gray-200">
                {state.items.map(item => (
                  <div key={item.id} className="flex items-center py-6 gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                      <span className="text-3xl">📱</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="font-semibold text-gray-900 truncate">{item.name}</h2>
                      <div className="text-blue-600 font-bold text-lg">${item.price}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-4 h-4 text-gray-900" />
                      </button>
                      <span className="w-8 text-center font-bold text-gray-900">{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-4 h-4 text-gray-900" />
                      </button>
                    </div>
                    <div className="text-right min-w-[80px]">
                      <div className="text-gray-900 font-bold">${(item.price * item.quantity).toFixed(2)}</div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-700 hover:text-red-500 mt-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-100 mb-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Order Summary</h3>
                <div className="flex justify-between text-gray-800 mb-2">
                  <span>Items ({state.itemCount})</span>
                  <span>${state.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-800 mb-2">
                  <span>Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-4 mt-4 text-gray-900">
                  <span>Total</span>
                  <span className="text-2xl">${state.total.toFixed(2)}</span>
                </div>
              </div>

              <button
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-300 transition-all duration-200"
                onClick={() => router.push('/checkout/payment')}
              >
                Place Order
              </button>
            </div>

            {/* Divider for large screens */}
            <div className="hidden lg:block w-px bg-gray-200 mx-2" />

            {/* Right: Shipping Address */}
            <div className="w-full lg:w-96 flex-shrink-0">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6 lg:mb-0">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-blue-700">Shipping Details</h3>
                  <Link href="/checkout/shipping" className="text-blue-600 hover:underline font-medium text-sm">Edit</Link>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-400" />
                    <span className="font-medium">Name:</span>
                    <span className="ml-1">{shipping?.name || <span className="text-gray-800">Not provided</span>}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-400" />
                    <span className="font-medium">Email:</span>
                    <span className="ml-1">{shipping?.email || <span className="text-gray-800">Not provided</span>}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5 text-blue-400" />
                    <span className="font-medium">Phone:</span>
                    <span className="ml-1">{shipping?.phone || <span className="text-gray-800">Not provided</span>}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-blue-400" />
                    <span className="font-medium">Method:</span>
                    {shipping?.method === 'express' && (
                      <span className="ml-2 bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-semibold">Express Shipping</span>
                    )}
                    {shipping?.method === 'standard' && (
                      <span className="ml-2 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">Standard Shipping</span>
                    )}
                    {!shipping?.method && <span className="ml-1 text-gray-800">Not provided</span>}
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-blue-400 mt-1" />
                    <span className="font-medium mt-1 min-w-[60px]">Address:</span>
                    <div className="flex flex-col ml-2 text-gray-800">
                      <span>{shipping?.address || <span className="text-gray-800">Not provided</span>}</span>
                      <span>{(shipping?.city || <span className='text-gray-800'>Not provided</span>)}{shipping?.postal ? ', ' + shipping.postal : ''}</span>
                      <span>{shipping?.country || <span className="text-gray-800">Not provided</span>}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
} 