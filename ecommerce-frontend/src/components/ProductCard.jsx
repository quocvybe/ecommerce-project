import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/format'

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image || 'https://via.placeholder.com/400'}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-gray-400 mb-1">{product.categoryName}</span>
        <Link
          to={`/products/${product.id}`}
          className="font-medium text-gray-800 hover:text-primary-600 line-clamp-2"
        >
          {product.name}
        </Link>
        <div className="mt-1 text-xs text-gray-400">{product.brand}</div>
        <div className="mt-2 text-lg font-bold text-primary-600">
          {formatPrice(product.price)}
        </div>
        <div className="mt-1 text-xs text-gray-400">
          Còn lại: {product.quantity}
        </div>
        <button
          onClick={() => onAddToCart?.(product)}
          disabled={product.quantity <= 0}
          className="mt-3 w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          {product.quantity > 0 ? 'Thêm vào giỏ' : 'Hết hàng'}
        </button>
      </div>
    </div>
  )
}