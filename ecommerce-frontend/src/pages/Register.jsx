import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Register() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    phone: '',
    address: ''
  })
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { success, error } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await register(form)
      success('Đăng ký thành công')
      navigate('/', { replace: true })
    } catch (e) {
      error(e.message)
    } finally {
      setLoading(false)
    }
  }

  const input = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-sm text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        required
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="w-full border rounded-lg px-3 py-2"
        placeholder={placeholder}
      />
    </div>
  )

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Đăng ký</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {input('fullName', 'Họ và tên')}
          {input('email', 'Email', 'email')}
          {input('username', 'Tên đăng nhập')}
          {input('password', 'Mật khẩu', 'password')}
          {input('phone', 'Số điện thoại', 'tel')}
          {input('address', 'Địa chỉ')}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700 disabled:opacity-60"
          >
            {loading ? 'Đang xử lý...' : 'Đăng ký'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          Đã có tài khoản?{' '}
          <Link to="/login" className="text-primary-600 hover:underline">
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  )
}