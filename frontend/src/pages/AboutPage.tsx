import { Link } from 'react-router-dom'
import { Globe, Store, Zap, Shield, Users, TrendingUp } from 'lucide-react'

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-600 text-cream py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Tractor Spare Parts</h1>
          <p className="text-xl text-accentLight max-w-2xl">
            Bridging the Gap Between Offline Shops and Online Shopping
          </p>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Mission Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-primary-700 mb-6">Our Mission</h2>
          <p className="text-lg text-secondary-600 leading-relaxed mb-4">
            We are revolutionizing the tractor spare parts industry by creating a seamless bridge between 
            traditional offline shops and the modern online marketplace. Our platform empowers offline spare 
            parts retailers to connect with customers digitally, expanding their reach while maintaining the 
            trust and reliability of local businesses.
          </p>
          <p className="text-lg text-secondary-600 leading-relaxed">
            By leveraging technology, we enable shops to showcase their inventory, manage orders, and grow 
            their business without losing the personal touch that customers value.
          </p>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-primary-700 mb-8">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-cream border border-primary-100 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Store className="text-accent mr-3" size={32} />
                <h3 className="text-xl font-bold text-primary-700">Shop Directory</h3>
              </div>
              <p className="text-secondary-600">
                Connect offline shops to an online platform, making it easy for customers to find and purchase 
                spare parts from local retailers.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-cream border border-primary-100 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Globe className="text-accent mr-3" size={32} />
                <h3 className="text-xl font-bold text-primary-700">Global Reach</h3>
              </div>
              <p className="text-secondary-600">
                Expand your market beyond local boundaries. Reach customers nationwide who are looking for 
                quality tractor spare parts online.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-cream border border-primary-100 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Zap className="text-accent mr-3" size={32} />
                <h3 className="text-xl font-bold text-primary-700">Easy Integration</h3>
              </div>
              <p className="text-secondary-600">
                Seamlessly integrate your offline inventory with our online system. List products, manage stock, 
                and process orders effortlessly.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-cream border border-primary-100 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Shield className="text-accent mr-3" size={32} />
                <h3 className="text-xl font-bold text-primary-700">Quality Assurance</h3>
              </div>
              <p className="text-secondary-600">
                We verify all parts and sellers to ensure customers receive only genuine, high-quality 
                tractor spare parts.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-cream border border-primary-100 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Users className="text-accent mr-3" size={32} />
                <h3 className="text-xl font-bold text-primary-700">Community Focus</h3>
              </div>
              <p className="text-secondary-600">
                Support local businesses while providing customers with convenient online shopping. We believe 
                in community growth.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-cream border border-primary-100 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <TrendingUp className="text-accent mr-3" size={32} />
                <h3 className="text-xl font-bold text-primary-700">Business Growth</h3>
              </div>
              <p className="text-secondary-600">
                Increase your sales and profitability by tapping into the growing online market for 
                agricultural spare parts.
              </p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-primary-700 mb-8">How Our Platform Works</h2>
          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold text-lg">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-700 mb-2">Register Your Shop</h3>
                <p className="text-secondary-600">
                  Local spare parts shops register on our platform and create their seller account with 
                  product listings and inventory information.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold text-lg">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-700 mb-2">List Your Inventory</h3>
                <p className="text-secondary-600">
                  Showcase your tractor spare parts inventory online. Customers can browse and search for 
                  parts they need from your shop.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold text-lg">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-700 mb-2">Receive Online Orders</h3>
                <p className="text-secondary-600">
                  Customers from across the country order spare parts online. You receive orders through our 
                  platform and fulfill them as usual.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold text-lg">
                  4
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-700 mb-2">Grow Your Business</h3>
                <p className="text-secondary-600">
                  Increase sales by reaching new customers online while maintaining your offline presence. 
                  Win-win for everyone!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Value Proposition */}
        <div className="bg-gradient-to-r from-primary-50 to-cream border border-primary-100 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-primary-700 mb-6">Why Offline Shops Matter</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-primary-600 mb-3">For Customers:</h4>
              <ul className="space-y-2 text-secondary-600">
                <li>✓ Access to trusted local retailers</li>
                <li>✓ Quality assurance from established shops</li>
                <li>✓ Expert advice and support</li>
                <li>✓ Genuine spare parts guaranteed</li>
                <li>✓ Convenient online browsing and ordering</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold text-primary-600 mb-3">For Retailers:</h4>
              <ul className="space-y-2 text-secondary-600">
                <li>✓ Expand market reach nationally</li>
                <li>✓ Increase sales without major investment</li>
                <li>✓ Maintain local shop identity</li>
                <li>✓ Easy-to-use platform</li>
                <li>✓ Support and community backing</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-primary-700 mb-6">Ready to Join Us?</h2>
          <p className="text-lg text-secondary-600 mb-8 max-w-2xl mx-auto">
            Whether you're a customer looking for quality spare parts or a retailer wanting to expand online, 
            we're here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/products" 
              className="px-8 py-3 bg-accent text-white rounded-full font-semibold hover:bg-accentDark transition"
            >
              Browse Spare Parts
            </Link>
            <a 
              href="mailto:agrokart01@gmail.com" 
              className="px-8 py-3 bg-primary-600 text-white rounded-full font-semibold hover:bg-primary-700 transition"
            >
              Partner With Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
