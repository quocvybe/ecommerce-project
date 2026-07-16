import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { orderAPI, userAPI } from '../api'
import { formatPrice } from '../utils/format'
import Loading from '../components/Loading'

export default function Checkout() {
  const { cart, clearLocalCart } = useCart()
  const { user, refreshProfile } = useAuth()
  const { success, error } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    receiverName: user?.fullName || '',
    phone: '',
    address: ''
  })
  const [loading, setLoading] = useState(false)

  if (!cart) return <Loading />

  const items = cart.items || []
  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-gray-500">
        Giỏ hàng trống, không thể thanh toán.
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const order = await orderAPI.createOrder(form)
      clearLocalCart()
      success('Đặt hàng thành công!')
      navigate('/orders')
    } catch (e) {
      error(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Thanh toán</h1>
      <div className="grid md:grid-cols-5 gap-6">
        <form onSubmit={handleSubmit} className="md:col-span-3 bg-white rounded-xl shadow-sm p-6 space-y-4">
          <h2 className="font-semibold text-gray-700">Thông tin giao hàng</h2>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Người nhận</label>
            <input
              required
              value={form.receiverName}
              onChange={(e) => setForm({ ...form, receiverName: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Số điện thoại</label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Địa chỉ</label>
            <textarea
              required
              rows="3"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700 disabled:opacity-60"
          >
            {loading ? 'Đang xử lý...' : 'Xác nhận đặt hàng'}
          </button>
        </form>

        <div className="md:col-span-2 bg-white rounded-xl shadow-sm p-6 h-fit">
          <h2 className="font-semibold text-gray-700 mb-4">Đơn hàng</h2>
          <div className="space-y-2 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-gray-600 line-clamp-1">{item.productName} x{item.quantity}</span>
                <span>{formatPrice(item.subtotal)}</span>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 flex justify-between font-bold">
            <span>Tổng cộng</span>
            <span className="text-primary-600">{formatPrice(cart.totalPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}