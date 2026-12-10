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

    getArticleForEdit(id) {
        return this.articleRepository.findForEdit(id);
    }

    updateArticle(id, data) {
        return this.articleRepository.updateById(id, data);
    }
}

module.exports = ArticleAdminService;