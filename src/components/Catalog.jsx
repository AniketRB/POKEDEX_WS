import { useState, useEffect } from 'react'
import CatalogCard from './CatalogCard'
import '../css/Catalog.css'

function Catalog({ onSelect, selected }) {
  const [pokemonList, setPokemonList] = useState([])
  const [loading, setLoading]         = useState(true)
  const [error, setError]             = useState(null)

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
      .then(res => res.json())
      .then(data => {
        const sorted = [...data.results].sort((a, b) =>
          a.name.localeCompare(b.name)
        )
        return Promise.all(
          sorted.map(p => fetch(p.url).then(r => r.json()))
        )
      })
      .then(fullList => {
        setPokemonList(fullList)
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to load Pokédex catalog')
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="catalog__status">
        <div className="catalog__spinner"></div>
        <p>Loading all Pokémon...</p>
        <span>Fetching 151 Pokémon, hang tight!</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="catalog__status catalog__status--error">
        <p>⚠ {error}</p>
      </div>
    )
  }

  return (
    <section className="catalog">
      <div className="catalog__header">
        <h2 className="catalog__title">All Pokémon</h2>
        <span className="catalog__count">{pokemonList.length} total</span>
      </div>
      <div className="catalog__grid">
        {pokemonList.map((pokemon, index) => (
          <CatalogCard
            key={pokemon.id}
            pokemon={pokemon}
            onSelect={onSelect}
            selected={selected}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}

export default Catalog