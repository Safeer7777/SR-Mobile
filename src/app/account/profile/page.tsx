'use client';

import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = () => {
    signOut();
    router.push('/');
  };

  if (!user) {
    // Optionally, redirect to sign in if not logged in
    if (typeof window !== 'undefined') router.push('/account/signin');
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-6">
        <span className="w-32 h-32 rounded-full border-4 border-blue-500 bg-blue-400 text-white flex items-center justify-center text-5xl font-bold object-cover">
          {(user.firstName?.charAt(0) || user.email?.charAt(0) || 'U').toUpperCase()}
        </span>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">{user.firstName || 'User'}</h2>
          <p className="text-gray-600">{user.email}</p>
          {/* Add more user info if available */}
        </div>
      </div>
      {/* Sign Out Button */}
      <div className="flex justify-end mt-4">
        <button
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          onClick={handleSignOut}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
