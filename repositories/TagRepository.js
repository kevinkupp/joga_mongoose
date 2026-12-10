const mapToEntity = require('../utils/mapToEntity');

class TagRepository {
    constructor(TagModel, ArticleModel) {
        this.Tag = TagModel;
        this.Article = ArticleModel;
    }

    async findByNameWithArticles(name) {
        const tag = await this.Tag
            .findOne({ name })
            .populate({ path: 'articles', model: this.Article })
            .lean();

        if (!tag) {
            return null;
        }

        return {
            ...mapToEntity(tag),
            articles: (tag.articles || []).map(mapToEntity)
        };
    }
}

module.exports = TagRepository;
