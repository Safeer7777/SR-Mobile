'use client'

import React from 'react'
import Link from 'next/link'
import { Trash2, Plus, Minus, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useRouter } from 'next/navigation';

export default function CartPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, removeFromCart, updateQuantity } = useCart()
  const router = useRouter();

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      updateQuantity(productId, newQuantity)
    }
  }

  return (
    <>
      {/* Cart Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        } max-h-screen flex flex-col`}
        style={{ boxShadow: '0 0 40px rgba(0,0,0,0.15)' }}
        tabIndex={-1}
        aria-modal="true"
        role="dialog"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b flex-shrink-0 bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold text-gray-900">Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items (Scrollable) */}
        <div className="p-4 flex-1 overflow-y-auto min-h-0">
          {state.items.length === 0 ? (
            <div className="text-center mt-8">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-gray-800 text-lg">Your cart is empty</p>
              <p className="text-gray-700 text-sm mt-2">Add some products to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map(item => (
                <div key={item.id} className="border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    {/* Product Image */}
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl" role="img" aria-label="phone">📱</span>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{item.name}</h3>
                      <p className="text-lg font-bold text-blue-600">${item.price}</p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2 mt-2">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-3 h-3 text-gray-900" />
                        </button>
                        <span className="w-8 text-center font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-3 h-3 text-gray-900" />
                        </button>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-700 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="mt-2 text-right">
                    <span className="text-sm text-gray-900 font-bold">Total: </span>
                    <span className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary (Footer) */}
        {state.items.length > 0 && (
          <div className="p-4 border-t bg-gray-50 flex-shrink-0 sticky bottom-0 z-10">
            <div className="space-y-3">
              <div className="flex justify-between text-sm text-gray-900">
                <span>Items ({state.itemCount}):</span>
                <span className="font-medium">${state.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-900">
                <span>Shipping:</span>
                <span className="font-medium">Free</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total:</span>
                  <span className="text-2xl">${state.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <button
                onClick={() => {
                  onClose();
                  router.push('/checkout');
                }}
                className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Proceed to Checkout
              </button>
              <button 
                onClick={onClose}
                className="block w-full text-center bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
} 