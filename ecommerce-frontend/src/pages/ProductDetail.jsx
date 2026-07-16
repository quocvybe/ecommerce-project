import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { productAPI } from '../api'
import Loading from '../components/Loading'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../context/AuthContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)

  const { addToCart } = useCart()
  const { success, error } = useToast()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    setLoading(true)
    productAPI
      .getProduct(id)
      .then(setProduct)
      .catch((e) => error(e.message))
      .finally(() => setLoading(false))
  }, [id, error])

  const handleAdd = async () => {
    if (!isAuthenticated) {
      error('Vui lòng đăng nhập để mua hàng')
      navigate('/login')
      return
    }
    try {
      await addToCart(product.id, qty)
      success('Đã thêm vào giỏ hàng')
    } catch (e) {
      error(e.message)
    }
  }

  if (loading) return <Loading />
  if (!product) return <p className="text-center py-16 text-gray-500">Không tìm thấy sản phẩm.</p>

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-sm p-6 grid md:grid-cols-2 gap-8">
        <img
          src={product.image || 'https://via.placeholder.com/400'}
          alt={product.name}
          className="w-full h-96 object-cover rounded-lg"
        />
        <div className="flex flex-col">
          <span className="text-sm text-gray-400">{product.categoryName}</span>
          <h1 className="text-2xl font-bold text-gray-800 mt-1">{product.name}</h1>
          <div className="text-sm text-gray-400 mt-1">Thương hiệu: {product.brand}</div>
          <div className="text-2xl font-bold text-primary-600 mt-4">
            {formatPrice(product.price)}
          </div>
          <p className="text-gray-600 mt-4 whitespace-pre-line">{product.description}</p>
          <div className="text-sm text-gray-500 mt-2">Còn lại: {product.quantity}</div>

          <div className="flex items-center gap-3 mt-6">
            <input
              type="number"
              min="1"
              max={product.quantity}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="border rounded-lg px-3 py-2 w-20"
            />
            <button
              onClick={handleAdd}
              disabled={product.quantity <= 0}
              className="flex-1 bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700 disabled:bg-gray-300"
            >
              {product.quantity > 0 ? 'Thêm vào giỏ hàng' : 'Hết hàng'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}