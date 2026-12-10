const mapToEntity = require('../utils/mapToEntity');

class ArticleRepository {
    constructor(ArticleModel, AuthorModel, TagModel) {
        this.Article = ArticleModel;
        this.Author = AuthorModel;
        this.Tag = TagModel;
    }

    applyOptions(query, options = {}) {
        if (options.sort) {
            query = query.sort(options.sort);
        }
        if (options.populateAuthor) {
            query = query.populate({ path: 'author_id', model: this.Author });
        }
        return query;
    }

    async findAll(options = {}) {
        let query = this.Article.find(options.filter || {});
        query = this.applyOptions(query, options);
        const articles = await query.lean();
        return articles.map(mapToEntity);
    }

    async findById(id, options = {}) {
        let query = this.Article.findById(id);
        query = this.applyOptions(query, options);
        return mapToEntity(await query.lean());
    }

    async findOne(filter, options = {}) {
        let query = this.Article.findOne(filter);
        query = this.applyOptions(query, options);
        return mapToEntity(await query.lean());
    }

    async findBySlug(slug) {
        const article = await this.Article
            .findOne({ slug })
            .populate({ path: 'author_id', model: this.Author, select: 'name' })
            .populate({ path: 'tags', model: this.Tag, select: 'name' })
            .lean();

        if (!article) {
            return null;
        }

        return {
            ...mapToEntity(article),
            author_id: mapToEntity(article.author_id),
            tags: (article.tags || []).map(mapToEntity)
        };
    }

    async create(data) {
        const article = await this.Article.create(data);
        return mapToEntity(article.toObject());
    }

    async updateOne(filter, data) {
        return this.Article.updateOne(
            filter,
            { $set: data },
            { runValidators: true }
        );
    }

    async deleteOne(filter) {
        return this.Article.deleteOne(filter);
    }

    async countDocuments(filter = {}) {
        return this.Article.countDocuments(filter);
    }
}

module.exports = ArticleRepository;
