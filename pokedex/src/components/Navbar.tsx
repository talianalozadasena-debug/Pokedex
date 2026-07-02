interface NavbarProps {
  search: string;
  setSearch: (value: string) => void;
}

function Navbar({ search, setSearch }: NavbarProps) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <a className="navbar-brand" href="/">
          🎮 PokéDex
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="menu"
        >

          {/* Buscador */}
          <form className="d-flex mx-auto" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Buscar Pokémon..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link active" href="/">
                Inicio
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/favorites">
                ❤️ Favoritos
              </a>
            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;