import { Link } from 'react-router-dom'
import { ShoppingCart, Menu, X, Search, User } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productsDropdown, setProductsDropdown] = useState(false)
  const { getItemCount } = useCart()

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-primary-700 text-white py-2 text-sm">
        <div className="container-custom flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+919921910768" className="hover:text-accent transition flex items-center gap-2">
              <span>📞 +91-9921910768</span>
            </a>
            <a href="mailto:tractorking01@gmail.com" className="hover:text-accent transition flex items-center gap-2">
              <span>✉️ tractorking01@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:text-accent transition">
              📋 MY ORDER
            </button>
            <span className="text-primary-500">|</span>
            <button className="hover:text-accent transition">
              📦 BULK ENQUIRY
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-cream border-b border-primary-100">
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
          {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-cream font-bold text-xl">
                TP
              </div>
              <span className="hidden sm:inline font-bold text-xl text-primary-600">
                Tractor Parts
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-secondary-500 hover:text-accent font-medium transition">
                Home
              </Link>
              <div 
                className="relative group"
                onMouseEnter={() => setProductsDropdown(true)}
                onMouseLeave={() => setProductsDropdown(false)}
              >
                <Link to="/products" className="text-secondary-500 hover:text-accent font-medium transition flex items-center gap-1">
                  Order Tractor Parts <span>▼</span>
                </Link>
                {productsDropdown && (
                  <div className="absolute left-0 mt-0 w-48 bg-cream border border-primary-100 rounded-lg shadow-lg z-50">
                    <div className="py-2">
                      <Link to="/products?category=Engine Parts" className="block px-4 py-2 hover:bg-primary-50 hover:text-primary-600">
                        Engine Parts
                      </Link>
                      <Link to="/products?category=Transmission" className="block px-4 py-2 hover:bg-primary-50 hover:text-primary-600">
                        Transmission
                      </Link>
                      <Link to="/products?category=Hydraulics" className="block px-4 py-2 hover:bg-primary-50 hover:text-primary-600">
                        Hydraulics
                      </Link>
                      <Link to="/products?category=Electrical" className="block px-4 py-2 hover:bg-primary-50 hover:text-primary-600">
                        Electrical
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              <Link to="/about" className="text-secondary-500 hover:text-accent font-medium transition">
                About Us
              </Link>
              <Link to="/contact" className="text-secondary-500 hover:text-accent font-medium transition">
                Contact
              </Link>
              <a href="#login" className="text-secondary-500 hover:text-accent font-medium transition">
                Login
              </a>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-primary-50 rounded-lg transition hidden sm:block">
                <User size={20} className="text-secondary-500" />
              </button>

              <Link to="/cart" className="relative p-2 hover:bg-primary-50 rounded-lg transition">
                <ShoppingCart size={20} className="text-secondary-500" />
                {getItemCount() > 0 && (
                  <span className="absolute top-0 right-0 bg-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {getItemCount()}
                  </span>
                )}
              </Link>

              <button className="px-4 py-2 bg-accent text-white rounded-full font-medium hover:bg-accentDark transition hidden sm:block">
                Contact Us
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 hover:bg-primary-50 rounded-lg transition"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X size={20} className="text-secondary-500" />
                ) : (
                  <Menu size={20} className="text-secondary-500" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-primary-100 py-4 space-y-2">
              <Link
                to="/"
                className="block px-4 py-2 text-secondary-500 hover:bg-primary-50 rounded font-medium transition"
              >
                Home
              </Link>
              <Link
                to="/products"
                className="block px-4 py-2 text-secondary-500 hover:bg-primary-50 rounded font-medium transition"
              >
                Order Tractor Parts
              </Link>
              <Link
                to="/about"
                className="block px-4 py-2 text-secondary-500 hover:bg-primary-50 rounded font-medium transition"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="block px-4 py-2 text-secondary-500 hover:bg-primary-50 rounded font-medium transition"
              >
                Contact
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}

