import { useEffect, useState, useCallback } from 'react'
import { productAPI, categoryAPI } from '../api'
import ProductCard from '../components/ProductCard'
import Loading from '../components/Loading'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    keyword: '',
    categoryId: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'createdAt',
    sortDir: 'desc',
    page: 0,
    size: 12
  })
  const [totalPages, setTotalPages] = useState(0)

  const { addToCart } = useCart()
  const { success, error } = useToast()
  const { isAuthenticated } = useAuth()

  const loadProducts = useCallback(async () => {
    setLoading(true)
    try {
      const params = {
        keyword: filters.keyword || undefined,
        categoryId: filters.categoryId || undefined,
        minPrice: filters.minPrice || undefined,
        maxPrice: filters.maxPrice || undefined,
        sortBy: filters.sortBy,
        sortDir: filters.sortDir,
        page: filters.page,
        size: filters.size
      }
      const data = await productAPI.getProducts(params)
      setProducts(data.content || [])
      setTotalPages(data.totalPages || 0)
    } catch (e) {
      error(e.message)
    } finally {
      setLoading(false)
    }
  }, [filters, error])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  useEffect(() => {
    categoryAPI
      .getCategories()
      .then(setCategories)
      .catch(() => {})
  }, [])

  const handleAdd = async (product) => {
    if (!isAuthenticated) {
      error('Vui lòng đăng nhập để thêm vào giỏ hàng')
      return
    }
    try {
      await addToCart(product.id, 1)
      success(`Đã thêm "${product.name}" vào giỏ`)
    } catch (e) {
      error(e.message)
    }
  }

  const updateFilter = (patch) => setFilters((f) => ({ ...f, ...patch, page: 0 }))

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 grid grid-cols-1 md:grid-cols-5 gap-3">
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={filters.keyword}
          onChange={(e) => updateFilter({ keyword: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
        />
        <select
          value={filters.categoryId}
          onChange={(e) => updateFilter({ categoryId: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Giá từ"
          value={filters.minPrice}
          onChange={(e) => updateFilter({ minPrice: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
        />
        <input
          type="number"
          placeholder="Giá đến"
          value={filters.maxPrice}
          onChange={(e) => updateFilter({ maxPrice: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
        />
        <select
          value={`${filters.sortBy}-${filters.sortDir}`}
          onChange={(e) => {
            const [sortBy, sortDir] = e.target.value.split('-')
            updateFilter({ sortBy, sortDir })
          }}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="createdAt-desc">Mới nhất</option>
          <option value="price-asc">Giá tăng dần</option>
          <option value="price-desc">Giá giảm dần</option>
          <option value="name-asc">Tên A-Z</option>
        </select>
      </div>

      {loading ? (
        <Loading />
      ) : products.length === 0 ? (
        <p className="text-center text-gray-500 py-16">Không tìm thấy sản phẩm nào.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={handleAdd} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                disabled={filters.page === 0}
                onClick={() => setFilters((f) => ({ ...f, page: f.page - 1 }))}
                className="px-3 py-1.5 rounded-lg border disabled:opacity-40"
              >
                Trước
              </button>
              <span className="px-3 py-1.5 text-sm text-gray-600">
                Trang {filters.page + 1} / {totalPages}
              </span>
              <button
                disabled={filters.page + 1 >= totalPages}
                onClick={() => setFilters((f) => ({ ...f, page: f.page + 1 }))}
                className="px-3 py-1.5 rounded-lg border disabled:opacity-40"
              >
                Sau
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}