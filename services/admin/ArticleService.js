const ArticleService = require('../ArticleService');

class ArticleAdminService extends ArticleService {
    constructor(articleRepository) {
        super(articleRepository);
    }

    async createArticle(data) {
        return this.articleRepository.create({
            ...data,
            published: new Date()
        });
    }
}

module.exports = ArticleAdminService;