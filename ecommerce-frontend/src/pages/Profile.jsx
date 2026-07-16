import { useEffect, useState } from 'react'
import { userAPI } from '../api'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import Loading from '../components/Loading'

export default function Profile() {
  const { user, refreshProfile } = useAuth()
  const { success, error } = useToast()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    userAPI
      .getProfile()
      .then((p) => setForm({
        fullName: p.fullName || '',
        email: p.email || '',
        phone: p.phone || '',
        address: p.address || ''
      }))
      .catch((e) => error(e.message))
      .finally(() => setLoading(false))
  }, [error])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await userAPI.updateProfile(form)
      await refreshProfile()
      success('Cập nhật thành công')
    } catch (e) {
      error(e.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loading />

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Thông tin cá nhân</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Họ và tên</label>
            <input
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Số điện thoại</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Địa chỉ</label>
            <textarea
              rows="3"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div className="text-sm text-gray-400">
            Tài khoản: <span className="font-medium">{user?.username}</span> ({user?.role})
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700 disabled:opacity-60"
          >
            {saving ? 'Đang lưu...' : 'Cập nhật'}
          </button>
        </form>
      </div>
    </div>
  )
}