const mapToEntity = require('../../utils/mapToEntity')
const articleRepository = require('../ArticleRepository')

class ArticleAdminRepository extends articleRepository {

    create = async (data) => {
        const article = await this.Article.create(data)

        return mapToEntity(article.toObject())
    }

}

module.exports = ArticleAdminRepository