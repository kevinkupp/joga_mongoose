class ArticleRepository {
    constructor(ArticleModel, AuthorModel) {
        this.Article = ArticleModel;
        this.Author = AuthorModel;
    }

    applyOptions(query, options = {}) {
        if (options.sort) {
            query = query.sort(options.sort);
        }
        if (options.populateAuthor) {
            query = query.populate('author_id');
        }
        return query;
    }

    async findAll(options = {}) {
        let query = this.Article.find(options.filter || {});
        query = this.applyOptions(query, options);
        const articles = await query.lean();

        return articles.map(article => ({
            ...article,
            id: article._id.toString()
        }));
    }

    async findById(id, options = {}) {
        let query = this.Article.findById(id);
        query = this.applyOptions(query, options);
        return await query.lean();
    }

    async findOne(filter, options = {}) {
        let query = this.Article.findOne(filter);
        query = this.applyOptions(query, options);
        return await query.lean();
    }

    async findBySlug(slug, options = {}) {
        return await this.findOne({ slug }, options);
    }

    async create(data) {
        const article = await this.Article.create(data);
        return article.toObject();
    }

    async updateOne(filter, data) {
        return await this.Article.updateOne(
            filter,
            { $set: data },
            { runValidators: true }
        );
    }

    async deleteOne(filter) {
        return await this.Article.deleteOne(filter);
    }

    async countDocuments(filter = {}) {
        return await this.Article.countDocuments(filter);
    }
}

module.exports = ArticleRepository;
