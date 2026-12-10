const mapToEntity = require('../../utils/mapToEntity')
const articleRepository = require('../ArticleRepository')

class ArticleAdminRepository extends articleRepository {

    create = async (data) => {
        const article = await this.Article.create(data)

        return mapToEntity(article.toObject())
    }

    findForEdit = async (id) => {
        const [article, authors, tags] = await Promise.all([
            this.Article.findById(id).lean(),
            this.Author.find().select('name').sort({ name: 1 }).lean(),
            this.Tag.find().select('name').sort({ name: 1 }).lean()
        ])

        if (!article) {
            return null
        }

        return {
            article: {
                ...mapToEntity(article),
                tags: (article.tags || []).map(tag => tag.toString())
            },
            authors: authors.map(mapToEntity),
            tags: tags.map(mapToEntity)
        }
    }

    updateById = async (id, data) => {
        const article = await this.Article.findByIdAndUpdate(
            id,
            { $set: data },
            { new: true, runValidators: true }
        ).lean()

        return mapToEntity(article)
    }

}

module.exports = ArticleAdminRepository