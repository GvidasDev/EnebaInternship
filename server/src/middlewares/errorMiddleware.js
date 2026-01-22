function errorMiddleware(err, req, res, next) {
  const status = Number(err?.status) || 500;
  const message = typeof err?.message === "string" ? err.message : "Server error";
  res.status(status).json({ message });
}

module.exports = { errorMiddleware };