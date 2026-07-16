import { useEffect, useState } from 'react'
import { adminAPI } from '../../api'
import Loading from '../../components/Loading'
import { formatPrice } from '../../utils/format'
import { useToast } from '../../context/ToastContext'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const { error } = useToast()

  useEffect(() => {
    adminAPI
      .getDashboard()
      .then(setStats)
      .catch((e) => error(e.message))
  }, [error])

  if (!stats) return <Loading />

  const cards = [
    { label: 'Tổng sản phẩm', value: stats.totalProducts, color: 'bg-blue-500' },
    { label: 'Tổng người dùng', value: stats.totalUsers, color: 'bg-purple-500' },
    { label: 'Tổng đơn hàng', value: stats.totalOrders, color: 'bg-amber-500' },
    { label: 'Doanh thu', value: formatPrice(stats.totalRevenue), color: 'bg-green-500' }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Bảng điều khiển</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className={`${c.color} rounded-xl p-6 text-white`}>
            <div className="text-sm opacity-90">{c.label}</div>
            <div className="text-3xl font-bold mt-2">{c.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}