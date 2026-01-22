import Header from "./components/layout/Header";
import ItemsGrid from "./components/items/ItemsGrid";
import { useItemsSearch } from "./hooks/useItemsSearch";
import "./App.css";

export default function App() {
  const {
    items,
    loading,
    search,
    setSearch,
    clearSearch,
    inputRef,
  } = useItemsSearch();

  return (
    <div className="page">
      <Header search={search} setSearch={setSearch} clearSearch={clearSearch} inputRef={inputRef} />

      <main className="content">
        <div className="resultsRow">
          <div className="resultsText">
            {loading ? "Loading..." : `Results found: ${items.length}`}
          </div>
        </div>

        <ItemsGrid items={items} loading={loading} />
      </main>
    </div>
  );
}