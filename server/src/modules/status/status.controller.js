function getStatus(req, res) {
  res.json({ veikia: true });
}

module.exports = { getStatus }