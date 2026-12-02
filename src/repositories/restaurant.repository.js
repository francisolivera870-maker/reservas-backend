const Restaurant = require(`../models/restaurant.model`);

const findAll = () => Restaurant.find();
const findById = (id) => Restaurant.findById(id);
const create = (data) => Restaurant.create(data);
const update = (id, data) => 
    Restaurant.findByIdAndUpdate(id, data, { new: true, runValidators: true });
const remove = (id) => Restaurant.findByIdAndDelete(id);

module.exports = {findAll, findById, create, update, remove};
