import { useEffect, useRef, useState } from "react";
import { fetchItems } from "../api/itemsApi";
import { useDebouncedValue } from "./useDebouncedValue";

export function useItemsSearch() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const inputRef = useRef(null);
  const debouncedSearch = useDebouncedValue(search, 250);

  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      try {
        const data = await fetchItems(debouncedSearch);
        if (alive) setItems(data);
      } catch {
        if (alive) setItems([]);
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();

    return () => {
      alive = false;
    };
  }, [debouncedSearch]);

  function clearSearch() {
    setSearch("");
    if (inputRef.current) inputRef.current.focus();
  }

  return {
    items,
    loading,
    search,
    setSearch,
    clearSearch,
    inputRef,
  };
}