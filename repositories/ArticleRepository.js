const mapToEntity = require("../utils/mapToEntity");

class ArticleRepository {
    constructor(ArticleModel, AuthorModel, TagModel) {
        this.Article = ArticleModel;
        this.Author = AuthorModel;
        this.Tag = TagModel;
    }

    findAll = async () => {
        const articles = await this.Article.find().lean()

        return articles.map(article => ({
            ...article,
            id: article._id.toString()
        }))
    }
    
    findBySlug = async (slug) => {
        const article = await this.Article
            .findOne({ slug })
            .populate({ path: 'author_id', select: 'name' })
            .populate({ path: 'tags', model: this.Tag, select: 'name' })
            .lean()
        
        if (!article) {
            return null
        }

        return {
            ...mapToEntity(article),
            author_id: mapToEntity(article.author_id),
            tags: (article.tags || []).map(mapToEntity),
        }
    }
}

module.exports = ArticleRepository;
