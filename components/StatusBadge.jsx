export default function StatusBadge({ status }) {
  const bgMap = {
    'en attentes': 'bg-amber-100 text-amber-900',
    'en cours': 'bg-green-100 text-green-900',
    'terminés': 'bg-gray-200 text-gray-800',
  }

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded ${bgMap[status] || 'bg-gray-100'}`}>
      {status}
    </span>
  )
}
