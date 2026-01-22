const express = require("express");
const cors = require("cors");
const path = require("path");

const statusRoutes = require("./modules/status/status.routes");
const offersRoutes = require("./modules/offers/offers.routes");
const { errorMiddleware } = require("./middlewares/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/images", express.static(path.join(process.cwd(), "uploads")));

app.use("/server", statusRoutes);
app.use("/", offersRoutes);

app.use(errorMiddleware);

module.exports = app;