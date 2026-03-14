import '../css/TypeBadge.css'

const TYPE_COLORS = {
  fire:     { bg: '#e24c00', shadow: 'rgba(226, 76, 0, 0.5)' },
  water:    { bg: '#1f75c4', shadow: 'rgba(31, 117, 196, 0.5)' },
  grass:    { bg: '#1a8a1a', shadow: 'rgba(26, 138, 26, 0.5)' },
  electric: { bg: '#c4a200', shadow: 'rgba(196, 162, 0, 0.5)' },
  psychic:  { bg: '#b0006a', shadow: 'rgba(176, 0, 106, 0.5)' },
  ice:      { bg: '#1a8aaa', shadow: 'rgba(26, 138, 170, 0.5)' },
  dragon:   { bg: '#5400c4', shadow: 'rgba(84, 0, 196, 0.5)' },
  dark:     { bg: '#2a1a0a', shadow: 'rgba(42, 26, 10, 0.5)' },
  fairy:    { bg: '#c45a8a', shadow: 'rgba(196, 90, 138, 0.5)' },
  normal:   { bg: '#5a5a4a', shadow: 'rgba(90, 90, 74, 0.5)' },
  fighting: { bg: '#8a2000', shadow: 'rgba(138, 32, 0, 0.5)' },
  poison:   { bg: '#6a006a', shadow: 'rgba(106, 0, 106, 0.5)' },
  ground:   { bg: '#8a6a00', shadow: 'rgba(138, 106, 0, 0.5)' },
  flying:   { bg: '#2a5a8a', shadow: 'rgba(42, 90, 138, 0.5)' },
  bug:      { bg: '#2a6a00', shadow: 'rgba(42, 106, 0, 0.5)' },
  rock:     { bg: '#5a4a2a', shadow: 'rgba(90, 74, 42, 0.5)' },
  ghost:    { bg: '#2a006a', shadow: 'rgba(42, 0, 106, 0.5)' },
  steel:    { bg: '#4a6a7a', shadow: 'rgba(74, 106, 122, 0.5)' },
}

function TypeBadge({ type }) {
  const colors = TYPE_COLORS[type] || { bg: '#444', shadow: 'rgba(0,0,0,0.3)' }

  return (
    <span
      className="type-badge"
      style={{
        backgroundColor: colors.bg,
        boxShadow: `0 4px 15px ${colors.shadow}`
      }}
    >
      {type}
    </span>
  )
}

export default TypeBadge