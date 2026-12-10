const ArticleController = require('../ArticleController');

class ArticleAdminController extends ArticleController {

    constructor(articleAdminService) {
        super(articleAdminService)
    }

    createArticle = async (req, res) => {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).send(
                'Request body is required. Send article data as JSON.'
            );
        }

        const {
            name,
            slug,
            image,
            body,
            author_id,
            tags
        } = req.body;

        const article = await this.articleService.createArticle({
            name,
            slug,
            image,
            body,
            author_id,
            tags
        })

        return res.status(201).json({
            message: 'New article is added',
            article
        })
    }
}

module.exports = ArticleAdminController