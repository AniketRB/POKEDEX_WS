import { useEffect, useRef } from 'react'
import '../css/CatalogCard.css'

function CatalogCard({ pokemon, onSelect, selected, index }) {
  const ref = useRef(null)

  const isSelected = selected === pokemon.name

  useEffect(() => {
    if (isSelected && ref.current) {
      ref.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      })
    }
  }, [isSelected])

  const sprite =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default

  return (
    <div
      ref={ref}
      className={`catalog-card ${isSelected ? 'catalog-card--active' : ''}`}
      onClick={() => onSelect(pokemon.name)}
      style={{ animationDelay: `${index * 0.03}s` }}
    >
      <span className="catalog-card__number">
        #{String(pokemon.id).padStart(3, '0')}
      </span>
      <div className="catalog-card__sprite-wrapper">
        <img
          className="catalog-card__sprite"
          src={sprite}
          alt={pokemon.name}
          loading="lazy"
        />
      </div>
      <p className="catalog-card__name">{pokemon.name}</p>
      {isSelected && <span className="catalog-card__active-dot"></span>}
    </div>
  )
}

export default CatalogCard