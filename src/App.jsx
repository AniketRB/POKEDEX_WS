import { useState, useEffect } from 'react'
import Header from './components/Header'
import PokemonCard from './components/PokemonCard'
import Catalog from './components/Catalog'
import Footer from './components/Footer'
import './css/App.css'

function App() {
  const [pokemon, setPokemon]     = useState(null)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(null)
  const [query, setQuery]         = useState('pikachu')
  const [selected, setSelected]   = useState('pikachu')

  useEffect(() => {
    if (!query) return

    setLoading(true)
    setError(null)
    setPokemon(null)

    fetch(`https://pokeapi.co/api/v2/pokemon/${query}`)
      .then(res => {
        if (!res.ok) throw new Error('Pokémon not found!')
        return res.json()
      })
      .then(data => {
        setPokemon(data)
        setSelected(data.name)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [query])

  function handleSearch(value) {
    setQuery(value)
  }

  function handleSelect(name) {
    setQuery(name)
    setSelected(name)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Header onSearch={handleSearch} />

      <main className="app__main">

        {loading && (
          <div className="app__status">
            <div className="app__spinner"></div>
            <p>Searching Pokédex...</p>
          </div>
        )}

        {error && !loading && (
          <div className="app__status app__status--error">
            <p>⚠ {error}</p>
            <span>Try: pikachu, charizard, mewtwo</span>
          </div>
        )}

        {!loading && !error && (
          <PokemonCard pokemon={pokemon} />
        )}

        <Catalog onSelect={handleSelect} selected={selected} />

      </main>

      <Footer />
    </div>
  )
}

export default App