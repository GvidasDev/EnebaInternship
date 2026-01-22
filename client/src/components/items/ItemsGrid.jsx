import ItemCard from "./ItemCard";

export default function ItemsGrid({ items, loading }) {
  if (loading) return <div className="muted">Kraunama...</div>;
  if (!items || items.length === 0) return <div className="muted">Įrašų nėra.</div>;

  return (
    <div className="grid">
      {items.map((x) => (
        <ItemCard key={x.id} item={x} />
      ))}
    </div>
  );
}