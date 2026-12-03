const service = require(`../services/restaurant.service`);

const getAll = async (req, res, next) => {
    try {
        res.json(await service.getAll());
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        res.json(await service.getById(req.params.id));
    } catch (error) {
        next(error);
    }
};


const create = async (req, res, next) => {
    try {
            res.status(201).json(await service.create({ ...req.body, user: req.user.id }));
    } catch (error) {
        next(error);
    }               
};

const update = async (req, res, next) => {
    try {
        res.json(await service.update(req.params.id, req.body));
    } catch (error) {
        next(error);
    }      
};

const remove = async (req, res, next) => {
    try {
        await service.remove(req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

module.exports = { getAll, getById, create, update, remove};