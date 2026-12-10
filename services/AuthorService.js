const authorRepository = require('../repositories/AuthorRepository');
const articleRepository = require('../repositories/ArticleRepository');

const getAllAuthors = (options) => authorRepository.findAll(options);

const getAuthorById = (id) => authorRepository.findById(id);

const getAuthorByName = (name) => authorRepository.findOne({ name });

const getArticlesByAuthor = (authorId, options = {}) => (
    articleRepository.findAll({
        ...options,
        filter: { ...options.filter, author_id: authorId },
        populateAuthor: options.populateAuthor ?? false
    })
);

const createAuthor = (data) => authorRepository.create(data);

const updateAuthor = (id, data) => authorRepository.updateOne(
    { _id: id },
    data
);

const deleteAuthor = (id) => authorRepository.deleteOne({ _id: id });

const countAuthors = (filter) => authorRepository.countDocuments(filter);

module.exports = {
    getAllAuthors,
    getAuthorById,
    getAuthorByName,
    getArticlesByAuthor,
    createAuthor,
    updateAuthor,
    deleteAuthor,
    countAuthors
};
