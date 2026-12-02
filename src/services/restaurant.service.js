const repository = require("../repositories/restaurant.repository");

const notFound = () => {
    const error = new Error('Restaurant not found');
    error.statusCode = 404;
    throw error;
};

const getAll = () => repository.findAll();

const getById = async (id) => {
    const restaurant = await repository.findById(id);
    if (!restaurant) notFound();
    return restaurant;
};

const create = (data) => repository.create(data);

const update = async (id, data) => {
    const restaurant = await repository.update(id, data);
    if (!restaurant) notFound();
    return restaurant;
};

const remove = async (id) => {
    const restaurant = await repository.remove(id);
    if (!restaurant) notFound();
};

module.exports = { getAll, getById, create, update, remove };