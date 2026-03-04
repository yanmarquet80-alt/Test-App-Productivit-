import { useAppState } from '@/store/AppContext'

interface Props {
  categoryId: string
  size?: 'sm' | 'xs'
}

export function CategoryBadge({ categoryId, size = 'sm' }: Props) {
  const { categories } = useAppState()
  const cat = categories.find(c => c.id === categoryId)
  if (!cat) return null

  return (
    <span className="flex items-center gap-1.5 flex-shrink-0">
      <span
        className="rounded-full flex-shrink-0"
        style={{
          width: size === 'xs' ? 6 : 7,
          height: size === 'xs' ? 6 : 7,
          backgroundColor: cat.color,
        }}
      />
      <span
        className={size === 'xs' ? 'text-xs' : 'text-xs'}
        style={{ color: 'var(--text-sub)' }}
      >
        {cat.name}
      </span>
    </span>
  )
}
