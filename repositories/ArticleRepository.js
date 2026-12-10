class ArticleRepository {
    constructor(ArticleModel, AuthorModel) {
        this.Article = ArticleModel;
        this.Author = AuthorModel;
    }

    findAll = async () => {
        const articles = await this.Article.find().lean()

        return articles.map(article => ({
            ...article,
            id: article._id.toString()
        }))
    }
    
    findBySlug = async (slug) => {
        return await this.Article.findOne({ slug }).populate({ path: 'author_id', select: 'name' }).lean()
    }
}

module.exports = ArticleRepository;
