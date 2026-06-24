'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SignInButton, SignOutButton, useAuth } from '@clerk/nextjs'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, User, Heart, ShoppingCart, ChevronDown, Menu, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const megaMenuCategories = [
  {
    name: "Clothings",
    subcategories: ["T-Shirts", "Hoodies", "Long Sleeve T-Shirts", "Crewneck Sweatshirts", "Tank Tops", "Leggings"]
  },
  {
    name: "Accessories",
    subcategories: ["Phone cases", "Tote Bags", "Backpacks", "Fanny packs", "Hats", "Socks", "Flip Flops"]
  },
  {
    name: "Home & Living",
    subcategories: ["Mugs", "Wall art & Framed Posters", "Towels", "Water Bottles & Tumblers", "Pillows & Pillow Cases", "Aprons", "Coasters", "Magnets"]
  },
  {
    name: "Kids & Babies",
    subcategories: ["Kids T-Shirts", "Kids Hoodies", "Baby T-Shirts", "Baby Bodysuit"]
  },
  {
    name: "Stationary",
    subcategories: ["Notebooks", "Stickers", "Cards", "Mouse Pads", "Business Cards", "Wall Calendars", "Posters", "Puzzles"]
  },
  {
    name: "Pets",
    subcategories: ["Pet Bowls", "Pet Bandanas", "Pet Leash", "Pet Collar", "Pet Collar & Leash"]
  }
]

const navItems = [
  { name: "Editor", path: "/editor" },
  { name: "How it Works", path: "/how-it-works" },
  { name: "Pricing", path: "/pricing" },
]

export function Header() {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { isSignedIn } = useAuth()

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
    if (megaMenuOpen) setMegaMenuOpen(false)
  }

  const toggleMegaMenu = (event: React.MouseEvent) => {
    event.stopPropagation()
    setMegaMenuOpen(!megaMenuOpen)
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="h-6 w-6 rounded-full bg-primary" />
          <span className="text-2xl font-bold text-primary">D.ai.Y</span>
        </Link>
        <nav className="hidden lg:flex items-center space-x-6">
          <button onClick={toggleMegaMenu} className="flex items-center text-gray-700 hover:text-primary transition-colors">
            Art Geneissance
            <ChevronDown className="ml-1 h-4 w-4" />
          </button>
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.path
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center space-x-4">
          <button className="hidden lg:block text-gray-700 hover:text-primary transition-colors"><Search /></button>
          <button className="hidden lg:block text-gray-700 hover:text-primary transition-colors"><User /></button>
          <button className="text-gray-700 hover:text-primary transition-colors"><Heart /></button>
          <button className="text-gray-700 hover:text-primary transition-colors"><ShoppingCart /></button>
          {isSignedIn ? (
            <SignOutButton>
              <Button variant="ghost" size="sm">
                Log out
              </Button>
            </SignOutButton>
          ) : (
            <SignInButton mode="modal">
              <Button variant="ghost" size="sm">
                Sign in
              </Button>
            </SignInButton>
          )}
          <button className="lg:hidden text-gray-700 hover:text-primary transition-colors" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 right-0 bg-white shadow-lg z-40 border-t"
          >
            <div className="container mx-auto py-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {megaMenuCategories.map((category) => (
                  <div key={category.name} className="space-y-2">
                    <h3 className="font-bold text-gray-900">{category.name}</h3>
                    <ul className="space-y-1">
                      {category.subcategories.map((subcategory) => (
                        <li key={subcategory}>
                          <Link href="#" className="text-gray-600 hover:text-primary text-sm transition-colors">
                            {subcategory}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden"
          >
            <nav className="bg-white px-4 pt-2 pb-4 space-y-2">
              <button
                onClick={toggleMegaMenu}
                className="flex items-center justify-between w-full py-2 border-b text-gray-700 hover:text-primary transition-colors"
              >
                Art Geneissance
                <ChevronDown className={`h-4 w-4 transform ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="block py-2 border-b text-gray-700 hover:text-primary transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <Link href="#" className="block py-2 border-b text-gray-700 hover:text-primary transition-colors">Search</Link>
              <Link href="#" className="block py-2 border-b text-gray-700 hover:text-primary transition-colors">Account</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

