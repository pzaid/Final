import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Star, ShoppingCart, ArrowLeft, Check, Truck, Shield } from 'lucide-react'
import { sampleProducts } from '../data/sampleProducts'
import { useCart } from '../context/CartContext'
import { Product } from '../types/index'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState<string>('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const foundProduct = sampleProducts.find(p => p._id === id)
    if (foundProduct) {
      setProduct(foundProduct)
      setSelectedImage(foundProduct.images[0])
    }
  }, [id])

  if (!product) {
    return (
      <div className="container-custom py-12 text-center">
        <h2 className="text-2xl font-bold mb-4 text-primary-700">Product not found</h2>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Back to Products
        </button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.images[0]
    })
    // Optional: Show success message
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="container-custom py-8">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-secondary-500 hover:text-accent mb-6 transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-cream rounded-xl border border-primary-100 overflow-hidden p-4 flex items-center justify-center">
            <img 
              src={selectedImage || '/placeholder.jpg'} 
              alt={product.name} 
              className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(img)}
                  className={`aspect-square rounded-lg border overflow-hidden p-2 ${
                    selectedImage === img ? 'border-accent ring-2 ring-accentLight' : 'border-primary-100 hover:border-accent'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-2">
            <span className="text-sm text-accent font-semibold tracking-wider uppercase">
              {product.category}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-primary-700 mb-4">
            {product.name}
          </h1>

          <div className="flex items-center mb-6">
            <div className="flex text-accent mr-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
            <span className="text-secondary-500 text-sm">(No reviews yet)</span>
            <span className="mx-4 text-primary-300">|</span>
            <span className={`text-sm font-medium px-2.5 py-0.5 rounded ${
              product.availabilityStatus === 'In Stock' ? 'bg-green-100 text-green-800' :
              product.availabilityStatus === 'Low Stock' ? 'bg-warning text-white' :
              'bg-error text-white'
            }`}>
              {product.availabilityStatus}
            </span>
          </div>

          <div className="mb-6">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-accent">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-secondary-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="text-sm font-bold text-white bg-accent px-2 py-1 rounded">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-secondary-500 mt-1">Inclusive of all taxes</p>
          </div>

          <div className="prose prose-sm text-secondary-600 mb-8">
            <p>{product.description}</p>
          </div>

          {/* Specifications */}
          <div className="bg-cream rounded-xl p-6 mb-8 border border-primary-100">
            <h3 className="font-semibold text-primary-700 mb-4">Specifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 text-sm">
              <div className="flex justify-between border-b border-primary-200 pb-2">
                <span className="text-secondary-500">Part Number</span>
                <span className="font-medium text-primary-700">{product.partNumber}</span>
              </div>
              <div className="flex justify-between border-b border-primary-200 pb-2">
                <span className="text-secondary-500">Brand</span>
                <span className="font-medium text-primary-700">{product.brand}</span>
              </div>
              {product.specifications.material && (
                <div className="flex justify-between border-b border-primary-200 pb-2">
                  <span className="text-secondary-500">Material</span>
                  <span className="font-medium text-primary-700">{product.specifications.material}</span>
                </div>
              )}
              {product.specifications.weight && (
                <div className="flex justify-between border-b border-primary-200 pb-2">
                  <span className="text-secondary-500">Weight</span>
                  <span className="font-medium text-primary-700">{product.specifications.weight}</span>
                </div>
              )}
              {product.specifications.warranty && (
                <div className="flex justify-between border-b border-primary-200 pb-2">
                  <span className="text-secondary-500">Warranty</span>
                  <span className="font-medium text-primary-700">{product.specifications.warranty}</span>
                </div>
              )}
            </div>
          </div>

          {/* Compatible Models */}
          {product.compatibleModels && product.compatibleModels.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold text-primary-700 mb-3">Compatible Models</h3>
              <div className="flex flex-wrap gap-2">
                {product.compatibleModels.map((model, idx) => (
                  <span key={idx} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                    {model}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 border-t border-primary-200 pt-6">
            <div className="flex items-center border border-primary-300 rounded-lg w-max bg-cream">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-secondary-600 hover:bg-primary-50 transition"
              >
                -
              </button>
              <span className="px-4 py-2 font-medium text-secondary-600 border-x border-primary-300 min-w-[3rem] text-center">
                {quantity}
              </span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-secondary-600 hover:bg-primary-50 transition"
              >
                +
              </button>
            </div>
            
            <button
              onClick={handleAddToCart}
              disabled={product.availabilityStatus === 'Out of Stock'}
              className="flex-1 btn-primary flex items-center justify-center gap-2 py-3 text-lg"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>

          {/* Features/Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-primary-200">
            <div className="flex items-center gap-3 text-sm text-secondary-600">
              <Truck className="text-accent" size={20} />
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-secondary-600">
              <Shield className="text-accent" size={20} />
              <span>Genuine Parts</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-secondary-600">
              <Check className="text-accent" size={20} />
              <span>Quality Assured</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
