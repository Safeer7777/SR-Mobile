'use client'

import React, { useState } from 'react'
import { Star, Star as StarIcon, UserCircle } from 'lucide-react'

interface Review {
  id: number
  name: string
  rating: number
  comment: string
  date: string
}

const initialReviews: Review[] = [
  {
    id: 1,
    name: 'Alice Johnson',
    rating: 5,
    comment: 'Absolutely love this phone! The camera is amazing and battery lasts all day.',
    date: '2024-06-01',
  },
  {
    id: 2,
    name: 'Bob Smith',
    rating: 4,
    comment: 'Great value for the price. Fast and smooth performance.',
    date: '2024-05-28',
  },
  {
    id: 3,
    name: 'Charlie Lee',
    rating: 3,
    comment: 'Good phone but the screen could be brighter outdoors.',
    date: '2024-05-20',
  },
]

export default function ReviewPage() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [form, setForm] = useState({ name: '', rating: 0, comment: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : '0.0'

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
    setSuccess('')
  }

  const handleStarClick = (rating: number) => {
    setForm({ ...form, rating })
    setError('')
    setSuccess('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.comment.trim() || form.rating === 0) {
      setError('Please fill in all fields and select a rating.')
      return
    }
    const newReview: Review = {
      id: reviews.length + 1,
      name: form.name,
      rating: form.rating,
      comment: form.comment,
      date: new Date().toISOString().slice(0, 10),
    }
    setReviews([newReview, ...reviews])
    setForm({ name: '', rating: 0, comment: '' })
    setSuccess('Thank you for your review!')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Product Reviews</h1>
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-2xl font-bold text-yellow-500">{averageRating}</span>
            <div className="flex">
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon
                  key={i}
                  className={`w-5 h-5 ${i < Math.round(Number(averageRating)) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-gray-800 ml-2">({reviews.length} reviews)</span>
          </div>
        </div>

        {/* Review Form */}
        <form onSubmit={handleSubmit} className="mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleInputChange}
              placeholder="Your Name"
              className="flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
            />
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => handleStarClick(i + 1)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`w-7 h-7 ${i < form.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                  />
                </button>
              ))}
            </div>
          </div>
          <textarea
            name="comment"
            value={form.comment}
            onChange={handleInputChange}
            placeholder="Write your review..."
            rows={3}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all border-gray-300"
          />
          {error && <div className="text-red-500 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">{success}</div>}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-300 transition-all duration-200"
          >
            Submit Review
          </button>
        </form>

        {/* Reviews List */}
        <div className="space-y-6">
          {reviews.length === 0 ? (
            <div className="text-center text-gray-800">No reviews yet. Be the first to review!</div>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="flex gap-4 items-start bg-gray-50 rounded-lg p-4 border border-gray-100">
                <div className="flex-shrink-0">
                  <UserCircle className="w-10 h-10 text-gray-300" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-800">{review.name}</span>
                    <span className="text-xs text-gray-800">{review.date}</span>
                  </div>
                  <div className="flex items-center mb-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <StarIcon
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <div className="text-gray-800 text-sm">{review.comment}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
} 