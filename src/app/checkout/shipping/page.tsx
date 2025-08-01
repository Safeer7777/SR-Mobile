'use client'

import React, { useState } from 'react'
import { Truck, User, MapPin, Phone, Globe, Mail } from 'lucide-react'
import { useRouter } from 'next/navigation'

const shippingMethods = [
  { id: 'standard', label: 'Standard Shipping (3-5 days)', price: 0 },
  { id: 'express', label: 'Express Shipping (1-2 days)', price: 9.99 },
]

export default function ShippingPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    postal: '',
    country: '',
    phone: '',
    method: 'standard',
  })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
    setSuccess('')
  }

  const handleMethodChange = (id: string) => {
    setForm({ ...form, method: id })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.address || !form.city || !form.postal || !form.country || !form.phone) {
      setError('Please fill in all fields.')
      return
    }
    // Save to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('shippingInfo', JSON.stringify(form))
    }
    setSuccess('Shipping details saved!')
    setError('')
    // Redirect to checkout after a short delay
    setTimeout(() => {
      router.push('/checkout')
    }, 700)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Shipping Details</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-800 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                  placeholder="Your Name"
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-800 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                  placeholder="you@email.com"
                />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">Address</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                placeholder="Street address, apartment, etc."
              />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-800 mb-2">City</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                placeholder="City"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-800 mb-2">Postal Code</label>
              <input
                type="text"
                name="postal"
                value={form.postal}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                placeholder="Postal Code"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-800 mb-2">Country</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  name="country"
                  value={form.country}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                  placeholder="Country"
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-800 mb-2">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
                  placeholder="Phone Number"
                />
              </div>
            </div>
          </div>

          {/* Shipping Method Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">Shipping Method</label>
            <div className="flex gap-4">
              {shippingMethods.map(sm => (
                <button
                  key={sm.id}
                  type="button"
                  onClick={() => handleMethodChange(sm.id)}
                  className={`flex items-center px-4 py-2 rounded-lg border transition-all font-medium text-sm ${
                    form.method === sm.id
                      ? 'bg-blue-600 text-white border-blue-600 shadow'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-blue-50'
                  }`}
                >
                  <Truck className="w-5 h-5 mr-2" />
                  {sm.label}
                  {sm.price > 0 && <span className="ml-2">+${sm.price.toFixed(2)}</span>}
                </button>
              ))}
            </div>
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">{success}</div>}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-300 transition-all duration-200"
          >
            Save & Continue
          </button>
        </form>
      </div>
    </div>
  )
}
