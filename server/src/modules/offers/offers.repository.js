const db = require("../../../db");

function listOffersQuery(searchRaw) {
  const raw = typeof searchRaw === "string" ? searchRaw : "";
  const q = raw.trim();

  let where = "WHERE o.is_active = 1";
  const params = [];
  let orderBy = "ORDER BY o.id DESC";

  if (q) {
    const qLower = q.toLowerCase();
    const contains = `%${qLower}%`;
    const starts = `${qLower}%`;
    const fuzzy = `%${qLower.replace(/\s+/g, "").split("").join("%")}%`;

    const tokens = qLower.split(/\s+/).filter(Boolean).slice(0, 6);
    const tokenConds = tokens.map(() => "LOWER(g.title) LIKE ?");

    where += `
      AND (
        LOWER(g.title) LIKE ?
        OR LOWER(g.title) LIKE ?
        OR LOWER(g.title) LIKE ?
      )
      AND (${tokenConds.join(" AND ")})
    `;

    params.push(contains, starts, fuzzy);
    for (const t of tokens) params.push(`%${t}%`);

    orderBy = `
      ORDER BY
        CASE
          WHEN LOWER(g.title) = ? THEN 0
          WHEN LOWER(g.title) LIKE ? THEN 1
          WHEN LOWER(g.title) LIKE ? THEN 2
          WHEN LOWER(g.title) LIKE ? THEN 3
          ELSE 4
        END,
        o.id DESC
    `;
    params.push(qLower, starts, contains, fuzzy);
  }

  const sql = `
    SELECT
      o.id AS id,
      o.game_id AS game_id,
      g.title AS title,
      g.cover_image_url AS cover_image_url,
      o.platform AS platform,
      o.store AS store,
      o.region AS region,
      o.key_type AS key_type,
      printf('%.2f', o.price) AS price,
      CASE
        WHEN o.original_price IS NULL THEN NULL
        ELSE printf('%.2f', o.original_price)
      END AS original_price,
      o.discount_percent AS discount_percent,
      CASE
        WHEN o.cashback IS NULL THEN NULL
        ELSE printf('%.2f', o.cashback)
      END AS cashback,
      o.likes AS likes
    FROM game_offers o
    JOIN games g ON g.id = o.game_id
    ${where}
    ${orderBy}
  `;

  return { sql, params };
}

function listOffers(searchRaw) {
  const { sql, params } = listOffersQuery(searchRaw);

  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

module.exports = { listOffers };