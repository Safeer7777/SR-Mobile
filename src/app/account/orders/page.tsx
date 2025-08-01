'use client'
import React, { useEffect, useState } from 'react';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('orders');
    if (stored) setOrders(JSON.parse(stored));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">My Orders</h1>
        {orders.length === 0 ? (
          <div className="text-center text-gray-500 py-16">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-lg">You have no orders yet.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div key={order.id} className="border rounded-xl bg-gray-50 p-6 shadow-sm">
                {/* Order Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <span className="font-semibold text-blue-700">Order #{order.id}</span>
                    <span className="text-gray-500 text-sm">|
                      {order.date ? ' ' + new Date(order.date).toLocaleString() : ' Unknown date'}
                    </span>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <span className="text-gray-700 text-sm">Payment: <span className="font-semibold text-gray-900">{order.paymentMethod}</span></span>
                    <span className="text-gray-700 text-sm">Total: <span className="font-bold text-green-700 text-lg">${order.total.toFixed(2)}</span></span>
                  </div>
                </div>
                {/* Items Table */}
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm text-left">
                    <thead>
                      <tr className="bg-gray-200">
                        <th className="px-3 py-2 font-semibold text-gray-700 rounded-tl-lg">Product</th>
                        <th className="px-3 py-2 font-semibold text-gray-700">Name</th>
                        <th className="px-3 py-2 font-semibold text-gray-700">Qty</th>
                        <th className="px-3 py-2 font-semibold text-gray-700">Price</th>
                        <th className="px-3 py-2 font-semibold text-gray-700 rounded-tr-lg">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(order.items as any[]).map((item, idx) => (
                        <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-100'}>
                          <td className="px-3 py-2">
                            {item.image ? (
                              <img src={item.image} alt={item.name} className="w-12 h-12 object-contain rounded" />
                            ) : (
                              <span className="text-2xl">📱</span>
                            )}
                          </td>
                          <td className="px-3 py-2 font-medium text-gray-900">{item.name}</td>
                          <td className="px-3 py-2 text-center">{item.quantity}</td>
                          <td className="px-3 py-2">${item.price}</td>
                          <td className="px-3 py-2 font-semibold text-gray-800">${(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Order Summary */}
                <div className="flex flex-col md:flex-row md:justify-end md:items-center gap-2 mt-4">
                  <span className="text-gray-700">Order placed: <span className="font-medium">{order.date ? new Date(order.date).toLocaleString() : 'Unknown date'}</span></span>
                  <span className="text-gray-700">Total paid: <span className="font-bold text-green-700 text-lg">${order.total.toFixed(2)}</span></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
