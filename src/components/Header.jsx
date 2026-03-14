import '../css/Header.css'

function Header({ onSearch }) {
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      onSearch(e.target.value.toLowerCase().trim())
    }
  }

  return (
    <header className="header">
      <div className="header__top">
        <div className="header__lights">
          <span className="light light--blue"></span>
          <span className="light light--red"></span>
          <span className="light light--yellow"></span>
          <span className="light light--green"></span>
        </div>
        <h1 className="header__title">Pokédex</h1>
      </div>
      <div className="header__search-wrapper">
        <input
          className="header__search"
          type="text"
          placeholder="Search by name or number..."
          onKeyDown={handleKeyDown}
        />
        <span className="header__search-hint">Press Enter to search</span>
      </div>
    </header>
  )
}

export default Header