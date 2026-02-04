import { useState } from 'react'
import { Star, Search, Globe, Zap, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sampleProducts } from '../data/sampleProducts'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import type { CartItem } from '../types/index'

export default function HomePage() {
  const { addItem } = useCart()
  const { addToast } = useToast()
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('All Models')

  // Get unique brands
  const brands = Array.from(new Set(sampleProducts.map(p => p.manufacturer)))

  const handleAddToCart = (product: typeof sampleProducts[0]) => {
    const cartItem: CartItem = {
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0],
    }
    addItem(cartItem)
    addToast(`${product.name} added to cart!`, 'success')
  }

  const handleImageError = (productId: string) => {
    setImageErrors(prev => ({
      ...prev,
      [productId]: true
    }))
  }

  const filteredProducts = sampleProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBrand = selectedBrand === 'All Models' || product.manufacturer === selectedBrand
    return matchesSearch && matchesBrand
  })

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-primary-600 text-cream py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
              Quality Tractor Spare Parts Online
            </h1>
            <p className="text-xl md:text-2xl mb-6 text-accentLight">
              Connecting Offline Shops with Online Shoppers
            </p>
            <p className="text-lg mb-8 text-primary-100 leading-relaxed">
              We bridge the gap between local spare parts retailers and customers nationwide. Access genuine, 
              quality tractor parts from trusted offline shops through our convenient online platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/products" 
                className="px-8 py-3 bg-accent text-white rounded-full font-semibold hover:bg-accentDark transition inline-block text-center"
              >
                Shop Now
              </Link>
              <Link 
                to="/about" 
                className="px-8 py-3 bg-white text-primary-700 rounded-full font-semibold hover:bg-cream transition inline-block text-center"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-cream py-16 border-b border-primary-100">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-primary-700 mb-12 text-center">Why Choose Our Platform?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-primary-100 rounded-lg p-6">
              <Globe className="text-accent mb-4" size={40} />
              <h3 className="text-xl font-bold text-primary-700 mb-3">Connect Online & Offline</h3>
              <p className="text-secondary-600">
                Experience the best of both worlds. Shop from trusted local retailers with the convenience 
                of online shopping.
              </p>
            </div>
            <div className="bg-white border border-primary-100 rounded-lg p-6">
              <Shield className="text-accent mb-4" size={40} />
              <h3 className="text-xl font-bold text-primary-700 mb-3">Genuine Quality Parts</h3>
              <p className="text-secondary-600">
                All spare parts are verified and sourced from reliable offline shops with years of 
                experience in the industry.
              </p>
            </div>
            <div className="bg-white border border-primary-100 rounded-lg p-6">
              <Zap className="text-accent mb-4" size={40} />
              <h3 className="text-xl font-bold text-primary-700 mb-3">Fast & Easy Ordering</h3>
              <p className="text-secondary-600">
                Browse, compare, and order tractor spare parts with just a few clicks. Fast delivery 
                to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-cream py-8 border-b border-primary-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {/* Brand Dropdown */}
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-white font-medium text-secondary-500"
            >
              <option value="All Models">All Models</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>

            {/* Category Dropdown */}
            <select className="px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-white font-medium text-secondary-500">
              <option>All Models</option>
              <option>Engine Parts</option>
              <option>Transmission</option>
              <option>Hydraulics</option>
              <option>Electrical</option>
            </select>

            {/* Search Box */}
            <input
              type="text"
              placeholder="Search by Product Title"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-secondary-500"
            />

            {/* Search & Reset Buttons */}
            <div className="flex gap-2">
              <button className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-700 transition flex items-center justify-center gap-2">
                <Search size={18} />
                Search
              </button>
              <button className="px-6 py-3 bg-accent text-white rounded-full font-semibold hover:bg-accentDark transition">
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div
              key={product._id}
              className="bg-cream border border-primary-100 rounded-lg overflow-hidden hover:shadow-xl transition"
            >
              {/* Product Image */}
              <div className="relative w-full h-64 bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden flex items-center justify-center">
                {!imageErrors[product._id] ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    onError={() => handleImageError(product._id)}
                  />
                ) : (
                  <div className="text-center text-secondary-500">
                    <div className="text-5xl mb-2">📦</div>
                    <p className="text-sm font-semibold">{product.name}</p>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                {/* Name */}
                <h3 className="font-bold text-lg mb-2 line-clamp-2 text-primary-700">{product.name}</h3>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-xs text-secondary-500 ml-2">(24 reviews)</span>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-accent">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-secondary-400 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Buy Now Button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={product.availabilityStatus === 'Out of Stock'}
                  className={`w-full py-2 rounded-lg font-semibold transition ${
                    product.availabilityStatus === 'Out of Stock'
                      ? 'bg-primary-200 text-primary-500 cursor-not-allowed'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-secondary-500 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

