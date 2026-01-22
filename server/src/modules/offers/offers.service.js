const { listOffers } = require("./offers.repository");

async function getOffers(search) {
  const rows = await listOffers(search);
  return rows;
}

module.exports = { getOffers };