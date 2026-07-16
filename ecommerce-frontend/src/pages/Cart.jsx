import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice } from '../utils/format'
import Loading from '../components/Loading'

export default function Cart() {
  const { cart, updateCartItem, removeCartItem } = useCart()
  const { success, error } = useToast()
  const navigate = useNavigate()

  if (!cart) return <Loading />

  const items = cart.items || []

  const handleQty = async (item, qty) => {
    if (qty < 1) return
    try {
      await updateCartItem(item.productId, qty)
    } catch (e) {
      error(e.message)
    }
  }

  const handleRemove = async (item) => {
    try {
      await removeCartItem(item.productId)
      success('Đã xóa khỏi giỏ hàng')
    } catch (e) {
      error(e.message)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 mb-4">Giỏ hàng của bạn đang trống.</p>
        <button
          onClick={() => navigate('/')}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          Tiếp tục mua sắm
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Giỏ hàng</h1>
      <div className="bg-white rounded-xl shadow-sm divide-y">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-4">
            <img
              src={item.productImage || 'https://via.placeholder.com/100'}
              alt={item.productName}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-800">{item.productName}</div>
              <div className="text-sm text-gray-400">{formatPrice(item.price)}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleQty(item, item.quantity - 1)}
                className="w-8 h-8 rounded-lg border"
              >
                -
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                onClick={() => handleQty(item, item.quantity + 1)}
                className="w-8 h-8 rounded-lg border"
              >
                +
              </button>
            </div>
            <div className="w-28 text-right font-semibold text-primary-600">
              {formatPrice(item.subtotal)}
            </div>
            <button
              onClick={() => handleRemove(item)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Xóa
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => navigate('/')}
          className="text-primary-600 hover:underline"
        >
          Tiếp tục mua sắm
        </button>
        <div className="text-right">
          <div className="text-gray-500 text-sm">Tổng cộng ({cart.totalItems} sản phẩm)</div>
          <div className="text-2xl font-bold text-primary-600">
            {formatPrice(cart.totalPrice)}
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="mt-3 bg-primary-600 text-white px-6 py-2.5 rounded-lg hover:bg-primary-700"
          >
            Thanh toán
          </button>
        </div>
      </div>
    </div>
  )
}