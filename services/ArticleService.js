class ArticleService {
    constructor(articleRepository) {
        this.articleRepository = articleRepository;
    }

    getAllArticles(options) {
        return this.articleRepository.findAll(options);
    }

    getArticleById(id) {
        return this.articleRepository.findById(id, { populateAuthor: true });
    }

    getArticleBySlug(slug) {
        return this.articleRepository.findOne(
            { slug },
            { populateAuthor: true }
        );
    }

    createArticle(data) {
        return this.articleRepository.create(data);
    }

    updateArticle(id, data) {
        return this.articleRepository.updateOne({ _id: id }, data);
    }

    deleteArticle(id) {
        return this.articleRepository.deleteOne({ _id: id });
    }

    countArticles(filter) {
        return this.articleRepository.countDocuments(filter);
    }
}

module.exports = ArticleService;
