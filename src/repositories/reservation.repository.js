const Reservation = require("../models/reservation.model");

const findAll = () => Reservation.find().populate("restaurant");
const findById = (id) => Reservation.findById(id).populate("restaurant");
const create = (data) => Reservation.create(data);
const update = (id, data) =>
    Reservation.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
    }).populate("restaurant");
const remove = (id) => Reservation.findByIdAndDelete(id);

module.exports = { findAll, findById, create, update, remove };