export async function fetchItems(search) {
  const qs = (search ?? "").trim();
  const url = qs ? `/list?search=${encodeURIComponent(qs)}` : "/list";

  const res = await fetch(url);
  const data = await res.json();

  return Array.isArray(data) ? data : [];
}