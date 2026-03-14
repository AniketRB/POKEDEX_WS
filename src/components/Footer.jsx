import '../css/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__lights">
          <span className="footer__light footer__light--red"></span>
          <span className="footer__light footer__light--white"></span>
        </div>
        <p className="footer__text">
          Pokédex built with React + PokéAPI
        </p>
        <p className="footer__sub">
          Data from <a href="https://pokeapi.co" target="_blank" rel="noreferrer">pokeapi.co</a>
        </p>
      </div>
    </footer>
  )
}

export default Footer