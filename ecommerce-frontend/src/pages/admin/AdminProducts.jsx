import { useEffect, useState, useCallback } from 'react'
import { productAPI, categoryAPI } from '../../api'
import Modal from '../../components/Modal'
import ConfirmDialog from '../../components/ConfirmDialog'
import Loading from '../../components/Loading'
import { formatPrice } from '../../utils/format'
import { useToast } from '../../context/ToastContext'

const emptyForm = {
  name: '',
  description: '',
  price: '',
  quantity: '',
  image: '',
  brand: '',
  categoryId: ''
}

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const { success, error } = useToast()

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const data = await productAPI.getProducts({ page: 0, size: 100 })
      setProducts(data.content || [])
    } catch (e) {
      error(e.message)
    } finally {
      setLoading(false)
    }
  }, [error])

  useEffect(() => {
    load()
    categoryAPI.getCategories().then(setCategories).catch(() => {})
  }, [load])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEdit = (p) => {
    setEditing(p)
    setForm({
      name: p.name,
      description: p.description || '',
      price: p.price,
      quantity: p.quantity,
      image: p.image || '',
      brand: p.brand || '',
      categoryId: p.categoryId
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    const payload = {
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity),
      categoryId: Number(form.categoryId)
    }
    try {
      if (editing) {
        await productAPI.updateProduct(editing.id, payload)
        success('Cập nhật sản phẩm thành công')
      } else {
        await productAPI.createProduct(payload)
        success('Thêm sản phẩm thành công')
      }
      setModalOpen(false)
      load()
    } catch (e) {
      error(e.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    try {
      await productAPI.deleteProduct(deleteId)
      success('Đã xóa sản phẩm')
      setDeleteId(null)
      load()
    } catch (e) {
      error(e.message)
    }
  }

  if (loading) return <Loading />

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý sản phẩm</h1>
        <button
          onClick={openCreate}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          + Thêm sản phẩm
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left p-3">ID</th>
              <th className="text-left p-3">Tên</th>
              <th className="text-left p-3">Danh mục</th>
              <th className="text-right p-3">Giá</th>
              <th className="text-right p-3">SL</th>
              <th className="text-center p-3">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="p-3">{p.id}</td>
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.categoryName}</td>
                <td className="p-3 text-right">{formatPrice(p.price)}</td>
                <td className="p-3 text-right">{p.quantity}</td>
                <td className="p-3 text-center whitespace-nowrap">
                  <button
                    onClick={() => openEdit(p)}
                    className="text-blue-600 hover:underline mr-3"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => setDeleteId(p.id)}
                    className="text-red-600 hover:underline"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={modalOpen}
        title={editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-3">
          <input
            required placeholder="Tên sản phẩm"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
          />
          <textarea
            placeholder="Mô tả"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
            rows="2"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              required type="number" placeholder="Giá"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="border rounded-lg px-3 py-2"
            />
            <input
              required type="number" placeholder="Số lượng"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="border rounded-lg px-3 py-2"
            />
          </div>
          <input
            placeholder="Thương hiệu"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
          />
          <input
            placeholder="URL hình ảnh"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
          />
          <select
            required
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">Chọn danh mục</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700 disabled:opacity-60"
          >
            {saving ? 'Đang lưu...' : 'Lưu'}
          </button>
        </form>
      </Modal>

      <ConfirmDialog
        open={deleteId != null}
        message="Bạn có chắc muốn xóa sản phẩm này?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}