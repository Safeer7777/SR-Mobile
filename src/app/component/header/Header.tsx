"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import CartPopup from '../cart/CartPopup';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { state } = useCart();
  const { user, signOut } = useAuth();
  const router = useRouter();
  console.log('user in header:', user); // Debug user object

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-400 tracking-tight mr-30">
          SR Mobile
        </Link>

        {/* Navigation - split into left and right groups */}
        <div className="flex flex-1 items-center justify-between">
          {/* Left nav */}
          <nav className="flex gap-6 items-center">
            <Link href="/" className="text-gray-700 hover:text-blue-400 font-medium transition">Home</Link>
            <Link href="/brands" className="text-gray-700 hover:text-blue-400 font-medium transition">Brands</Link>
            <Link href="/collections" className="text-gray-700 hover:text-blue-400 font-medium transition">Collections</Link>
          </nav>

          {/* Advanced Search Bar with solid border */}
          <form className="mx-6 w-full max-w-md hidden md:flex">
            <div className="relative flex w-full items-center bg-gray-100 rounded-full shadow-sm border border-solid border-gray-300 focus-within:ring-2 focus-within:ring-blue-300">
              {/* <span className="material-icons absolute left-3 text-gray-400 text-xl">search</span> */}
              <input
                type="text"
                placeholder="Search phones, brands, or accessories..."
                className="w-full pl-10 pr-4 py-2 bg-transparent rounded-full text-gray-700 focus:outline-none"
              />
              <button type="submit" className="bg-blue-400 text-white px-5 py-2 rounded-full ml-2 hover:bg-blue-500 transition font-semibold shadow">
                Search
              </button>
            </div>
          </form>

          {/* Right nav */}
          <nav className="flex gap-6 items-center ">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="text-gray-700 hover:scale-120 font-medium cursor-pointer transition flex items-center gap-1 relative"
            >
               <img src="/shopping-cart.png" alt="Cart" className="w-8 h-8 mr-1" />
               {state.itemCount > 0 && (
                 <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                   {state.itemCount > 99 ? '99+' : state.itemCount}
                 </span>
               )}
            </button>
            {user ? (
              <div className="relative" onMouseEnter={() => setProfileMenuOpen(true)} onMouseLeave={() => setProfileMenuOpen(false)}>
                <button
                  className="text-gray-700 hover:scale-130 font-medium transition flex items-center gap-1 focus:outline-none"
                >
                  <span className="w-8 h-8 mr-1 rounded-full bg-blue-400 text-white flex items-center justify-center text-lg font-bold">
                    {(user.firstName?.charAt(0) || user.email?.charAt(0) || 'U').toUpperCase()}
                  </span>
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <a
                      href="/account/orders"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      My Orders
                    </a>
                    <button
                      onClick={() => { signOut(); router.push('/'); }}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/account/signin" className="text-gray-700 hover:scale-120 font-medium transition flex items-center gap-1">
                <img src="/signin.png" alt="Login" className="w-8 h-8 mr-1" />
              </Link>
            )}
          </nav>
        </div>

        {/* Mobile Menu (optional, can be added later) */}
        <div className="md:hidden">
          {/* Hamburger menu icon for mobile */}
          <button className="text-gray-700 focus:outline-none">
            <span className="material-icons text-3xl">menu</span>
          </button>
        </div>
      </div>
      {/* Mobile nav and search can be added here if needed */}
      <CartPopup open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
