"use client";
import React from "react";
import Link from "next/link";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-6 flex-shrink-0">
        <h2 className="text-2xl font-bold text-blue-700 mb-8">My Account</h2>
        <nav className="flex flex-col gap-4">
          <Link href="/account/orders" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Orders</Link>
          <Link href="/account/profile" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Profile</Link>
          <Link href="/account/signin" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Sign Out</Link>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
} 