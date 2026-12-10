class AuthorService {
    constructor(authorRepository) {
        this.authorRepository = authorRepository;
    }

    getAllAuthors() {
        return this.authorRepository.findAll();
    }

    getAuthorById(id) {
        return this.authorRepository.findByIdWithArticles(id);
    }
}

module.exports = AuthorService;
