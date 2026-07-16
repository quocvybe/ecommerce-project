import { useEffect, useState } from 'react'
import { adminAPI } from '../../api'
import Loading from '../../components/Loading'
import { formatPrice, formatDate, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../../utils/format'
import { useToast } from '../../context/ToastContext'

const STATUSES = ['PENDING', 'SHIPPING', 'DELIVERED', 'CANCELLED']

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const { success, error } = useToast()

  const load = () => {
    adminAPI
      .getAllOrders()
      .then(setOrders)
      .catch((e) => error(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const changeStatus = async (id, status) => {
    try {
      await adminAPI.updateOrderStatus(id, { status })
      success('Cập nhật trạng thái thành công')
      load()
    } catch (e) {
      error(e.message)
    }
  }

  if (loading) return <Loading />

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Quản lý đơn hàng</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex flex-wrap justify-between items-center mb-3 gap-2">
              <div>
                <span className="font-semibold text-gray-800">Đơn #{o.id}</span>
                <span className="text-sm text-gray-400 ml-3">Khách: {o.username}</span>
                <span className="text-sm text-gray-400 ml-3">{formatDate(o.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    ORDER_STATUS_COLORS[o.status] || 'bg-gray-100'
                  }`}
                >
                  {ORDER_STATUS_LABELS[o.status] || o.status}
                </span>
                <select
                  value={o.status}
                  onChange={(e) => changeStatus(o.id, e.target.value)}
                  className="border rounded-lg px-2 py-1 text-sm"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {ORDER_STATUS_LABELS[s]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-1 text-sm text-gray-600">
              {o.items?.map((it) => (
                <div key={it.id} className="flex justify-between">
                  <span>{it.productName} x{it.quantity}</span>
                  <span>{formatPrice(it.subtotal)}</span>
                </div>
              ))}
            </div>
            <div className="border-t mt-3 pt-3 flex justify-between text-sm">
              <span className="text-gray-500">
                {o.receiverName} • {o.phone} • {o.address}
              </span>
              <span className="font-semibold text-primary-600">{formatPrice(o.totalPrice)}</span>
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <p className="text-center text-gray-500 py-16">Chưa có đơn hàng nào.</p>
        )}
      </div>
    </div>
  )
}