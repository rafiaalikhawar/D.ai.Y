"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Search, User, Heart, ShoppingCart, Menu, X } from 'lucide-react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const navItems = [
    { name: "Editor", href: "/editor" },
    { name: "Pricing", href: "/pricing" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Sign In", href: "/sign-in" },
  ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-primary hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r from-primary to-purple-600 transition-colors">
          D.ai.Y
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r from-primary to-purple-600 transition-all relative group ${
                pathname === item.href ? "text-primary" : ""
              }`}
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </Link>
          ))}
        </nav>

        {/* Icons + Mobile Menu Toggle */}
        <div className="flex items-center space-x-4">
          <button className="hidden lg:block text-gray-700 hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="hidden lg:block text-gray-700 hover:text-primary transition-colors">
            <User className="w-5 h-5" />
          </button>
          <button className="text-gray-700 hover:text-primary transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="text-gray-700 hover:text-primary transition-colors">
            <ShoppingCart className="w-5 h-5" />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            className="lg:hidden text-gray-700 hover:text-primary transition-colors"
            onClick={toggleMobileMenu}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden"
          >
            <nav className="bg-white px-4 pt-2 pb-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block py-2 border-b text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r from-primary to-purple-600 transition-all ${
                    pathname === item.href ? "text-primary" : ""
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

