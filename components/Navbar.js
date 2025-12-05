// components/Navbar.js
"use client";

import Link from "next/link";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ShoppingBag } from "lucide-react";

export default function Navbar() {
  const { cartCount } = useContext(CartContext);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        {/* Logo / Brand */}
        <Link href="/" className="group">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 transition-all group-hover:text-indigo-600">
            Voxen Store
          </h1>
        </Link>

        {/* Right Side: Links + Cart */}
        <div className="flex items-center gap-10">
          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Products
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Cart Icon with Pro Badge */}
          <Link
            href="/cart"
            className="group relative p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingBag className="h-6 w-6 text-gray-800 group-hover:text-indigo-600 transition-colors" />

            {/* Super Clean & Modern Badge */}
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-xs font-bold text-white shadow-lg ring-4 ring-white animate-pulse">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}

            {/* Invisible placeholder to prevent layout shift when cart is empty */}
            <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full opacity-0">
              0
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}