export default function SearchBar({ value, onChange, onClear, inputRef }) {
  const showClear = (value ?? "").trim().length > 0;

  return (
    <div className="searchWrap">
      <img className="searchIconImg" src="/src/assets/search.png" alt="search" />

      <input
        ref={inputRef}
        className="searchInput"
        placeholder="Search games..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      {showClear ? (
        <button
          type="button"
          className="searchClear"
          onClick={onClear}
          aria-label="Clear search"
          title="Clear"
        >
          x
        </button>
      ) : null}
    </div>
  );
}