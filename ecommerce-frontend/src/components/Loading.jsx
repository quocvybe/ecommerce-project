export default function Loading({ label = 'Đang tải...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="spinner" />
      <p className="text-gray-500 text-sm">{label}</p>
    </div>
  )
}