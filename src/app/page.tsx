'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, User, Heart, ShoppingCart, ChevronLeft, ChevronRight, ChevronDown, Menu, X } from 'lucide-react'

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

const slides = [
  {
    title: "Super Cool Anime designs you've never seen elsewhere!",
    description: "Check out crazy AI generated Anime designs you can print on your items!",
    cta: "Shop Anime Style",
    image: "/placeholder.svg?height=500&width=1000&text=Anime+Designs"
  },
  {
    title: "Discover unique vintage-inspired artwork",
    description: "Explore our collection of retro and nostalgic designs",
    cta: "Browse Vintage",
    image: "/placeholder.svg?height=500&width=1000&text=Vintage+Artwork"
  },
  {
    title: "Create your own custom designs",
    description: "Turn your imagination into reality with our design tools",
    cta: "Start Designing",
    image: "/placeholder.svg?height=500&width=1000&text=Custom+Designs"
  }
]

const categories = [
  { name: 'Vintage', image: 'https://i.ibb.co/FwwmPNL/Category-Icon-Vintage.png' },
  { name: 'Surrealism', image: 'https://i.ibb.co/vvcBnkm/Category-Icon-Surrealism.jpg' },
  { name: 'Mindfulness', image: 'https://i.ibb.co/smLDfzq/Category-Icon-Mindfulness.jpg' },
  { name: 'Love', image: 'https://i.ibb.co/YcwsxRH/Category-Icon-Love.jpg' },
  { name: 'Anime', image: 'https://i.ibb.co/M27s5rK/Category-Icon-Anime.jpg' },
  { name: 'Animals', image: 'https://i.ibb.co/Zc0znbq/Category-Icon-Animal.webp' },
  { name: 'Nature', image: 'https://i.ibb.co/pRXBJzv/Category-Icon-Nature.jpg' },
  { name: 'Abstract', image: 'https://i.ibb.co/0q2KJt4/Category-Icon-Abstract.png' }
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [categorySlide, setCategorySlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
    if (megaMenuOpen) setMegaMenuOpen(false)
  }

  const toggleMegaMenu = (event: React.MouseEvent) => {
    event.stopPropagation()
    setMegaMenuOpen(!megaMenuOpen)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}


      {/* Hero Section */}
      <section className="relative h-[300px] md:h-[500px] bg-gray-900 overflow-hidden">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={slide.image}
              alt={`Slide ${index + 1}`}
              layout="fill"
              objectFit="cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            <div className="container relative mx-auto px-4 py-8 md:py-12 h-full flex items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="max-w-xl space-y-2 md:space-y-4 text-white"
              >
                <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs md:text-sm text-white">
                  FOMO Alert!
                </span>
                <h2 className="text-xl md:text-2xl lg:text-4xl font-bold">
                  {slide.title}
                </h2>
                <p className="text-gray-200 text-xs md:text-sm lg:text-base">
                  {slide.description}
                </p>
                <button className="bg-primary text-white font-bold py-2 px-4 rounded-full text-xs md:text-sm lg:text-base hover:bg-primary-dark transition-colors">
                  {slide.cta}
                </button>
              </motion.div>
            </div>
          </motion.div>
        ))}
        <button
          className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 p-1 md:p-2 rounded-full text-white hover:bg-opacity-75 transition-colors"
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        >
          <ChevronLeft className="h-4 w-4 md:h-6 md:w-6" />
        </button>
        <button
          className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 p-1 md:p-2 rounded-full text-white hover:bg-opacity-75 transition-colors"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        >
          <ChevronRight className="h-4 w-4 md:h-6 md:w-6" />
        </button>
      </section>

      {/* Categories */}
      <section className="bg-gray-100 py-8 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Explore Categories</h2>
          <div className="relative">
            <div className="overflow-hidden">
              <motion.div
                className="flex"
                animate={{ x: `-${categorySlide * 12.5}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {categories.map((category) => (
                  <div key={category.name} className="flex-shrink-0 w-1/4 sm:w-1/5 md:w-1/6 lg:w-1/8 px-1 md:px-2">
                    <div className="bg-white rounded-lg p-2 shadow-md hover:shadow-lg transition-shadow">
                      <div className="h-12 w-12 sm:h-16 sm:w-16 md:h-24 md:w-24 mx-auto overflow-hidden rounded-full bg-gray-200">
                        <Image
                          src={category.image}
                          alt={category.name}
                          width={96}
                          height={96}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="mt-2 text-center text-xs md:text-sm font-medium text-gray-800">{category.name}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
            <button
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
              onClick={() => setCategorySlide((prev) => (prev > 0 ? prev - 1 : categories.length - 1))}
            >
              <ChevronLeft className="h-4 w-4 md:h-6 md:w-6 text-gray-600" />
            </button>
            <button
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
              onClick={() => setCategorySlide((prev) => (prev < categories.length - 1 ? prev + 1 : 0))}
            >
              <ChevronRight className="h-4 w-4 md:h-6 md:w-6 text-gray-600" />
            </button>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-8 md:mb-12 text-center">
            <span className="text-primary text-sm md:text-base font-semibold">Don't Miss This Week's Hottest Hits!</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mt-2">Weekly Best Sellers</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.div 
                key={i} 
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="aspect-square overflow-hidden">
                  <Image
                    src={`/placeholder.svg?height=300&width=300&text=Product${i + 1}`}
                    alt={`Product ${i + 1}`}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-gray-800 text-sm md:text-base font-medium truncate">Product Name</h3>
                  <p className="text-xs text-gray-500 mt-1">by Artist Name</p>
                  <p className="text-primary text-sm md:text-base font-bold mt-2">$99</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Artists */}
      <section className="bg-gray-100 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <span className="text-primary text-sm md:text-base font-semibold">This Week's Trendiest Art Genesist</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mt-2">Weekly Top Art Genesists</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
            <div className="md:col-span-2">
              <motion.div 
                className="bg-white rounded-lg shadow-md overflow-hidden"
                whileHover={{ scale: 1.02 }}
              >
                <div className="aspect-square relative">
                  <Image
                    src="/placeholder.svg?height=500&width=500&text=Featured+Artist"
                    alt="Featured Artist"
                    layout="fill"
                    objectFit="cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold">Featured Artist Name</h3>
                    <p className="text-sm mt-1">Specialty: Digital Art</p>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="md:col-span-3 grid grid-cols-2 gap-4 md:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div 
                  key={i} 
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="aspect-square relative">
                    <Image
                      src={`/placeholder.svg?height=300&width=300&text=Artist${i + 1}`}
                      alt={`Artist ${i + 1}`}
                      layout="fill"
                      objectFit="cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2 text-white">
                      <h3 className="text-lg font-bold">Artist Name</h3>
                      <p className="text-xs mt-1">Specialty: Illustration</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Masters */}
      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <span className="text-primary text-sm md:text-base font-semibold">Step into the Worlds of our Art Genesists</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mt-2">Meet the Masters: Inside Art Geneissance</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <motion.div 
                key={i} 
                className="bg-white rounded-lg shadow-md overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="aspect-video relative">
                  <Image
                    src={`/placeholder.svg?height=200&width=400&text=Article${i + 1}`}
                    alt={`Article ${i + 1}`}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-gray-800 text-lg font-bold">Article title</h3>
                  <p className="text-gray-600 text-sm mt-2">Meet 'Art Genesist Name'</p>
                  <button className="mt-4 text-primary font-semibold text-sm hover:underline">Read More</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Become an Artist */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-primary to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <span className="text-white text-sm md:text-base font-semibold">Found your new skill!</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-2">Become an Art Genesist</h2>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/placeholder.svg?height=500&width=1200&text=Become+an+Artist"
              alt="Background image"
              width={1200}
              height={500}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center p-6">
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Prompt.. Click.. Earn!
              </h3>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 max-w-2xl">
                Dai.Y's New Editing tool, powered with AI, makes creating your product range as easy as 1, 2, 3.
              </p>
              <motion.button 
                className="bg-white text-primary font-bold px-6 py-3 rounded-full text-sm sm:text-base md:text-lg hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Selling
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-12 md:py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <span className="text-primary text-sm md:text-base font-semibold">Hear It Straight From Our Happy Customers!</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mt-2">Instagram</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div 
                key={i} 
                className="aspect-square bg-white rounded-lg overflow-hidden shadow-md"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Image
                  src={`/placeholder.svg?height=300&width=300&text=Instagram+${i + 1}`}
                  alt={`Instagram post ${i + 1}`}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </div>
  )
}

