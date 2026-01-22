export default function ItemCard({ item }) {
  const titleLine = buildTitleLine(item);
  const hasCashback = item.cashback !== null && item.cashback !== undefined;
  const hasOriginal = item.original_price !== null && item.original_price !== undefined;
  const hasDiscount = item.discount_percent !== null && item.discount_percent !== undefined;

  return (
    <article className="card">
      <div className="coverWrap">
        <img className="cover" src={item.cover_image_url} alt={item.title} />

        {hasCashback ? <div className="cashbackBadge">CASHBACK</div> : null}

        <div className="glassBar">
          <span className="glassText">{item.store ? item.store : item.platform}</span>
        </div>
      </div>

      <div className="body">
        <div className="topText">
          <div className="title">{titleLine}</div>

          {item.region ? (
            <div className="region">{item.region}</div>
          ) : (
            <div className="region regionEmpty">.</div>
          )}
        </div>

        <div className="priceBlock">
          {hasOriginal ? (
            <div className="fromRow">
              <span className="fromText">From</span>
              <span className="fromPrice">€{item.original_price}</span>
              {hasDiscount ? <span className="disc">-{item.discount_percent}%</span> : null}
            </div>
          ) : (
            <div className="fromRow fromEmpty">.</div>
          )}

          <div className="price">€{item.price}</div>

          {hasCashback ? (
            <div className="cashbackText">Cashback: €{item.cashback}</div>
          ) : (
            <div className="cashbackText cashbackEmpty">.</div>
          )}

          <div className="likes">
            <img className="icon likesIcon" src="/src/assets/heart.png" alt="heart" />
            <span className="likesCount">{item.likes ?? 0}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function buildTitleLine(x) {
  return `${x.title}${x.platform ? ` (${x.platform})` : ""}${x.key_type ? ` ${x.key_type}` : ""}${x.region ? ` ${x.region}` : ""}`;
}