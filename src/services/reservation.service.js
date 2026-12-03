const repository = require("../repositories/reservation.repository");
const restaurantRepository = require("../repositories/restaurant.repository");

const notFound = (message) => {
    const error = new Error(message);
    error.status = 404;
    return error;
};

const ensureRestaurantExists = async (restaurantId) => {
    const restaurant = await restaurantRepository.findById(restaurantId);
    if (!restaurant) throw notFound("Restaurante no encontrado");
};

const getAll = () => repository.findAll();

const getById = async (id) => {
    const reservation = await repository.findById(id);
    if (!reservation) throw notFound("Reserva no encontrada");
    return reservation;
};

const create = async (data) => {
    await ensureRestaurantExists(data.restaurant);
    return repository.create(data);
};

const update = async (id, data) => {
    if (data.restaurant) await ensureRestaurantExists(data.restaurant);
    const reservation = await repository.update(id, data);
    if (!reservation) throw notFound("Reserva no encontrada");
    return reservation;
};

const remove = async (id) => {
    const reservation = await repository.remove(id);
    if (!reservation) throw notFound("Reserva no encontrada");
};

module.exports = { getAll, getById, create, update, remove };