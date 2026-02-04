import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary-700 text-cream mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">Tractor Spare Parts</h3>
            <p className="text-primary-100 text-sm mb-4">
              Premium quality tractor spare parts for all major brands and models.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-accent transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-accent transition">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-100">
              <li>
                <Link to="/" className="hover:text-accent transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-accent transition">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-accent">Contact Info</h4>
            <div className="space-y-3 text-sm text-primary-100">
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>info@tractorparts.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="mt-1" />
                <span>123 Main Street, City, State 12345</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-4 text-accent">Newsletter</h4>
            <p className="text-sm text-primary-100 mb-3">
              Subscribe to get updates on new products
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 text-sm text-secondary-500 rounded-l"
              />
              <button className="bg-accent px-3 py-2 rounded-r hover:bg-accentDark transition text-secondary-700 font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-600 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-200">
          <p>&copy; 2026 Tractor Spare Parts. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary-500 transition">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
