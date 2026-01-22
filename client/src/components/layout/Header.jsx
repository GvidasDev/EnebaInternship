import SearchBar from "../search/SearchBar";

export default function Header({ search, setSearch, clearSearch, inputRef }) {
  return (
    <header className="header">
      <div className="headerInner">
        <div className="brand">
          <img className="brandLogo" src="/src/assets/Eneba-Logo.png" alt="Eneba" />
        </div>

        <div className="searchWithLang">
            <SearchBar value={search} onChange={setSearch} onClear={clearSearch} inputRef={inputRef} />

            <div className="lang">English EU | EUR</div>
        </div>

        <div className="headerRight">
          <div className="headerIcons">
            <div className="headerIcon">
              <img className="headerIconImg" src="/src/assets/heart.png" alt="heart" />
            </div>

            <div className="headerIcon">
              <img className="headerIconImg" src="/src/assets/cart.png" alt="cart" />
            </div>

            <div className="headerAvatar">🙂</div>
          </div>
        </div>
      </div>
    </header>
  );
}