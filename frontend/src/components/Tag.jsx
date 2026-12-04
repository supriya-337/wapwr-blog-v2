export function Tag({ children }) {
  if (!children) return null
  return <span className="tag">{children}</span>
}

export function TagList({ tags = [] }) {
  if (!tags.length) return null
  return (
    <ul className="tag-list">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  )
}
