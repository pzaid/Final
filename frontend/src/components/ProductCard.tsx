import { Star, ShoppingCart, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Product } from '../types/index.ts'

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock':
        return 'badge-success'
      case 'Low Stock':
        return 'badge-warning'
      default:
        return 'badge-error'
    }
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="bg-cream border border-primary-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image */}
      <Link to={`/products/${product._id}`} className="relative overflow-hidden bg-primary-50 h-48 block">
        <img
          src={product.images?.[0] || '/placeholder.jpg'}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform"
        />
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded text-sm font-bold">
            -{discount}%
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-secondary-500 mb-1">{product.partNumber}</p>
        <Link
          to={`/products/${product._id}`}
          className="font-semibold text-primary-600 hover:text-accent line-clamp-2"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="flex items-center mt-2 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">(0 reviews)</span>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-bold text-accent">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-secondary-500 line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>

        {/* Status */}
        <div className="mb-3">
          <span className={`text-xs ${getStatusColor(product.availabilityStatus)}`}>
            {product.availabilityStatus}
          </span>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <button
            onClick={() => onAddToCart?.(product)}
            className="flex-1 btn-primary flex items-center justify-center space-x-1 text-sm"
            disabled={product.availabilityStatus === 'Out of Stock'}
          >
            <ShoppingCart size={16} />
            <span>Add</span>
          </button>
          <button className="flex-1 btn-outline flex items-center justify-center text-sm">
            <Heart size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
