const { getOffers } = require("./offers.service");

async function list(req, res, next) {
  try {
    const rows = await getOffers(req.query.search);
    res.json(rows);
  } catch (err) {
    err.status = 500;
    err.message = "DB error";
    next(err);
  }
}

module.exports = { list };