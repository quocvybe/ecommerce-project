import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary-600">
          ShopOnline
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link to="/" className="text-gray-700 hover:text-primary-600">
            Trang chủ
          </Link>

          {isAuthenticated && (
            <Link to="/cart" className="relative text-gray-700 hover:text-primary-600">
              Giỏ hàng
              {count > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-1.5">
                  {count}
                </span>
              )}
            </Link>
          )}

          {isAuthenticated && (
            <Link to="/orders" className="text-gray-700 hover:text-primary-600">
              Đơn hàng
            </Link>
          )}

          {isAdmin && (
            <Link to="/admin" className="text-gray-700 hover:text-primary-600">
              Quản trị
            </Link>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link to="/profile" className="text-gray-700 hover:text-primary-600">
                {user?.fullName || user?.username}
              </Link>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3 py-1.5 rounded-lg text-primary-600 hover:bg-primary-50"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                className="px-3 py-1.5 rounded-lg bg-primary-600 text-white hover:bg-primary-700"
              >
                Đăng ký
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}