import { useEffect, useState } from 'react'
import { orderAPI } from '../api'
import Loading from '../components/Loading'
import { formatPrice, formatDate, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../utils/format'
import { useToast } from '../context/ToastContext'

export default function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const { error } = useToast()

  useEffect(() => {
    orderAPI
      .getMyOrders()
      .then(setOrders)
      .catch((e) => error(e.message))
      .finally(() => setLoading(false))
  }, [error])

  if (loading) return <Loading />

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-gray-500">
        Bạn chưa có đơn hàng nào.
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Đơn hàng của tôi</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex justify-between items-center mb-3">
              <div>
                <span className="font-semibold text-gray-800">Đơn #{o.id}</span>
                <span className="text-sm text-gray-400 ml-3">{formatDate(o.createdAt)}</span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  ORDER_STATUS_COLORS[o.status] || 'bg-gray-100'
                }`}
              >
                {ORDER_STATUS_LABELS[o.status] || o.status}
              </span>
            </div>
            <div className="space-y-1 text-sm text-gray-600">
              {o.items?.map((it) => (
                <div key={it.id} className="flex justify-between">
                  <span>{it.productName} x{it.quantity}</span>
                  <span>{formatPrice(it.subtotal)}</span>
                </div>
              ))}
            </div>
            <div className="border-t mt-3 pt-3 flex justify-between font-semibold">
              <span>Tổng cộng</span>
              <span className="text-primary-600">{formatPrice(o.totalPrice)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}