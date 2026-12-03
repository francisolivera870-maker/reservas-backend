const express = require("express");
const cors = require("cors");
const restaurantRoutes = require("./routes/restaurant.routes");
const reservationRoutes = require("./routes/reservation.routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ mensaje: "API de reservas funcionando" });
});

app.use("/api/restaurants", restaurantRoutes);
app.use("/api/reservations", reservationRoutes);

app.use(errorHandler);

module.exports = app;