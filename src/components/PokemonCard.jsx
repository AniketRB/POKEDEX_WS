import TypeBadge from './TypeBadge'
import '../css/PokemonCard.css'

const STAT_COLORS = {
  hp:              '#ff5c5c',
  attack:          '#e24c00',
  defense:         '#1f75c4',
  'special-attack':'#b0006a',
  'special-defense':'#1a8aaa',
  speed:           '#1a8a1a',
}

const STAT_LABELS = {
  hp:               'HP',
  attack:           'ATK',
  defense:          'DEF',
  'special-attack': 'S.ATK',
  'special-defense':'S.DEF',
  speed:            'SPD',
}

function PokemonCard({ pokemon }) {
  if (!pokemon) {
    return (
      <div className="card card--empty">
        <div className="card__empty-pokeball"></div>
        <p className="card__empty-text">Search a Pokémon to begin</p>
      </div>
    )
  }

  const sprite = pokemon.sprites?.other?.['official-artwork']?.front_default
    || pokemon.sprites?.front_default

  return (
    <div className="card">

      {/* Left Panel */}
      <div className="card__left">
        <span className="card__number">
          #{String(pokemon.id).padStart(3, '0')}
        </span>
        <div className="card__sprite-wrapper">
          <div className="card__sprite-ring"></div>
          <img
            className="card__sprite"
            src={sprite}
            alt={pokemon.name}
          />
        </div>
        <h2 className="card__name">{pokemon.name}</h2>
        <div className="card__types">
          {pokemon.types.map(t => (
            <TypeBadge key={t.type.name} type={t.type.name} />
          ))}
        </div>
        <div className="card__info-row">
          <div className="card__info-box">
            <span className="card__info-label">Height</span>
            <span className="card__info-value">{(pokemon.height / 10).toFixed(1)}m</span>
          </div>
          <div className="card__info-box">
            <span className="card__info-label">Weight</span>
            <span className="card__info-value">{(pokemon.weight / 10).toFixed(1)}kg</span>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="card__right">
        <h3 className="card__stats-title">Base Stats</h3>
        <div className="card__stats">
          {pokemon.stats.map(s => {
            const key   = s.stat.name
            const val   = s.base_stat
            const pct   = Math.min((val / 255) * 100, 100)
            const color = STAT_COLORS[key] || '#aaa'
            const label = STAT_LABELS[key] || key

            return (
              <div className="stat" key={key}>
                <span className="stat__label">{label}</span>
                <span className="stat__value">{val}</span>
                <div className="stat__bar-bg">
                  <div
                    className="stat__bar-fill"
                    style={{
                      width: `${pct}%`,
                      background: color,
                      boxShadow: `0 0 8px ${color}`
                    }}
                  ></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}

export default PokemonCard