'use client'

import React, { useState } from 'react'
import { CreditCard, Lock, User, Calendar, DollarSign } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCart } from '../../context/CartContext'

const paymentMethods = [
  { id: 'card', label: 'Credit/Debit Card', icon: <CreditCard className="w-5 h-5 mr-2" /> },
  { id: 'paypal', label: 'PayPal', icon: <DollarSign className="w-5 h-5 mr-2" /> },
  { id: 'cod', label: 'Cash on Delivery', icon: <Lock className="w-5 h-5 mr-2" /> },
]

export default function PaymentPage() {
  const { state, clearCart } = useCart();
  const [method, setMethod] = useState('card')
  const [form, setForm] = useState({
    name: '',
    card: '',
    expiry: '',
    cvv: '',
    paypalEmail: '',
  })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
    setSuccess('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple validation
    if (method === 'card' && (!form.name || !form.card || !form.expiry || !form.cvv)) {
      setError('Please fill in all card details.')
      return
    }
    if (method === 'paypal' && !form.paypalEmail) {
      setError('Please enter your PayPal email.')
      return
    }
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const newOrder = {
      id: Date.now(),
      items: state.items,
      total: state.total,
      date: new Date().toISOString(),
      paymentMethod: method
    };
    localStorage.setItem('orders', JSON.stringify([newOrder, ...orders]));
    clearCart();
    setSuccess('Payment successful! Thank you for your order.');
    setError('');
    setTimeout(() => {
      router.push('/account/orders');
    }, 1200);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Payment</h1>

        {/* Payment Method Selection */}
        <div className="mb-8 flex justify-center gap-4">
          {paymentMethods.map(pm => (
            <button
              key={pm.id}
              type="button"
              onClick={() => setMethod(pm.id)}
              className={`flex items-center px-4 py-2 rounded-lg border transition-all font-medium text-sm ${
                method === pm.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-blue-50'
              }`}
            >
              {pm.icon}
              {pm.label}
            </button>
          ))}
        </div>

        {/* Payment Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {method === 'card' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-2">Cardholder Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                    placeholder="Name on card"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-2">Card Number</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="card"
                    value={form.card}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-800 mb-2">Expiry</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      name="expiry"
                      value={form.expiry}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-800 mb-2">CVV</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="password"
                      name="cvv"
                      value={form.cvv}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                      placeholder="123"
                      maxLength={4}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
          {method === 'paypal' && (
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">PayPal Email</label>
              <input
                type="email"
                name="paypalEmail"
                value={form.paypalEmail}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                placeholder="your@email.com"
              />
            </div>
          )}
          {method === 'cod' && (
            <div className="text-green-700 bg-green-50 border border-green-200 rounded-lg p-4 text-center">
              You will pay with cash upon delivery.
            </div>
          )}

          {error && <div className="text-red-500 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">{success}</div>}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-300 transition-all duration-200"
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
  )
}
