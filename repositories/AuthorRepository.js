const Author = require('../models/Author');

const findAll = ({ filter = {}, sort = {} } = {}) => (
    Author.find(filter).sort(sort).lean()
);

const findOne = (filter) => Author.findOne(filter).lean();

const findById = (id) => Author.findById(id).lean();

const create = async (data) => {
    const author = await Author.create(data);
    return author.toObject();
};

const updateOne = (filter, data) => Author.updateOne(
    filter,
    { $set: data },
    { runValidators: true }
);

const deleteOne = (filter) => Author.deleteOne(filter);

const countDocuments = (filter = {}) => Author.countDocuments(filter);

module.exports = {
    findAll,
    findOne,
    findById,
    create,
    updateOne,
    deleteOne,
    countDocuments
};
